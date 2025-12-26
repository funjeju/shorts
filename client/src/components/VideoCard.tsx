import React, { useState } from 'react';
import { entriesAPI } from '../api/client';
import './VideoCard.css';

interface VideoCardProps {
    id: string;
    title: string;
    embedHtml: string;
    totalVotes: number;
    snsPlatform: string;
    userNickname?: string;
    userProfileImage?: string;
    onVoteSuccess?: () => void;
}

const VideoCard: React.FC<VideoCardProps> = ({
    id,
    title,
    embedHtml,
    totalVotes,
    snsPlatform,
    userNickname,
    userProfileImage,
    onVoteSuccess,
}) => {
    const [votes, setVotes] = useState(totalVotes);
    const [hasVoted, setHasVoted] = useState(false);
    const [voting, setVoting] = useState(false);

    const handleVote = async () => {
        if (hasVoted || voting) return;

        setVoting(true);
        try {
            const response = await entriesAPI.vote(id);
            setVotes(response.data.totalVotes);
            setHasVoted(true);
            onVoteSuccess?.();
        } catch (error: any) {
            if (error.response?.data?.voted) {
                setHasVoted(true);
            } else {
                alert(error.response?.data?.error || '투표 실패');
            }
        } finally {
            setVoting(false);
        }
    };

    const getPlatformBadge = () => {
        const badges: Record<string, { emoji: string; color: string }> = {
            Tiktok: { emoji: '🎵', color: '#00f2ea' },
            Youtube: { emoji: '▶️', color: '#ff0000' },
            Instagram: { emoji: '📷', color: '#e4405f' },
        };
        return badges[snsPlatform] || { emoji: '🎬', color: '#667eea' };
    };

    const badge = getPlatformBadge();

    return (
        <div className="video-card fade-in">
            <div className="video-card-header">
                <div className="user-info">
                    {userProfileImage ? (
                        <img src={userProfileImage} alt={userNickname} className="user-avatar" />
                    ) : (
                        <div className="user-avatar-placeholder">👤</div>
                    )}
                    <span className="user-nickname">{userNickname || '익명'}</span>
                </div>
                <span className="platform-badge" style={{ color: badge.color }}>
                    {badge.emoji} {snsPlatform}
                </span>
            </div>

            <div className="video-embed-container">
                <div dangerouslySetInnerHTML={{ __html: embedHtml }} />
            </div>

            <div className="video-card-content">
                <h3 className="video-title">{title}</h3>

                <div className="video-card-actions">
                    <button
                        className={`vote-button ${hasVoted ? 'voted' : ''}`}
                        onClick={handleVote}
                        disabled={hasVoted || voting}
                    >
                        <span className="vote-icon">{hasVoted ? '❤️' : '🤍'}</span>
                        <span className="vote-count">{votes.toLocaleString()}</span>
                    </button>

                    <button className="share-button">
                        <span>🔗</span>
                        <span>공유</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VideoCard;
