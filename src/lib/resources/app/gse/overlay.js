import { browser } from "$app/env";

/**
 * Create the overlay window
 * @returns {Promise<void>}
 */
export const create = async () => {
    // @ts-ignore Added by preload.js
    return await window.gseOverlay.create();
}
/**
 * kill the overlay window
 * @returns {Promise<void>}
 */
export const kill = async () => {
    // @ts-ignore Added by preload.js
    return await window.gseOverlay.kill();
}

/**
 * Reset the elements within overlay window
 * @returns {Promise<void>}
 */
export const reset = async () => {
    // @ts-ignore Added by preload.js
    return await window.gseOverlay.reset();
}
/**
 * Show a message for 5 seconds within overlay window
 * @param {string} message the message to display
 * @returns {Promise<void>}
 */
export const message = async (message = "") => {
    // @ts-ignore Added by preload.js
    return await window.gseOverlay.message(message);
}

/**
 * Display something within the overlay window
 * TODO: Support this with types & stuff
 * @param {object} payload
 * @returns {Promise<void>}
 */
export const display = async (payload = {}) => {
    // @ts-ignore Added by preload.js
    return await window.gseOverlay.display(payload);
}
