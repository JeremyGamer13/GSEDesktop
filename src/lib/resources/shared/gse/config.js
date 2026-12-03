import { browser } from "$app/env";

/**
 * Read the config file
 * @returns {Promise<GSEConfig.Data>}
 */
export const read = async () => {
    // @ts-ignore Added by preload.js
    return await window.gseConfig.read();
}
/**
 * Write to the config file
 * @param {Partial<GSEConfig.Data>} partial object to shallow copy into config
 * @returns {Promise<GSEConfig.Data>}
 */
export const write = async (partial = {}) => {
    // @ts-ignore Added by preload.js
    return await window.gseConfig.write(partial);
}
