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

// gseConfig
electron.contextBridge.exposeInMainWorld('gseConfig', {
    read: async () => await electron.ipcRenderer.invoke("gse-config-read"),
});

// gseOverlay
electron.ipcRenderer.on("gse-overlay-reset", () => {
    window.dispatchEvent(new CustomEvent("gse-overlay-reset"));
});
electron.ipcRenderer.on("gse-overlay-message", (_, message = "") => {
    window.dispatchEvent(new CustomEvent("gse-overlay-message", { detail: message }));
});
electron.ipcRenderer.on("gse-overlay-display", (_, payload = {}) => {
    window.dispatchEvent(new CustomEvent("gse-overlay-display", { detail: payload }));
});
