/**
 * @fileoverview This fragment is intended to handle windows asking to perform title bar events on themselves
 */
/** */
import electron from 'electron';

electron.ipcMain.handle("window-minimize", (event) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    if (!win || win.isDestroyed()) return;
    win.minimize();
});
electron.ipcMain.handle('window-maximize-toggle', (event) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    if (!win || win.isDestroyed()) return;
    if (!win.isMaximized()) {
        win.maximize();
    } else {
        win.unmaximize();
    }
});

electron.ipcMain.handle("window-close", (event) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    if (!win || win.isDestroyed()) return;
    win.close();
});
