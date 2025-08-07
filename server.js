import express from 'express';
import { PrismaClient } from '@prisma/client';
import cors from 'cors';

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Save score endpoint
app.post('/api/save-score', async (req, res) => {
    try {
        const { username, points } = req.body;
        
        // Find or create player
        let player = await prisma.player.findUnique({
            where: { username }
        });
        
        if (!player) {
            player = await prisma.player.create({
                data: { username }
            });
        }
        
        // Save score
        await prisma.score.create({
            data: {
                points,
                playerId: player.id
            }
        });
        
        res.json({ success: true });
    } catch (error) {
        console.error('Error saving score:', error);
        res.status(500).json({ error: 'Failed to save score' });
    }
});

// Get leaderboard endpoint
app.get('/api/leaderboard', async (req, res) => {
    try {
        const leaderboard = await prisma.score.findMany({
            include: {
                player: {
                    select: {
                        username: true
                    }
                }
            },
            orderBy: {
                points: 'desc'
            },
            take: 10
        });
        
        res.json(leaderboard);
    } catch (error) {
        console.error('Error fetching leaderboard:', error);
        res.status(500).json({ error: 'Failed to fetch leaderboard' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 