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
