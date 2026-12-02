/**
 * @fileoverview This fragment is intended to handle main requests to control the GSE overlay window
 */
/** */
import electron from 'electron';

import WindowOverlay from "../windows/overlay/index.js";

electron.ipcMain.handle("gse-overlay-create", () => {
    WindowOverlay.create();
});
electron.ipcMain.handle("gse-overlay-kill", () => {
    if (!WindowOverlay.instance)
        return;
    WindowOverlay.instance.close();
});

electron.ipcMain.handle("gse-overlay-reset", () => {
    if (!WindowOverlay.instance)
        return;
    WindowOverlay.instance.webContents.send("gse-overlay-reset");
});
electron.ipcMain.handle("gse-overlay-message", (_, message = "") => {
    if (!WindowOverlay.instance)
        return;
    WindowOverlay.instance.webContents.send("gse-overlay-message", message);
});

electron.ipcMain.handle("gse-overlay-display", (_, payload = {}) => {
    if (!WindowOverlay.instance)
        return;
    WindowOverlay.instance.webContents.send("gse-overlay-display", payload);
});
