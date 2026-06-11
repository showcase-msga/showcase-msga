const { app, BrowserWindow, session } = require('electron');
const path = require('path');

const SHOWCASE_URL = 'https://app.showcase.space';

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    fullscreen: true,
    frame: false,
    kiosk: true,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    icon: path.join(__dirname, 'build', 'icon.ico'),
  });

  mainWindow.loadURL(SHOWCASE_URL);

  // Block navigation away from the Showcase domain
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('https://app.showcase.space')) {
      event.preventDefault();
    }
  });

  // Block new windows / popups
  mainWindow.webContents.setWindowOpenHandler(() => {
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  // Disable any Electron auto-update behaviour
  app.commandLine.appendSwitch('disable-background-networking');

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
