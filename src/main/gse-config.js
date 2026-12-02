/**
 * @fileoverview This fragment is intended to handle main requests to get the GSE config
 */
/** */
import electron from 'electron';

import DatabaseConfig from '../util/gse-config.js';

electron.ipcMain.handle("gse-config-read", () => {
    return structuredClone(DatabaseConfig.data);
});
