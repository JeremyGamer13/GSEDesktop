import electron from 'electron';

/**
 * Makes external URLs opened via <a> tags or other methods cause the browser to be invoked rather than the app browser
 * @param {electron.BrowserWindow} window 
 */
export const patchExternalURLs = (window) => {
    window.webContents.setWindowOpenHandler(({ url }) => {
        try {
            const targetUrl = new URL(url);
            if (targetUrl.protocol === "http:" || targetUrl.protocol === "https:") {
                electron.shell.openExternal(url);
            }
        } finally {
            // NOTE: This assumes that we never want window.open() to work (which we dont, in this app at least)
            return { action: 'deny' };
        }
    });
    window.webContents.on('will-navigate', (event, url) => {
        try {
            const currentUrl = new URL(window.webContents.getURL());
            const targetUrl = new URL(url);

            if (!targetUrl.host) return event.preventDefault();
            if (targetUrl.host !== currentUrl.host) {
                if (targetUrl.protocol === "http:" || targetUrl.protocol === "https:") {
                    electron.shell.openExternal(url);
                }
                
                return event.preventDefault();
            }
        } catch (err) {
            console.warn(err);
            event.preventDefault();
        }
    });
};
