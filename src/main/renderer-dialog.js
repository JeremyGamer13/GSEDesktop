/**
 * @fileoverview This fragment is intended to handle main requests to show dialog boxes & file open/save dialogs
 */
/** */
import electron from 'electron';

electron.ipcMain.handle("dialog-message", async (event, options) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    return electron.dialog.showMessageBox(win, options);
});
electron.ipcMain.handle("dialog-error", async (_, { title = "", content = "" } = {}) => {
    electron.dialog.showErrorBox(`${title}`, `${content}`);
});

// TODO: These should probably have whitelisting & such associated, which this fragment can export for other files to check
// TODO: These arent fully implemented in the frontend
electron.ipcMain.handle("dialog-open", async (event, options) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    return electron.dialog.showOpenDialog(win, options);
});
electron.ipcMain.handle("dialog-save", async (event, options) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    return electron.dialog.showSaveDialog(win, options);
});
