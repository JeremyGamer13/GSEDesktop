import fs from "node:fs/promises";
import path from "node:path";

import electron from 'electron';

class AppState {
    static developerEnvironment = !electron.app.isPackaged;

    static quitting = false;
    static initialSetup = false;
}

export default AppState;
