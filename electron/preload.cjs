const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('nazzelDesktop', {
  minimize: () => ipcRenderer.send('nazzel:minimize'),
  maximize: () => ipcRenderer.send('nazzel:maximize'),
  close: () => ipcRenderer.send('nazzel:close'),
  pickFolder: () => ipcRenderer.invoke('nazzel:pick-folder'),
  pickFile: () => ipcRenderer.invoke('nazzel:pick-file'),
  pickFiles: () => ipcRenderer.invoke('nazzel:pick-files'),
  platform: process.platform,
});
