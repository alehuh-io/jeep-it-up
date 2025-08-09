const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 500,
    resizable: false,
    frame: false, // Hide default window bar
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'), // ✅
      contextIsolation: true, // ✅ REQUIRED for contextBridge
      nodeIntegration: false, // ✅
    },
  });

  win.loadURL(
    isDev
      ? 'http://localhost:3000'
      : `file://${path.resolve(__dirname, '../build/index.html')}
`
  );
  
  win.webContents.openDevTools();


  // Handle events from renderer
  ipcMain.on('window-minimize', () => win.minimize());
  ipcMain.on('window-close', () => win.close());
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
