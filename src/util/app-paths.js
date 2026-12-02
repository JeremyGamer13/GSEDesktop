import fs from "node:fs/promises";
import path from "node:path";

import electron from 'electron';

class AppPaths {
    static get pathData() {
        return path.join(electron.app.getPath("userData"), "GSEDesktopData", "data");
    }
    static get pathDatabases() {
        return path.join(electron.app.getPath("userData"), "GSEDesktopData", "databases");
    }
    static get pathLogs() {
        return path.join(electron.app.getPath("userData"), "GSEDesktopData", "logs");
    }
    static get pathCache() {
        return path.join(electron.app.getPath("userData"), "GSEDesktopData", "cache");
    }
    static get pathTemp() {
        return path.join(electron.app.getPath("userData"), "GSEDesktopData", "temp");
    }

    /**
     * Creates the data, databases, logs, cache, temp folders
     * @returns {Promise<void>}
     */
    static async ensureCoreDirectories() {
        await fs.mkdir(this.pathData, { recursive: true });
        await fs.mkdir(this.pathDatabases, { recursive: true });
        await fs.mkdir(this.pathLogs, { recursive: true });
        await fs.mkdir(this.pathCache, { recursive: true });
        await fs.mkdir(this.pathTemp, { recursive: true });
    }
}

export default AppPaths;
