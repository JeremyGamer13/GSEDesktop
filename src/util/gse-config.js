import fs from "node:fs/promises";
import path from "node:path";

import Database from "sync-json-database";
import { UiohookKey } from "uiohook-napi";

import AppPaths from './app-paths.js';
import { MapRawToName } from "./input-map.js";
await AppPaths.ensureCoreDirectories();

const DatabaseConfig = new Database(path.join(AppPaths.pathDatabases, "config.json"), { indented: true });

/** NOTE: Reset config before doing anything @type {GSEConfig.Data} */
const defaultConfig = {
    "firstTime": true,
    "launchOverlay": true,
    "launchStartup": false,
    "launchMinimized": false,
    "launchReminder": false,

    "keybindOverlayOpen": [MapRawToName.get(UiohookKey.Ctrl), MapRawToName.get(UiohookKey.Shift), MapRawToName.get(UiohookKey.F6)],
    "keybindOverlayClose": [MapRawToName.get(UiohookKey.Ctrl), MapRawToName.get(UiohookKey.Shift), MapRawToName.get(UiohookKey.F7)],
    "keybindOverlayReset": [MapRawToName.get(UiohookKey.Ctrl), MapRawToName.get(UiohookKey.Shift), MapRawToName.get(UiohookKey.F8)],
    "keybindConfigOpen": [MapRawToName.get(UiohookKey.Ctrl), MapRawToName.get(UiohookKey.Shift), MapRawToName.get(UiohookKey.Alt), MapRawToName.get(UiohookKey.F6)],
    "keybindConfigClose": [MapRawToName.get(UiohookKey.Ctrl), MapRawToName.get(UiohookKey.Shift), MapRawToName.get(UiohookKey.Alt), MapRawToName.get(UiohookKey.F7)],

    "overlayWindowType": "overlay",
    "overlayWindowBackgroundTransparent": true,
    "overlayWindowBackgroundColor": "#00000000",
};
if (DatabaseConfig.get("firstTime") !== false) {
    for (const key in defaultConfig) {
        const defaultValue = defaultConfig[key];
        DatabaseConfig.setLocal(key, defaultValue);
    }
    DatabaseConfig.saveDataToFile();
}

export default DatabaseConfig;
