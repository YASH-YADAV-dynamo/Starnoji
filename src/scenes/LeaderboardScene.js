import { Scene } from "phaser";

export class LeaderboardScene extends Scene {
    constructor() {
        super("LeaderboardScene");
    }

    init() {
        this.cameras.main.fadeIn(1000, 0, 0, 0);
    }

    create() {
        // Add background image
        this.add.image(0, 0, "background")
            .setOrigin(0, 0)
            .setDisplaySize(this.scale.width, this.scale.height);
        
        // Background rectangles - smaller for mobile
        this.add.rectangle(
            0,
            this.scale.height / 2,
            this.scale.width,
            300,
            0xffffff
        ).setAlpha(.8).setOrigin(0, 0.5);

        // Title - positioned inside the white background
        const title = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 - 120,
            "knighthawks",
            "LEADERBOARD",
            24,
            1
        );
        title.setOrigin(0.5, 0.5);

        // Load and display leaderboard
        this.loadLeaderboard();

        // Back button
        this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height - 30,
            "pixelfont",
            "CLICK TO PLAY AGAIN",
            14
        ).setOrigin(0.5, 0.5);

        // Click to go back
        this.input.on("pointerdown", () => {
            this.scene.start("UsernameScene");
        });
    }

    async loadLeaderboard() {
        try {
            const response = await fetch('http://localhost:3000/api/leaderboard');
            const leaderboard = await response.json();
            
            if (leaderboard.length === 0) {
                const noScoresText = this.add.bitmapText(
                    this.scale.width / 2,
                    this.scale.height / 2,
                    "pixelfont",
                    "No scores yet!",
                    12
                );
                noScoresText.setOrigin(0.5, 0.5);
                noScoresText.setTint(0x000000); // Black text
                return;
            }
            
            let yPosition = this.scale.height / 2 - 80;
            leaderboard.forEach((score, index) => {
                const rank = index + 1;
                const username = score.player.username;
                const points = score.points;
                
                // Truncate long usernames for mobile
                const displayUsername = username.length > 6 ? username.substring(0, 6) + "..." : username;
                
                // Create rank with different color for top 3
                let rankColor = "#ffffff";
                if (rank === 1) rankColor = "#FFD700"; // Gold
                else if (rank === 2) rankColor = "#C0C0C0"; // Silver
                else if (rank === 3) rankColor = "#CD7F32"; // Bronze
                
                const text = this.add.bitmapText(
                    this.scale.width / 2,
                    yPosition,
                    "pixelfont",
                    `${rank}. ${displayUsername} - ${points}`,
                    12
                );
                text.setOrigin(0.5, 0.5);
                text.setTint(0x000000); // Black text for better visibility
                
                yPosition += 20;
            });
        } catch (error) {
            console.error('Error loading leaderboard:', error);
            
            // Show error message - positioned inside white background
            const errorText = this.add.bitmapText(
                this.scale.width / 2,
                this.scale.height / 2,
                "pixelfont",
                "Server not running",
                12
            );
            errorText.setOrigin(0.5, 0.5);
            errorText.setTint(0x000000); // Black text
        }
    }
} 