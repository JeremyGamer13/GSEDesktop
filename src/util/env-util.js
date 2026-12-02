import 'dotenv/config';

/**
 * Enforce a `string` value from a .env key
 * @param {string} env The key to grab the value of
 * @returns {string} The value of the .env key
 */
const get = (env) => {
    const value = process.env[env];
    return String(value);
};
/**
 * Enforce a `boolean` value from a .env key
 * @param {string} env The key to grab the value of
 * @returns {boolean} The value of the .env key
 */
const getBool = (env) => {
    const value = process.env[env];
    return String(value) === 'true';
};
/**
 * Enforce a `number` value from a .env key
 * @param {string} env The key to grab the value of
 * @returns {number} The value of the .env key
 */
const getNumber = (env) => {
    const value = process.env[env];
    return Number(value);
};

/**
 * A helper utility to make grabbing arbitrary keys from process.env cleaner & timing-independent.
 */
export default {
    get,
    getBool,
    getNumber,
};
