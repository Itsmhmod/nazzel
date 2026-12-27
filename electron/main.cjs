const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');
const { app, BrowserWindow, ipcMain, Tray, Menu, nativeImage, shell, dialog } = require('electron');

// Ensure macOS & Linux GUI-launched Electron apps inherit standard user/Homebrew binary paths
if (process.platform !== 'win32') {
  const extraPaths = [
    '/opt/homebrew/bin',
    '/usr/local/bin',
    '/usr/bin',
    '/bin',
    path.join(os.homedir(), '.local', 'bin'),
  ];
  const current = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
  for (const p of extraPaths) {
    if (!current.includes(p)) {
      current.push(p);
    }
  }
  process.env.PATH = current.join(path.delimiter);
}

process.on('uncaughtException', (err) => {
  process.stderr.write(`[Nazzel] Uncaught error: ${err?.stack || err}\n`);
});
process.on('unhandledRejection', (reason) => {
  process.stderr.write(`[Nazzel] Unhandled rejection: ${reason}\n`);
});

let mainWindow = null;
let tray = null;
let serverHandle = null;
let isQuitting = false;

const NAZZEL_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect x="2" y="2" width="60" height="60" rx="16" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
  <path d="M32 16v22" stroke="#fafafa" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M22 30l10 10 10-10" fill="none" stroke="#fafafa" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M18 47h28" stroke="#fafafa" stroke-width="4.5" stroke-linecap="round"/>
  <circle cx="48" cy="16" r="4" fill="#38bdf8"/>
</svg>`;

function createAppIcon() {
  const pngPath = path.join(__dirname, 'assets', 'icon.png');
  const fileImg = nativeImage.createFromPath(pngPath);
  if (fileImg && !fileImg.isEmpty()) {
    return fileImg;
  }
  const dataUrl =
    'data:image/svg+xml;base64,' + Buffer.from(NAZZEL_ICON_SVG, 'utf8').toString('base64');
  return nativeImage.createFromDataURL(dataUrl);
}

async function bootBackendServer() {
  const rootPath = pathToFileURL(
    path.resolve(__dirname, '..', 'dist', 'desktop', 'CompositionRoot.js'),
  ).href;
  const serverPath = pathToFileURL(
    path.resolve(__dirname, '..', 'dist', 'desktop', 'server.js'),
  ).href;
  const loggerPath = pathToFileURL(
    path.resolve(__dirname, '..', 'dist', 'shared', 'logger.js'),
  ).href;

  const [{ createCompositionRoot }, { startDesktopServer }, { initLogger }] = await Promise.all([
    import(rootPath),
    import(serverPath),
    import(loggerPath),
  ]);

  initLogger({ level: 'error', tui: false });
  const root = await createCompositionRoot();
  try {
    return await startDesktopServer(root, 47821);
  } catch {
    return await startDesktopServer(root, 0);
  }
}

function createMainWindow(appUrl, icon) {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 920,
    minHeight: 620,
    center: true,
    title: 'Nazzel',
    backgroundColor: '#09090b',
    frame: false,
    autoHideMenuBar: true,
    show: false,
    icon,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) {
      void shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  win.once('ready-to-show', () => {
    win.maximize();
    win.show();
  });

  win.on('close', (e) => {
    // On Windows/macOS hide to tray when tray exists; on Linux quit cleanly so GNOME users aren't stuck
    if (!isQuitting && tray && process.platform !== 'linux') {
      e.preventDefault();
      win.hide();
    }
  });

  void win.loadURL(appUrl);
  return win;
}

function setupTray(icon) {
  try {
    tray = new Tray(icon.resize({ width: 16, height: 16 }));
    tray.setToolTip('Nazzel Media Downloader');
    const menu = Menu.buildFromTemplate([
      {
        label: 'Open Nazzel',
        click: () => {
          if (mainWindow) {
            mainWindow.show();
            mainWindow.focus();
          }
        },
      },
      { type: 'separator' },
      {
        label: 'Quit Nazzel',
        click: () => {
          isQuitting = true;
          app.quit();
        },
      },
    ]);
    tray.setContextMenu(menu);
    tray.on('double-click', () => {
      if (mainWindow) {
        mainWindow.show();
        mainWindow.focus();
      }
    });
  } catch {
    tray = null;
  }
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });

  ipcMain.on('nazzel:minimize', () => mainWindow?.minimize());
  ipcMain.on('nazzel:maximize', () => {
    if (!mainWindow) return;
    if (mainWindow.isMaximized()) mainWindow.unmaximize();
    else mainWindow.maximize();
  });
  ipcMain.on('nazzel:close', () => {
    if (tray && process.platform !== 'linux') mainWindow?.hide();
    else {
      isQuitting = true;
      app.quit();
    }
  });

  ipcMain.handle('nazzel:pick-folder', async () => {
    if (!mainWindow) return null;
    const res = await dialog.showOpenDialog(mainWindow, {
      title: 'Select Download Folder',
      properties: ['openDirectory', 'createDirectory'],
    });
    return res.canceled || !res.filePaths.length ? null : res.filePaths[0];
  });

  ipcMain.handle('nazzel:pick-file', async () => {
    if (!mainWindow) return null;
    const res = await dialog.showOpenDialog(mainWindow, {
      title: 'Select Video or Audio File',
      properties: ['openFile'],
      filters: [
        {
          name: 'Media Files',
          extensions: ['mp4', 'mkv', 'webm', 'mov', 'avi', 'mp3', 'm4a', 'wav', 'flac', 'ogg'],
        },
        { name: 'All Files', extensions: ['*'] },
      ],
    });
    return res.canceled || !res.filePaths.length ? null : res.filePaths[0];
  });

  ipcMain.handle('nazzel:pick-files', async () => {
    if (!mainWindow) return [];
    const res = await dialog.showOpenDialog(mainWindow, {
      title: 'Select Videos to Merge',
      properties: ['openFile', 'multiSelections'],
      filters: [
        {
          name: 'Video Files',
          extensions: ['mp4', 'mkv', 'webm', 'mov', 'avi'],
        },
        { name: 'All Files', extensions: ['*'] },
      ],
    });
    return res.canceled ? [] : res.filePaths;
  });

  app.whenReady().then(async () => {
    const icon = createAppIcon();
    serverHandle = await bootBackendServer();
    process.stdout.write(`Nazzel Native Desktop App running at ${serverHandle.url}\n`);
    mainWindow = createMainWindow(serverHandle.url, icon);
    if (process.platform !== 'linux') {
      setupTray(icon);
    }
  });

  app.on('activate', () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    }
  });

  app.on('before-quit', async () => {
    isQuitting = true;
    if (serverHandle) {
      try {
        await serverHandle.close();
      } catch {}
      serverHandle = null;
    }
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin' && !tray) {
      app.quit();
    }
  });
}
