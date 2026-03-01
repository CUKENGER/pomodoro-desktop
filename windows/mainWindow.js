const { BrowserWindow } = require("electron");
const path = require("path");

let win;

function createMainWindow() {
  win = new BrowserWindow({
    width: 400,
    height: 300,
    frame: true, // true — стандартная рамка OS с кнопками
    transparent: false, // фон окна непрозрачный
    resizable: true,
    titleBarStyle: "default",
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

	win.setMenu(null);

  win.loadFile(path.join(__dirname, "../index.html"));

  return win;
}

module.exports = { createMainWindow };
