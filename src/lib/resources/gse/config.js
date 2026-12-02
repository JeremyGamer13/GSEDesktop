import { browser } from "$app/env";

/**
 * Read the config file
 * @returns {Promise<GSEConfig.Data>}
 */
export const read = async () => {
    // @ts-ignore Added by preload.js
    return await window.gseConfig.read();
}
