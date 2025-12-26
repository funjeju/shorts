import express from 'express';
import db from '../db/index.js';
import { authMiddleware } from '../middleware/auth.js';
import { parseVideoUrl, generateEmbedHtml } from '../utils/videoEmbed.js';

const router = express.Router();

// Get all contests
router.get('/', async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;

        const contests = await db.getContests({ status });
        const total = contests.length;

        // Pagination
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + parseInt(limit);
        const paginatedContests = contests.slice(startIndex, endIndex);

        res.json({
            contests: paginatedContests,
            total,
            page: parseInt(page),
            limit: parseInt(limit)
        });
    } catch (error) {
        console.error('Get contests error:', error);
        res.status(500).json({ error: 'Failed to fetch contests' });
    }
});

// Get single contest
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const contest = await db.getContestById(id);

        if (!contest) {
            return res.status(404).json({ error: 'Contest not found' });
        }

        res.json(contest);
    } catch (error) {
        console.error('Get contest error:', error);
        res.status(500).json({ error: 'Failed to fetch contest' });
    }
});

// Get video entries for a contest
router.get('/:contestId/entries', async (req, res) => {
    try {
        const { contestId } = req.params;
        const { sort_by = 'total_votes', page = 1, limit = 20 } = req.query;

        let entries = await db.getEntriesByContest(contestId);

        // Sort
        if (sort_by === 'created_at') {
            entries.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        }

        const total = entries.length;

        // Pagination
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + parseInt(limit);
        const paginatedEntries = entries.slice(startIndex, endIndex);

        res.json({
            entries: paginatedEntries,
            total,
            page: parseInt(page),
            limit: parseInt(limit)
        });
    } catch (error) {
        console.error('Get entries error:', error);
        res.status(500).json({ error: 'Failed to fetch entries' });
    }
});

// Submit video entry to contest
router.post('/:contestId/entries', authMiddleware, async (req, res) => {
    try {
        const { contestId } = req.params;
        const { sns_video_url, description = '' } = req.body;

        if (!sns_video_url) {
            return res.status(400).json({ error: 'Video URL is required' });
        }

        // Check if contest exists and is active
        const contest = await db.getContestById(contestId);
        if (!contest) {
            return res.status(404).json({ error: 'Contest not found' });
        }

        if (contest.status !== '진행중') {
            return res.status(400).json({ error: 'Contest is not active' });
        }

        // Parse video URL
        const videoInfo = parseVideoUrl(sns_video_url);
        if (!videoInfo) {
            return res.status(400).json({ error: 'Invalid or unsupported video URL' });
        }

        // Check if URL already submitted
        const entries = await db.getEntriesByContest(contestId);
        const existingEntry = entries.find(e => e.sns_video_url === sns_video_url);
        if (existingEntry) {
            return res.status(400).json({ error: 'This video has already been submitted' });
        }

        // Generate embed HTML
        const embedData = await generateEmbedHtml(
            videoInfo.platform,
            videoInfo.videoId,
            videoInfo.url
        );

        // Create entry
        const newEntry = await db.createEntry({
            user_id: req.user?.id || null,
            contest_id: contestId,
            sns_platform: videoInfo.platform,
            sns_video_url,
            embed_html: embedData.embedHtml,
            title: embedData.title,
            description
        });

        res.status(201).json(newEntry);
    } catch (error) {
        console.error('Submit entry error:', error);
        res.status(500).json({ error: 'Failed to submit entry' });
    }
});

// Get contest results
router.get('/:contestId/results', async (req, res) => {
    try {
        const { contestId } = req.params;

        // Get contest info
        const contest = await db.getContestById(contestId);
        if (!contest) {
            return res.status(404).json({ error: 'Contest not found' });
        }

        // Get top entries
        const entries = await db.getEntriesByContest(contestId);
        const topEntries = entries.slice(0, 10);

        // Get total votes
        const totalVotes = entries.reduce((sum, entry) => sum + entry.total_votes, 0);

        res.json({
            contest,
            topEntries,
            winnerEntry: topEntries[0] || null,
            totalVotesInContest: totalVotes
        });
    } catch (error) {
        console.error('Get results error:', error);
        res.status(500).json({ error: 'Failed to fetch results' });
    }
});

export default router;
