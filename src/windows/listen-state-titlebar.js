import electron from 'electron';

/**
 * Listen to title bar events on this window to update maximize, minimize, and close the window
 * @param {electron.BrowserWindow} window 
 */
export const listenStateTitleBar = (window) => {
    const sendState = () => {
        window.webContents.send("window-state-titlebar", {
            minimized: window.isMinimized(),
            maximized: window.isMaximized(),
        });
    };

    window.on("maximize", () => sendState());
    window.on("unmaximize", () => sendState());
    window.on("minimize", () => sendState());
};
