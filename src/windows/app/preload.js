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
const onStateChangeListeners = new Set();
electron.contextBridge.exposeInMainWorld('ipcWindow', {
    minimize:       async () => await electron.ipcRenderer.invoke("window-app-minimize"),
    maximizeToggle: async () => await electron.ipcRenderer.invoke("window-app-maximize-toggle"),
    close:          async () => await electron.ipcRenderer.invoke("window-app-close"),
    onStateChange: (callback) => {
        onStateChangeListeners.add(callback);
        return () => onStateChangeListeners.delete(callback);
    },
});
electron.ipcRenderer.on("window-app-state-titlebar", (_, state) => {
    for (const callback of onStateChangeListeners) {
        queueMicrotask(() => callback(state));
    }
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
});
