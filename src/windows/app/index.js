/**
 * @fileoverview App window for configuration & such
 */
/** */
import path from 'node:path';

import electron from 'electron';

import AppState from '../../util/app-state.js';
import DatabaseConfig from "../../util/gse-config.js";

import { patchExternalURLs } from '../patch-external-urls.js';
import { listenStateTitleBar } from '../listen-state-titlebar.js';

const pathAssets = path.join(import.meta.dirname, "../../../static/");
const iconApp = electron.nativeImage.createFromPath(path.join(pathAssets, "/app/icon-app.png"));

class WindowApp {
    /**
     * The single instance of the app window
     * @type {electron.BrowserWindow}
     */
    static instance = null;

    static create() {
        // return the singular instance if exists
        if (this.instance)
            return this.instance;

        // ,make a new window
        const showOnStart = !DatabaseConfig.get("launchMinimized");
        const win = new electron.BrowserWindow({
            icon: iconApp,
            width: 740,
            height: 480,
            show: showOnStart,
            webPreferences: {
                preload: path.join(import.meta.dirname, 'preload.js'),
                devTools: AppState.developerEnvironment
            },
        });
        this.instance = win;
        if (!AppState.developerEnvironment)
            win.removeMenu();

        win.loadFile('build/app.html');
        win.on("close", (event) => {
            if (AppState.quitting) return;
            event.preventDefault();
            win.hide();
        });
        win.on("closed", () => {
            this.instance = null;
        });
        
        patchExternalURLs(win);
        listenStateTitleBar(win);
        return win;
    }
}

export default WindowApp;
