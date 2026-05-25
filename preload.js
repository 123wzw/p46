const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  readFolder: (folderPath) => ipcRenderer.invoke('read-folder', folderPath),
  readFile: (filePath) => ipcRenderer.invoke('read-file', filePath),
  saveFile: (filePath, content) => ipcRenderer.invoke('save-file', filePath, content),
  openFolderDialog: () => ipcRenderer.invoke('open-folder-dialog'),
  createFile: (folderPath, fileName) => ipcRenderer.invoke('create-file', folderPath, fileName)
});
