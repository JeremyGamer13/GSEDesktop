/**
 * @fileoverview App window for configuration & such
 */
/** */
import path from 'node:path';

import electron from 'electron';

import { listenStateTitleBar } from '../listen-state-titlebar.js';
import { patchExternalURLs } from '../patch-external-urls.js';

import AppState from '../../util/app-state.js';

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
        const win = new electron.BrowserWindow({
            width: 800,
            height: 600,
            frame: false,
            webPreferences: {
                preload: path.join(import.meta.dirname, 'preload.js'),
            },
        });

        win.loadFile('build/app.html');
        win.on("closed", () => {
            this.instance = null;
        });
        
        patchExternalURLs(win);
        listenStateTitleBar(win);
        return win;
    }
}

export default WindowApp;
