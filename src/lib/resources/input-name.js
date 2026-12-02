import { platform } from "./shared/ipc/platform.js";

// NOTE: Never expose UiohookKey key codes outside of the app's internals (not even config files should use them)
export const MapNameToDisplay = new Map([
    ["Backspace", "Backspace"],
    ["Tab", "Tab"],
    ["Enter", "Enter"],
    ["CapsLock", "Caps Lock"],
    ["Escape", "Esc"],
    ["Space", "Space"],
    ["PageUp", "Page Up"],
    ["PageDown", "Page Down"],
    ["End", "End"],
    ["Home", "Home"],
    ["ArrowLeft", "Left Arrow"],
    ["ArrowUp", "Up Arrow"],
    ["ArrowRight", "Right Arrow"],
    ["ArrowDown", "Down Arrow"],
    ["Insert", "Insert"],
    ["Delete", "Delete"],
    ["0", "0"],
    ["1", "1"],
    ["2", "2"],
    ["3", "3"],
    ["4", "4"],
    ["5", "5"],
    ["6", "6"],
    ["7", "7"],
    ["8", "8"],
    ["9", "9"],
    ["A", "A"],
    ["B", "B"],
    ["C", "C"],
    ["D", "D"],
    ["E", "E"],
    ["F", "F"],
    ["G", "G"],
    ["H", "H"],
    ["I", "I"],
    ["J", "J"],
    ["K", "K"],
    ["L", "L"],
    ["M", "M"],
    ["N", "N"],
    ["O", "O"],
    ["P", "P"],
    ["Q", "Q"],
    ["R", "R"],
    ["S", "S"],
    ["T", "T"],
    ["U", "U"],
    ["V", "V"],
    ["W", "W"],
    ["X", "X"],
    ["Y", "Y"],
    ["Z", "Z"],
    ["Numpad0", "Numpad 0"],
    ["Numpad1", "Numpad 1"],
    ["Numpad2", "Numpad 2"],
    ["Numpad3", "Numpad 3"],
    ["Numpad4", "Numpad 4"],
    ["Numpad5", "Numpad 5"],
    ["Numpad6", "Numpad 6"],
    ["Numpad7", "Numpad 7"],
    ["Numpad8", "Numpad 8"],
    ["Numpad9", "Numpad 9"],
    ["NumpadMultiply", "Numpad *"],
    ["NumpadAdd", "Numpad +"],
    ["NumpadSubtract", "Numpad -"],
    ["NumpadDecimal", "Numpad ."],
    ["NumpadDivide", "Numpad /"],
    ["NumpadEnter", "Numpad Enter"],
    ["NumpadEnd", "Numpad End"],
    ["NumpadArrowDown", "Numpad Down Arrow"],
    ["NumpadPageDown", "Numpad Page Down"],
    ["NumpadArrowLeft", "Numpad Left Arrow"],
    ["NumpadArrowRight", "Numpad Right Arrow"],
    ["NumpadHome", "Numpad Home"],
    ["NumpadArrowUp", "Numpad Up Arrow"],
    ["NumpadPageUp", "Numpad Page Up"],
    ["NumpadInsert", "Numpad Insert"],
    ["NumpadDelete", "Numpad Delete"],
    ["F1", "F1"],
    ["F2", "F2"],
    ["F3", "F3"],
    ["F4", "F4"],
    ["F5", "F5"],
    ["F6", "F6"],
    ["F7", "F7"],
    ["F8", "F8"],
    ["F9", "F9"],
    ["F10", "F10"],
    ["F11", "F11"],
    ["F12", "F12"],
    ["F13", "F13"],
    ["F14", "F14"],
    ["F15", "F15"],
    ["F16", "F16"],
    ["F17", "F17"],
    ["F18", "F18"],
    ["F19", "F19"],
    ["F20", "F20"],
    ["F21", "F21"],
    ["F22", "F22"],
    ["F23", "F23"],
    ["F24", "F24"],
    ["Semicolon", ";"],
    ["Equal", "="],
    ["Comma", ","],
    ["Minus", "-"],
    ["Period", "."],
    ["Slash", "/"],
    ["Backquote", "`"],
    ["BracketLeft", "["],
    ["Backslash", "\\"],
    ["BracketRight", "]"],
    ["Quote", "'"],
    ["Ctrl", "Ctrl"],
    ["CtrlRight", "Right Ctrl"],
    ["Alt", "Alt"],
    ["AltRight", "Right Alt"],
    ["Shift", "Shift"],
    ["ShiftRight", "Right Shift"],
    ["Meta", "Meta"],
    ["MetaRight", "Right Meta"],
    ["NumLock", "Num Lock"],
    ["ScrollLock", "Scroll Lock"],
    ["PrintScreen", "Print Screen"],
]);

/**
 * Turns a safe input name into a display name (and changes for platform)
 * @param {string} inputName the safe name
 * @returns {string} a display name
 */
export const rewriteInput = (inputName) => {
    const isWin = platform === "win32";
    const isMac = platform === "darwin";
    switch (inputName) {
        case "Meta":
            if (isMac) return "Command";
            if (isWin) return "Win";
            return "Meta";
        case "MetaRight":
            if (isMac) return "Right Command";
            if (isWin) return "Right Win";
            return "Right Meta";
        case "Alt":
            return !isMac ? "Alt" : "Option";
        case "AltRight":
            return !isMac ? "Right Alt" : "Right Option";
        case "Ctrl":
            return !isMac ? "Ctrl" : "Control";
        case "CtrlRight":
            return !isMac ? "Right Ctrl" : "Right Control";
        case "Backspace":
            return !isMac ? "Backspace" : "Delete";
        case "Delete":
            // NOTE: Not sure what name works best for Mac? They usually only have 1 delete key but potentially having 2 keys named Delete can be problematic
            return !isMac ? "Delete" : "Forward Delete";
        default:
            return MapNameToDisplay.get(inputName) || inputName;
    }
};

/**
 * Deduplicates and resorts input safe names to Ctrl, Shift, Alt, Meta, Key
 * 
 * The full resort can be: `Ctrl, CtrlRight, Shift, ShiftRight, Alt, AltRight, Meta, MetaRight, ...Keys`
 * @param {string[]} inputs safe names
 * @returns {string[]} safe names, but resorted
 */
export const resortInputs = (inputs = []) => {
    const newKeys = new Set();
    for (const name of ["Ctrl", "CtrlRight", "Shift", "ShiftRight", "Alt", "AltRight", "Meta", "MetaRight"]) {
        if (inputs.includes(name))
            newKeys.add(name);
    }
    
    // NOTE: preserve the original order (otherwise if you pressed ctrl + Left Right Down then it would become ctrl + Down Left Right randomly)
    for (const input of inputs) {
        newKeys.add(input);
    }
    return [...newKeys];
};
/**
 * Combines inputs into a + combo display string
 * 
 * For UIs that can separate the keys into different elements, use resortInputs instead.
 * @param {string[]} inputs safe names
 * @returns {string} a combined display
 */
export const combineInputs = (inputs = []) => {
    return resortInputs(inputs).map(safe => rewriteInput(safe)).join(" + ");
};
