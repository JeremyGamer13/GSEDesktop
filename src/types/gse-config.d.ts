declare namespace GSEConfig {
    /**
     * overlay = Typical overlay;
     * 
     * exclusive = Fullscreen application (can break some games);
     * 
     * borderless = draggable window, no border;
     * 
     * windowed = draggable w/ border
     */
    type OverlayWindowType = "overlay" | "exclusive" | "borderless" | "windowed";

    /**
     * Represents config data.
     */
    interface Data {
        /** first time wsetup */
        firstTime: boolean;
        /** when the app is open, allow green screen effects immediately (open the overlay window on startup) */
        launchOverlay: boolean;
        /** launch on PC startup. */
        launchStartup: boolean;
        /** launch the config window minimized on PC startup. */
        launchMinimized: boolean;
        /** remind the user that the app has opened on startup (system notif) */
        launchReminder: boolean;

        /** keybind to open the overlay */
        keybindOverlayOpen: string[];
        /** keybind to close the overlay */
        keybindOverlayClose: string[];
        /** keybind to reset everything in the overlay */
        keybindOverlayReset: string[];
        /** keybind to show the config window */
        keybindConfigOpen: string[];
        /** keybind to hide the config window */
        keybindConfigClose: string[];

        /** the way to make the overlay window on creation */
        overlayWindowType: OverlayWindowType;
        /** false = disable transparency */
        overlayWindowBackgroundTransparent: boolean;
        /** set a bg color. with transparency, this lets you use colored overlays */
        overlayWindowBackgroundColor: string;
    }
}
