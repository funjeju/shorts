import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contestsAPI } from '../api/client';
import './Results.css';

interface Contest {
    id: string;
    title: string;
    status: string;
    end_date: string;
}

interface ContestResult {
    contest: Contest;
    winnerEntry: any;
    topEntries: any[];
    totalVotesInContest: number;
}

const Results: React.FC = () => {
    const [results, setResults] = useState<ContestResult[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadResults();
    }, []);

    const loadResults = async () => {
        try {
            setLoading(true);

            // Get all ended contests
            const contestsResponse = await contestsAPI.getAll({ status: '종료', limit: 10 });
            const endedContests = contestsResponse.data.contests;

            // Get results for each contest
            const resultsPromises = endedContests.map((contest: Contest) =>
                contestsAPI.getResults(contest.id)
            );

            const resultsData = await Promise.all(resultsPromises);
            setResults(resultsData.map((r) => r.data));
        } catch (error) {
            console.error('Failed to load results:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="results-page">
                <div className="container">
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>결과를 불러오는 중...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (results.length === 0) {
        return (
            <div className="results-page">
                <div className="container">
                    <div className="empty-state">
                        <h2>🏆</h2>
                        <h3>종료된 콘테스트가 없습니다</h3>
                        <p>첫 번째 콘테스트의 결과를 기다려주세요!</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="results-page">
            <div className="container">
                <div className="page-header">
                    <h1>📊 콘테스트 결과</h1>
                    <p>종료된 콘테스트의 최종 결과를 확인하세요</p>
                </div>

                <div className="results-list">
                    {results.map((result) => (
                        <div key={result.contest.id} className="result-card card fade-in">
                            <div className="result-header">
                                <h2>{result.contest.title}</h2>
                                <div className="result-meta">
                                    <span className="badge badge-warning">종료</span>
                                    <span className="result-date">
                                        {new Date(result.contest.end_date).toLocaleDateString('ko-KR')}
                                    </span>
                                </div>
                            </div>

                            <div className="result-stats">
                                <div className="result-stat">
                                    <span className="stat-label">총 투표수</span>
                                    <span className="stat-value">{result.totalVotesInContest.toLocaleString()}</span>
                                </div>
                                <div className="result-stat">
                                    <span className="stat-label">참가 영상</span>
                                    <span className="stat-value">{result.topEntries.length}</span>
                                </div>
                            </div>

                            {result.winnerEntry && (
                                <div className="winner-section">
                                    <h3>🏆 우승작</h3>
                                    <div className="winner-card">
                                        <div className="winner-info">
                                            <h4>{result.winnerEntry.title}</h4>
                                            <p className="winner-author">
                                                by {result.winnerEntry.user_nickname || '익명'}
                                            </p>
                                            <div className="winner-votes">
                                                ❤️ {result.winnerEntry.total_votes.toLocaleString()} 표
                                            </div>
                                        </div>
                                        <span className="platform-badge">
                                            {result.winnerEntry.sns_platform}
                                        </span>
                                    </div>
                                </div>
                            )}

                            {result.topEntries.length > 1 && (
                                <div className="top-entries">
                                    <h3>🎖️ 상위 영상</h3>
                                    <div className="top-entries-list">
                                        {result.topEntries.slice(1, 6).map((entry, index) => (
                                            <div key={entry.id} className="top-entry-item">
                                                <span className="entry-rank">#{index + 2}</span>
                                                <div className="entry-info">
                                                    <span className="entry-title">{entry.title}</span>
                                                    <span className="entry-author">
                                                        {entry.user_nickname || '익명'}
                                                    </span>
                                                </div>
                                                <span className="entry-votes">
                                                    ❤️ {entry.total_votes.toLocaleString()}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <Link
                                to={`/contest/${result.contest.id}`}
                                className="btn btn-outline w-full"
                            >
                                전체 결과 보기
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Results;
