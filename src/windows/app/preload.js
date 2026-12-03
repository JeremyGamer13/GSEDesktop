const electron = require("electron");

// ipcVersions
electron.contextBridge.exposeInMainWorld('ipcVersions', {
    versions: {
        node: process.versions.node,
        chrome: process.versions.chrome,
        electron: process.versions.electron,
    }
});

// ipcPlatform
electron.contextBridge.exposeInMainWorld('ipcPlatform', {
    platform: process.platform,
    arch: process.arch,
});

// ipcWindow
electron.contextBridge.exposeInMainWorld('ipcWindow', {
    minimize:       async () => await electron.ipcRenderer.invoke("window-minimize"),
    maximizeToggle: async () => await electron.ipcRenderer.invoke("window-maximize-toggle"),
    close:          async () => await electron.ipcRenderer.invoke("window-close"),
});
electron.ipcRenderer.on("window-state-titlebar", (_, state) => {
    window.dispatchEvent(new CustomEvent("gse-window-state-titlebar", { detail: state }));
});

// ipcDialog
electron.contextBridge.exposeInMainWorld('ipcDialog', {
    showMessageBox: async (options) => await electron.ipcRenderer.invoke("dialog-message", options),
    showErrorBox: async (title, content) => await electron.ipcRenderer.invoke("dialog-error", {title, content}),
    showOpenDialog: async (options) => await electron.ipcRenderer.invoke("dialog-open", options),
    showSaveDialog: async (options) => await electron.ipcRenderer.invoke("dialog-save", options),
});

// gseConfig
electron.contextBridge.exposeInMainWorld('gseConfig', {
    read: async () => await electron.ipcRenderer.invoke("gse-config-read"),
    write: async (partial) => await electron.ipcRenderer.invoke("gse-config-write", partial),
});

// gseOverlay
electron.contextBridge.exposeInMainWorld('gseOverlay', {
    create: async () => await electron.ipcRenderer.invoke("gse-overlay-create"),
    kill: async () => await electron.ipcRenderer.invoke("gse-overlay-kill"),
    reset: async () => await electron.ipcRenderer.invoke("gse-overlay-reset"),
    message: async (message = "") => await electron.ipcRenderer.invoke("gse-overlay-message", message),
    display: async (payload = {}) => await electron.ipcRenderer.invoke("gse-overlay-display", payload),
});
