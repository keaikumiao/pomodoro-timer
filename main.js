const { app, BrowserWindow, Tray, Menu, nativeImage } = require('electron');
const path = require('path');

let mainWindow = null;
let tray = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 440,
    height: 620,
    resizable: false,
    frame: true,
    titleBarStyle: 'hiddenInset',
    transparent: false,
    backgroundColor: '#1a1a2e',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  mainWindow.loadFile('index.html');
  mainWindow.setMenuBarVisibility(false);

  // Prevent title from being "Electron"
  mainWindow.on('page-title-updated', (e) => e.preventDefault());
}

function createTray() {
  // Create a simple 16x16 tray icon programmatically
  const icon = nativeImage.createFromDataURL(
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAbwAAAG8B8aLcQwAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAEoSURBVDiNpZMxTsNAEEX/rNeOAwUlHVdA4gJcAokLUFIgcaDgAlBSUHIBSnJIioQrUHIBSiQKJPvHXscJBcVKM8nuzPz5M7srpJQS/3kBcAdgCOAMwBWAUwAnAC4BvAJ4B/AG4AnAEYAXAGUppfxrIsl3APcAdgE0AHQA9AD0AWwC2AKwA2AfwBGAEwDHJGelFADJYwBHAOq6xPsA+k0JeUoMgH0Ap40iyR6AAwC7AGokSX4BuAPwAeAHwC+AbwBfAB4AHJJcK4rfAXYAHJI0xRZJkm8A7gC8AXgn+UHyh+Q7yVsAO01TwI1sk+wD2AEwIGn6nwAMAXT+gOQcSS3q4d98NKe8I0hLJG3WJ5kCOAGwQ3JaFL8GHALYIWlukORH/1YzLeq42rLmAAAAAElFTkSuQmCC'
  );
  tray = new Tray(icon.resize({ width: 16, height: 16 }));
  tray.setToolTip('🍅 Pomodoro Timer');

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show/Hide',
      click: () => {
        if (mainWindow.isVisible()) {
          mainWindow.hide();
        } else {
          mainWindow.show();
          mainWindow.focus();
        }
      },
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        app.isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setContextMenu(contextMenu);
  tray.on('double-click', () => {
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

app.whenReady().then(() => {
  createWindow();
  createTray();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    } else {
      mainWindow.show();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  app.isQuitting = true;
});
