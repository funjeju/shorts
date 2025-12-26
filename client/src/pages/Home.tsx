import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contestsAPI } from '../api/client';
import VideoCard from '../components/VideoCard';
import './Home.css';

interface Contest {
    id: string;
    title: string;
    description: string;
    banner_image_url?: string;
    status: string;
    start_date: string;
    end_date: string;
}

interface VideoEntry {
    id: string;
    title: string;
    embed_html: string;
    total_votes: number;
    sns_platform: string;
    user_nickname?: string;
    user_profile_image?: string;
}

const Home: React.FC = () => {
    const [activeContest, setActiveContest] = useState<Contest | null>(null);
    const [videos, setVideos] = useState<VideoEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    useEffect(() => {
        loadActiveContest();
    }, []);

    useEffect(() => {
        if (activeContest) {
            loadVideos();
        }
    }, [activeContest, page]);

    const loadActiveContest = async () => {
        try {
            const response = await contestsAPI.getAll({ status: '진행중', limit: 1 });
            if (response.data.contests.length > 0) {
                setActiveContest(response.data.contests[0]);
            }
        } catch (error) {
            console.error('Failed to load contest:', error);
        }
    };

    const loadVideos = async () => {
        if (!activeContest) return;

        try {
            setLoading(true);
            const response = await contestsAPI.getEntries(activeContest.id, {
                sort_by: 'total_votes',
                page,
                limit: 20,
            });

            if (page === 1) {
                setVideos(response.data.entries);
            } else {
                setVideos((prev) => [...prev, ...response.data.entries]);
            }

            setHasMore(response.data.entries.length === 20);
        } catch (error) {
            console.error('Failed to load videos:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadMore = () => {
        if (!loading && hasMore) {
            setPage((prev) => prev + 1);
        }
    };

    if (!activeContest && !loading) {
        return (
            <div className="home-page">
                <div className="container">
                    <div className="empty-state">
                        <h2>🎬</h2>
                        <h3>진행 중인 콘테스트가 없습니다</h3>
                        <p>새로운 콘테스트를 기다려주세요!</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="home-page">
            {activeContest && (
                <div className="contest-header">
                    {activeContest.banner_image_url && (
                        <div className="contest-banner">
                            <img src={activeContest.banner_image_url} alt={activeContest.title} />
                        </div>
                    )}
                    <div className="container">
                        <div className="contest-info">
                            <h1 className="contest-title">{activeContest.title}</h1>
                            <p className="contest-description">{activeContest.description}</p>
                            <div className="contest-meta">
                                <span className="badge badge-primary">{activeContest.status}</span>
                                <span className="contest-date">
                                    {new Date(activeContest.end_date).toLocaleDateString('ko-KR')} 마감
                                </span>
                            </div>
                            <Link to={`/submit/${activeContest.id}`} className="btn btn-primary btn-lg">
                                ✨ 영상 제출하기
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            <div className="container">
                <div className="videos-section">
                    <div className="section-header">
                        <h2>🔥 인기 영상</h2>
                        <p>{videos.length}개의 영상이 참가 중</p>
                    </div>

                    {loading && videos.length === 0 ? (
                        <div className="loading-state">
                            <div className="spinner"></div>
                            <p>영상을 불러오는 중...</p>
                        </div>
                    ) : (
                        <>
                            <div className="masonry-grid">
                                {videos.map((video) => (
                                    <VideoCard
                                        key={video.id}
                                        id={video.id}
                                        title={video.title}
                                        embedHtml={video.embed_html}
                                        totalVotes={video.total_votes}
                                        snsPlatform={video.sns_platform}
                                        userNickname={video.user_nickname}
                                        userProfileImage={video.user_profile_image}
                                        onVoteSuccess={loadVideos}
                                    />
                                ))}
                            </div>

                            {hasMore && (
                                <div className="load-more">
                                    <button
                                        className="btn btn-secondary btn-lg"
                                        onClick={loadMore}
                                        disabled={loading}
                                    >
                                        {loading ? '로딩 중...' : '더 보기'}
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
