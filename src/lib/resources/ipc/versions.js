import { browser } from "$app/environment";

/** @ts-ignore Added by preload.js @type {string} */
export const node = browser ? window.ipcVersions.versions.node : "";
/** @ts-ignore Added by preload.js @type {string} */
export const chrome = browser ? window.ipcVersions.versions.chrome : "";
/** @ts-ignore Added by preload.js @type {string} */
export const electron = browser ? window.ipcVersions.versions.electron : "";
