import fs from "node:fs/promises";
import path from "node:path";

import electron from "electron";

import WindowApp from "../windows/app/index.js";
import WindowOverlay from "../windows/overlay/index.js";

import AppState from "../util/app-state.js";

const pathAssets = path.join(import.meta.dirname, "../../static/");
const iconApp = electron.nativeImage.createFromPath(path.join(pathAssets, "/app/icon-app.png"));
electron.app.whenReady().then(async () => {
    const tray = new electron.Tray(iconApp);
    tray.setToolTip('GSEDesktop - Green Screen Effects for Desktop');
    tray.setTitle('GSEDesktop');

    const contextMenu = electron.Menu.buildFromTemplate([{
        type: 'normal',
        label: 'Show Configuration',
        click: () => {
            if (!WindowApp.instance) return;
            WindowApp.instance.show();
        }
    }, {
        type: 'normal',
        label: 'Quit GSEDesktop',
        click: () => {
            AppState.quitting = true;
            electron.app.quit();
        }
    }]);

    tray.setContextMenu(contextMenu);
    tray.on("click", () => {
        if (!WindowApp.instance) return;
        WindowApp.instance.show();
    });

    electron.app.on('before-quit', () => {
        tray.destroy();
    });
});