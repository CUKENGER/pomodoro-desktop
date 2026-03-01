const { Tray, Menu, nativeImage } = require("electron");
const path = require("path");
const { createCanvas } = require("canvas");

let tray;

function generateTrayIcon(time) {
  const size = 256;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  // создаём закруглённый фон с градиентом
  const radius = 32;
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, "#8e2de2"); // фиолетовый
  gradient.addColorStop(1, "#4a00e0"); // тёмный фиолет
  ctx.fillStyle = gradient;

  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.lineTo(size - radius, 0);
  ctx.quadraticCurveTo(size, 0, size, radius);
  ctx.lineTo(size, size - radius);
  ctx.quadraticCurveTo(size, size, size - radius, size);
  ctx.lineTo(radius, size);
  ctx.quadraticCurveTo(0, size, 0, size - radius);
  ctx.lineTo(0, radius);
  ctx.quadraticCurveTo(0, 0, radius, 0);
  ctx.closePath();
  ctx.fill();

  // текст
  const [minutes, seconds] = time.split(":");

  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";

  // минуты сверху
  ctx.font = "bold 124px sans-serif";
  ctx.textBaseline = "bottom";
  ctx.fillText(minutes, size / 2, size / 2 + 8);

  // секунды снизу
  ctx.font = "bold 124px sans-serif";
  ctx.textBaseline = "top";
  ctx.fillText(seconds, size / 2, size / 2 - 8);

  const buffer = canvas.toBuffer("image/png");
  return nativeImage.createFromBuffer(buffer);
}

function createTray(win) {
  tray = new Tray(path.join(__dirname, "../icon.png"));

  const contextMenu = Menu.buildFromTemplate([
    { label: "Open", click: () => win.show() },
    { label: "Quit", click: () => process.exit() },
  ]);

  tray.setToolTip("Pomodoro");
  tray.setContextMenu(contextMenu);

  return tray;
}

function createTray(win) {
  tray = new Tray(path.join(__dirname, "../icon.png"));

  const contextMenu = Menu.buildFromTemplate([
    { label: "Open", click: () => win.show() },
    { label: "Quit", click: () => process.exit() },
  ]);

  tray.setToolTip("Pomodoro");
  tray.setContextMenu(contextMenu);

  return tray;
}

function updateTray(time) {
  if (!tray) return;
  const icon = generateTrayIcon(time);
  tray.setImage(icon);
  tray.setToolTip("🍅 " + time);
}

module.exports = { createTray, updateTray };
