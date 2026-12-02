/**
 * @fileoverview Overlay window
 */
/** */
import path from 'node:path';

import electron from 'electron';

import AppState from '../../util/app-state.js';

const pathAssets = path.join(import.meta.dirname, "../../../static/");
const iconOverlay = electron.nativeImage.createFromPath(path.join(pathAssets, "/app/icon-overlay.png"));

class WindowOverlay {
    /**
     * The single instance of the overlay window
     * @type {electron.BrowserWindow}
     */
    static instance = null;

    static create() {
        // return the singular instance if exists
        if (this.instance)
            return this.instance;

        // ,make a new window
        // NOTE: Making the overlay window fullscreen breaks some apps that also want to be in fullscreen. (at least on windows)
        // TODO: Configuration for which display to use
        // TODO: Config for fullscreen type
        const display = electron.screen.getPrimaryDisplay();
        const { x, y, width, height } = display.workArea;
        const win = new electron.BrowserWindow({
            icon: iconOverlay,
            width,
            height,
            frame: false,
            resizable: false,
            minimizable: false,
            transparent: true,
            webPreferences: {
                preload: path.join(import.meta.dirname, 'preload.js'),
            },
        });

        win.setIgnoreMouseEvents(true);
        win.setAlwaysOnTop(true, "screen-saver");
        win.setPosition(x, y, false);
        win.blur();

        win.loadFile('build/overlay.html');
        win.on("closed", () => {
            this.instance = null;
        });
        return win;
    }
}

export default WindowOverlay;
