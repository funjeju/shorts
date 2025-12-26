import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { contestsAPI } from '../api/client';
import { useAuth } from '../context/AuthContext';
import './SubmitVideo.css';

const SubmitVideo: React.FC = () => {
    const { contestId } = useParams<{ contestId: string }>();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    const [videoUrl, setVideoUrl] = useState('');
    const [description, setDescription] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!videoUrl.trim()) {
            setError('영상 URL을 입력해주세요');
            return;
        }

        if (!contestId) {
            setError('콘테스트 ID가 없습니다');
            return;
        }

        setSubmitting(true);
        setError('');

        try {
            await contestsAPI.submitEntry(contestId, {
                sns_video_url: videoUrl,
                description,
            });

            alert('✅ 영상이 성공적으로 제출되었습니다!');
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.error || '영상 제출에 실패했습니다');
        } finally {
            setSubmitting(false);
        }
    };

    const platformExamples = [
        {
            platform: 'TikTok',
            emoji: '🎵',
            example: 'https://www.tiktok.com/@username/video/1234567890',
        },
        {
            platform: 'YouTube Shorts',
            emoji: '▶️',
            example: 'https://www.youtube.com/shorts/abc123',
        },
        {
            platform: 'Instagram Reels',
            emoji: '📷',
            example: 'https://www.instagram.com/reel/abc123',
        },
    ];

    return (
        <div className="submit-page">
            <div className="container">
                <div className="submit-container">
                    <div className="submit-header">
                        <h1>✨ 영상 제출하기</h1>
                        <p>SNS에 업로드된 숏폼 영상의 URL을 입력해주세요</p>
                    </div>

                    <form onSubmit={handleSubmit} className="submit-form">
                        <div className="form-group">
                            <label htmlFor="videoUrl">영상 URL *</label>
                            <input
                                id="videoUrl"
                                type="url"
                                className="input"
                                placeholder="https://www.tiktok.com/@username/video/..."
                                value={videoUrl}
                                onChange={(e) => setVideoUrl(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">설명 (선택)</label>
                            <textarea
                                id="description"
                                className="input textarea"
                                placeholder="영상에 대한 간단한 설명을 입력해주세요"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={4}
                            />
                        </div>

                        {error && (
                            <div className="error-message">
                                ⚠️ {error}
                            </div>
                        )}

                        {!isAuthenticated && (
                            <div className="info-message">
                                ℹ️ 비로그인 상태로 제출하시면 IP 주소로 투표가 제한됩니다.
                                로그인하시면 더 많은 기능을 이용하실 수 있습니다.
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg w-full"
                            disabled={submitting}
                        >
                            {submitting ? '제출 중...' : '🚀 제출하기'}
                        </button>
                    </form>

                    <div className="platform-examples">
                        <h3>지원 플랫폼</h3>
                        <div className="examples-grid">
                            {platformExamples.map((item) => (
                                <div key={item.platform} className="example-card card">
                                    <div className="example-icon">{item.emoji}</div>
                                    <h4>{item.platform}</h4>
                                    <code className="example-url">{item.example}</code>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SubmitVideo;
