import { Scene } from "phaser";

export class GameOverScene extends Scene {
    end_points = 0;
    username = "";
    constructor() {
        super("GameOverScene");
    }

    init(data) {
        this.cameras.main.fadeIn(1000, 0, 0, 0);
        this.end_points = data.points || 0;
        this.username = data.username || "Anonymous";
    }

    create() {
        // Backgrounds
        this.add.image(0, 0, "background")
            .setOrigin(0, 0)
            .setDisplaySize(this.scale.width, this.scale.height);
        this.add.image(0, this.scale.height, "floor")
            .setOrigin(0, 1);

        // Rectangles to show the text
        // Background rectangles
        this.add.rectangle(
            0,
            this.scale.height / 2,
            this.scale.width,
            90,
            0xffffff
        ).setAlpha(.8).setOrigin(0, 0.5);
        this.add.rectangle(
            0,
            this.scale.height / 2 + 75,
            this.scale.width,
            60,
            0x000000
        ).setAlpha(.8).setOrigin(0, 0.5);

        const gameover_text = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2,
            "knighthawks",
            "STARNOJI\nGAME OVER",
            36,
            1
        )
        gameover_text.setOrigin(0.5, 0.5);
        gameover_text.postFX.addShine();

        this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 + 60,
            "pixelfont",
            `${this.username}: ${this.end_points} POINTS`,
            16
        ).setOrigin(0.5, 0.5);

        this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 + 90,
            "pixelfont",
            "CLICK TO RESTART",
            16
        ).setOrigin(0.5, 0.5);

        this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height - 50,
            "pixelfont",
            "PRESS L FOR LEADERBOARD",
            14
        ).setOrigin(0.5, 0.5);

        // Save score to database
        this.saveScore();

        // Click to restart
        this.time.addEvent({
            delay: 1000,
            callback: () => {
                this.input.on("pointerdown", () => {
                    this.scene.start("UsernameScene");
                });
                
                // Add keyboard input for leaderboard
                this.input.keyboard.on("keydown-L", () => {
                    this.scene.start("LeaderboardScene");
                });
            }
        
        })
    }

    async saveScore() {
        try {
            const response = await fetch('http://localhost:3000/api/save-score', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: this.username,
                    points: this.end_points
                })
            });
            
            if (response.ok) {
                console.log('Score saved successfully');
            } else {
                console.error('Failed to save score');
            }
        } catch (error) {
            console.error('Error saving score:', error);
        }
    }
}