import { Scene } from "phaser";

export class SplashScene extends Scene {

    constructor() {
        super("SplashScene");
    }

    init() {
        this.cameras.main.fadeIn(1000, 0, 0, 0);   
    }

    create() {
        console.log("SplashScene create() called"); // Debug log
        
        // Add title text instead of logo
        const title = this.add.bitmapText(this.scale.width / 2, this.scale.height / 2, "knighthawks", "STARNOJI", 48);
        title.setOrigin(0.5, 0.5);
        title.postFX.addShine(1, .2, 5);
        
        this.time.addEvent({
            delay: 2000,
            callback: () => {
                const main_camera = this.cameras.main.fadeOut(1000, 0, 0, 0);
                // Fadeout complete
                main_camera.once("camerafadeoutcomplete", () => {
                    this.scene.start("UsernameScene");
                });
            }
        });
    }

}