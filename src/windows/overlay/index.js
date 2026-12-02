/**
 * @fileoverview Overlay window
 */
/** */
import path from 'node:path';

import electron from 'electron';

import AppState from '../../util/app-state.js';
import DatabaseConfig from "../../util/gse-config.js";

import { patchExternalURLs } from '../patch-external-urls.js';
import { listenStateTitleBar } from '../listen-state-titlebar.js';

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
        // NOTE: Making the overlay window fullscreen ("exclusive" in config) breaks some apps that also want to be in fullscreen. (at least on windows)
        const windowType = DatabaseConfig.get("overlayWindowType");
        const transparent = DatabaseConfig.get("overlayWindowBackgroundTransparent") !== false;

        // TODO: Configuration for which display to use
        const display = electron.screen.getPrimaryDisplay();
        const { x, y, width, height } = display.workArea;
        const win = new electron.BrowserWindow({
            icon: iconOverlay,
            width,
            height,
            frame: windowType === "windowed",
            resizable: !transparent,
            minimizable: windowType === "borderless" || windowType === "windowed",
            transparent: transparent,
            fullscreen: windowType === "exclusive",
            webPreferences: {
                preload: path.join(import.meta.dirname, 'preload.js'),
                devTools: AppState.developerEnvironment
            },
        });
        this.instance = win;
        if (!AppState.developerEnvironment)
            win.removeMenu();

        if (!(windowType === "borderless" || windowType === "windowed")) {
            win.setIgnoreMouseEvents(true);
            win.setAlwaysOnTop(true, "screen-saver");
        }
        win.setPosition(x, y, false);
        win.blur();

        win.loadFile('build/overlay.html');
        win.on("closed", () => {
            this.instance = null;
        });

        patchExternalURLs(win);
        listenStateTitleBar(win);
        return win;
    }
}

export default WindowOverlay;
