import fs from "node:fs/promises";
import path from "node:path";

import electron from "electron";

import WindowApp from "./windows/app/index.js";
import WindowOverlay from "./windows/overlay/index.js";

import AppState from "./util/app-state.js";
import AppPaths from './util/app-paths.js';
import DatabaseConfig from "./util/gse-config.js";

import "./main/gse-config.js";
import "./main/gse-overlay.js";
import "./main/system-tray.js";
import "./main/system-notification.js";
import "./main/title-bar.js";
import "./main/renderer-dialog.js";

// NOTE: Try to create core folders before creating other things
await AppPaths.ensureCoreDirectories();

electron.app.whenReady().then(async () => {
    electron.app.setAppUserModelId('com.jeremygamer13.gsedesktop');

    WindowApp.create();
    if (DatabaseConfig.get("launchOverlay"))
        WindowOverlay.create();
    
    // next write to the db removes firstTime flag
    DatabaseConfig.setLocal("firstTime", false);
});
electron.app.on('window-all-closed', () => {
    if (AppState.quitting)
        electron.app.quit();
});
