import express from 'express';
import db from '../db/index.js';
import { authMiddleware, getClientIp } from '../middleware/auth.js';

const router = express.Router();

// Vote for an entry
router.post('/:entryId/vote', authMiddleware, async (req, res) => {
    try {
        const { entryId } = req.params;
        const userId = req.user?.id || null;
        const voterIp = getClientIp(req);

        // Check if entry exists
        const entry = await db.getEntryById(entryId);
        if (!entry || entry.deleted_at) {
            return res.status(404).json({ error: 'Video entry not found' });
        }

        // Check if user/IP has already voted for this entry
        const existingVote = await db.checkVote(entryId, userId, voterIp);
        if (existingVote) {
            return res.status(400).json({
                error: 'You have already voted for this video',
                voted: true
            });
        }

        // Create vote
        await db.createVote({
            video_entry_id: entryId,
            user_id: userId,
            voter_ip: voterIp
        });

        // Get updated entry
        const updatedEntry = await db.getEntryById(entryId);

        res.json({
            entryId,
            totalVotes: updatedEntry.total_votes,
            voted: true
        });
    } catch (error) {
        console.error('Vote error:', error);
        res.status(500).json({ error: 'Failed to vote' });
    }
});

// Check if user has voted for an entry
router.get('/:entryId/vote-status', authMiddleware, async (req, res) => {
    try {
        const { entryId } = req.params;
        const userId = req.user?.id || null;
        const voterIp = getClientIp(req);

        const existingVote = await db.checkVote(entryId, userId, voterIp);

        res.json({
            entryId,
            hasVoted: !!existingVote
        });
    } catch (error) {
        console.error('Vote status error:', error);
        res.status(500).json({ error: 'Failed to check vote status' });
    }
});

// Get user's votes for a contest
router.get('/contest/:contestId/my-votes', authMiddleware, async (req, res) => {
    try {
        const { contestId } = req.params;
        const userId = req.user?.id || null;
        const voterIp = getClientIp(req);

        const votes = await db.getVotesByContest(contestId, userId, voterIp);

        res.json({
            votes,
            totalVotes: votes.length
        });
    } catch (error) {
        console.error('Get my votes error:', error);
        res.status(500).json({ error: 'Failed to fetch votes' });
    }
});

export default router;
