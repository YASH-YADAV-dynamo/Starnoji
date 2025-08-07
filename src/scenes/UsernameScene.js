import { Scene } from "phaser";

export class UsernameScene extends Scene {
    constructor() {
        super("UsernameScene");
    }

    init() {
        this.cameras.main.fadeIn(1000, 0, 0, 0);
        this.username = "";
        this.cursorVisible = true;
    }

    create() {
        console.log("UsernameScene create() called"); // Debug log
        
        // Add background image
        this.add.image(0, 0, "background")
            .setOrigin(0, 0)
            .setDisplaySize(this.scale.width, this.scale.height);
        
        // Background rectangles - smaller for mobile
        this.add.rectangle(
            0,
            this.scale.height / 2,
            this.scale.width,
            100,
            0xffffff
        ).setAlpha(.8).setOrigin(0, 0.5);
        this.add.rectangle(
            0,
            this.scale.height / 2 + 70,
            this.scale.width,
            40,
            0x000000
        ).setAlpha(.8).setOrigin(0, 0.5);

        // Title
        const title = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 - 25,
            "knighthawks",
            "ENTER USERNAME",
            28,
            1
        );
        title.setOrigin(0.5, 0.5);

        // Username display text
        this.usernameText = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 + 10,
            "knighthawks",
            "",
            20,
            1
        );
        this.usernameText.setOrigin(0.5, 0.5);

        // Cursor
        this.cursor = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 + 10,
            "knighthawks",
            "|",
            20,
            1
        );
        this.cursor.setOrigin(0, 0.5);

        // Add a subtle border to indicate input area
        this.add.rectangle(
            this.scale.width / 2,
            this.scale.height / 2 + 10,
            200,
            30,
            0x000000
        ).setAlpha(0.1).setOrigin(0.5, 0.5);

        // Instruction text
        this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 + 70,
            "pixelfont",
            "TYPE & PRESS ENTER",
            14
        ).setOrigin(0.5, 0.5);

        // Blinking cursor animation
        this.time.addEvent({
            delay: 500,
            loop: true,
            callback: () => {
                this.cursorVisible = !this.cursorVisible;
                this.cursor.setVisible(this.cursorVisible);
            }
        });

        // Enable keyboard input
        this.input.keyboard.enabled = true;
        
        // Add a default username after 3 seconds
        this.time.addEvent({
            delay: 3000,
            callback: () => {
                if (!this.username.trim()) {
                    this.username = "Player";
                    this.updateUsernameDisplay();
                }
            }
        });
        
        console.log("UsernameScene create() completed"); // Debug log
    }

    update() {
        // Handle keyboard input in update loop
        if (this.input.keyboard.checkDown(this.input.keyboard.addKey('ENTER'), 100)) {
            if (this.username.trim()) {
                this.scene.start("MainScene", { username: this.username.trim() });
            }
        }

        if (this.input.keyboard.checkDown(this.input.keyboard.addKey('BACKSPACE'), 100)) {
            this.username = this.username.slice(0, -1);
            this.updateUsernameDisplay();
        }

        // Handle letter keys
        const keys = this.input.keyboard.addKeys('A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,0,1,2,3,4,5,6,7,8,9');
        for (let key in keys) {
            if (this.input.keyboard.checkDown(keys[key], 100) && this.username.length < 12) {
                this.username += key;
                this.updateUsernameDisplay();
            }
        }
    }

    updateUsernameDisplay() {
        this.usernameText.setText(this.username);
        
        // Update cursor position
        if (this.username.length > 0) {
            this.cursor.setPosition(
                this.scale.width / 2 + (this.usernameText.width / 2) + 2,
                this.scale.height / 2 + 10
            );
        } else {
            // If no text, position cursor at start
            this.cursor.setPosition(
                this.scale.width / 2 - 10,
                this.scale.height / 2 + 10
            );
        }
        
        console.log('Username updated:', this.username); // Debug log
    }
} 