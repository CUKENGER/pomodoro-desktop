const { app, ipcMain } = require("electron");
const { createMainWindow } = require("./windows/mainWindow");
const { createTray, updateTray } = require("./windows/tray");

let win;

app.whenReady().then(() => {
  win = createMainWindow();
  createTray(win);
});

ipcMain.on("tray-time", (event, time) => {
  updateTray(time);
});
