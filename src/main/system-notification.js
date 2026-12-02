import fs from "node:fs/promises";
import path from "node:path";

import electron from "electron";

import WindowApp from "../windows/app/index.js";
import WindowOverlay from "../windows/overlay/index.js";

import AppState from "../util/app-state.js";
import DatabaseConfig from '../util/gse-config.js';

const pathAssets = path.join(import.meta.dirname, "../../static/");
const iconApp = electron.nativeImage.createFromPath(path.join(pathAssets, "/app/icon-app.png"));
electron.app.whenReady().then(async () => {
    if (!DatabaseConfig.get("launchReminder")) return;
    const notification = new Electron.Notification({
        title: "GSEDesktop",
        body: "GSEDesktop is active. Close in system tray to exit.",
        icon: iconApp,
    });

    notification.show();
});
