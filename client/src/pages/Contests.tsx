import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contestsAPI } from '../api/client';
import './Contests.css';

interface Contest {
    id: string;
    title: string;
    description: string;
    banner_image_url?: string;
    status: string;
    start_date: string;
    end_date: string;
    created_at: string;
}

const Contests: React.FC = () => {
    const [contests, setContests] = useState<Contest[]>([]);
    const [filter, setFilter] = useState<'all' | '진행중' | '종료'>('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadContests();
    }, [filter]);

    const loadContests = async () => {
        try {
            setLoading(true);
            const response = await contestsAPI.getAll({
                status: filter === 'all' ? undefined : filter,
                limit: 50,
            });
            setContests(response.data.contests);
        } catch (error) {
            console.error('Failed to load contests:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status: string) => {
        return status === '진행중' ? 'badge-success' : 'badge-warning';
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <div className="contests-page">
            <div className="container">
                <div className="page-header">
                    <h1>🏆 콘테스트</h1>
                    <p>다양한 숏폼 콘테스트에 참여해보세요!</p>
                </div>

                <div className="filter-tabs">
                    <button
                        className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        전체
                    </button>
                    <button
                        className={`filter-tab ${filter === '진행중' ? 'active' : ''}`}
                        onClick={() => setFilter('진행중')}
                    >
                        진행중
                    </button>
                    <button
                        className={`filter-tab ${filter === '종료' ? 'active' : ''}`}
                        onClick={() => setFilter('종료')}
                    >
                        종료
                    </button>
                </div>

                {loading ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>콘테스트를 불러오는 중...</p>
                    </div>
                ) : contests.length === 0 ? (
                    <div className="empty-state">
                        <h2>📭</h2>
                        <h3>콘테스트가 없습니다</h3>
                        <p>새로운 콘테스트가 곧 시작됩니다!</p>
                    </div>
                ) : (
                    <div className="contests-grid">
                        {contests.map((contest) => (
                            <Link
                                key={contest.id}
                                to={`/contest/${contest.id}`}
                                className="contest-card card fade-in"
                            >
                                {contest.banner_image_url && (
                                    <div className="contest-card-image">
                                        <img src={contest.banner_image_url} alt={contest.title} />
                                        <div className="contest-card-overlay"></div>
                                    </div>
                                )}

                                <div className="contest-card-content">
                                    <div className="contest-card-header">
                                        <h3>{contest.title}</h3>
                                        <span className={`badge ${getStatusBadge(contest.status)}`}>
                                            {contest.status}
                                        </span>
                                    </div>

                                    <p className="contest-card-description">{contest.description}</p>

                                    <div className="contest-card-footer">
                                        <div className="contest-dates">
                                            <span className="date-label">시작:</span>
                                            <span>{formatDate(contest.start_date)}</span>
                                        </div>
                                        <div className="contest-dates">
                                            <span className="date-label">종료:</span>
                                            <span>{formatDate(contest.end_date)}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Contests;
