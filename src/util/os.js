import electron from "electron";

import * as Canvas from "skia-canvas";
import screenshots from "node-screenshots";

class OperatingSystem {
    static async screenshot() {
        const display = electron.screen.getPrimaryDisplay();
        const monitor = screenshots.Monitor.fromPoint(display.bounds.x, display.bounds.y);

        const image = await monitor.captureImage();
        const buffer = await image.toPng();
        
        // crop to only the electron area
        const x = Math.ceil(display.workArea.x * display.scaleFactor);
        const y = Math.ceil(display.workArea.y * display.scaleFactor);
        const width = Math.floor(display.workArea.width * display.scaleFactor);
        const height = Math.floor(display.workArea.height * display.scaleFactor);

        const canvas = new Canvas.Canvas(width, height);
        const ctx = canvas.getContext("2d");
        
        const loadedImage = await Canvas.loadImage(buffer);
        ctx.drawImage(loadedImage, x, y, width, height, 0, 0, width, height);
        return await canvas.toBuffer("image/png");
    }
}

export default OperatingSystem;