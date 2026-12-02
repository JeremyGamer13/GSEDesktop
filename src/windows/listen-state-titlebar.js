import electron from 'electron';

/**
 * Listen to title bar events on this window to update maximize, minimize, and close the window
 * @param {electron.BrowserWindow} window 
 */
export const listenStateTitleBar = (window) => {
    const sendState = () => {
        window.webContents.send("window-app-state-titlebar", {
            minimized: window.isMinimized(),
            maximized: window.isMaximized(),
        });
    };

    window.on("maximize", () => sendState());
    window.on("unmaximize", () => sendState());
    window.on("minimize", () => sendState());

    electron.ipcMain.handle("window-app-minimize", (event) => {
        const win = electron.BrowserWindow.fromWebContents(event.sender);
        if (win !== window) return;
        win.minimize();
        sendState();
    });
    electron.ipcMain.handle('window-app-maximize-toggle', (event) => {
        const win = electron.BrowserWindow.fromWebContents(event.sender);
        if (win !== window) return;

        if (!win.isMaximized()) {
            win.maximize();
        } else {
            win.unmaximize();
        }
        sendState();
    });
    
    electron.ipcMain.handle("window-app-close", (event) => {
        const win = electron.BrowserWindow.fromWebContents(event.sender);
        if (win !== window) return;
        win.close();
    });
};
