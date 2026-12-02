import { browser } from "$app/environment";

/**
 * Shows a message box.
 * @param {import("electron").MessageBoxOptions} options 
 * @returns {Promise<import("electron").MessageBoxReturnValue>}
 */
export const showMessageBox = async (options = { message: "" }) => {
    // @ts-ignore Added by preload.js
    return await window.ipcDialog.showMessageBox(options);
}
/**
 * Displays a modal dialog that shows an error message.
 * @param {string} title The title to display in the error box.
 * @param {string} content The text content to display in the error box.
 */
export const showErrorBox = async (title = "", content = "") => {
    // @ts-ignore Added by preload.js
    await window.ipcDialog.showErrorBox(title, content);
}
/**
 * @deprecated not implemented
 * @todo TODO: Add this
 */
export const showOpenDialog = async () => {
    // @ts-ignore Added by preload.js
    // TODO: This
    throw new Error("Not implemented");
}
/**
 * @deprecated not implemented
 * @todo TODO: Add this
 */
export const showSaveDialog = async () => {
    // @ts-ignore Added by preload.js
    // TODO: This
    throw new Error("Not implemented");
}

// Helpers
export const alert = async (message = "") => {
    // @ts-ignore Added by preload.js
    await showMessageBox({
        type: "info",
        title: "GSEDesktop",
        message: message
    });
}
export const confirm = async (message = "") => {
    // @ts-ignore Added by preload.js
    const result = await showMessageBox({
        type: 'question',
        title: 'Confirm',
        message: `${message}`,
        buttons: ['Cancel', 'OK'],
        defaultId: 1,
        cancelId: 0
    });
    return result.response === 1;
}
export const error = async (message = "") => {
    // @ts-ignore Added by preload.js
    await showErrorBox("GSEDesktop Error", `${message}`);
}
