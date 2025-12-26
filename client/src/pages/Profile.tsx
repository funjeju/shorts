import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile: React.FC = () => {
    const { user, isAuthenticated, login, register, logout } = useAuth();
    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        nickname: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (isLogin) {
                await login(formData.email, formData.password);
            } else {
                if (!formData.nickname) {
                    setError('닉네임을 입력해주세요');
                    setLoading(false);
                    return;
                }
                await register(formData.email, formData.password, formData.nickname);
            }
            navigate('/');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (isAuthenticated && user) {
        return (
            <div className="profile-page">
                <div className="container">
                    <div className="profile-container">
                        <div className="profile-header">
                            <div className="profile-avatar">
                                {user.profileImageUrl ? (
                                    <img src={user.profileImageUrl} alt={user.nickname} />
                                ) : (
                                    <div className="avatar-placeholder">👤</div>
                                )}
                            </div>
                            <h1>{user.nickname}</h1>
                            <p className="profile-email">{user.email}</p>
                        </div>

                        <div className="profile-stats">
                            <div className="stat-card card">
                                <div className="stat-icon">🎬</div>
                                <div className="stat-value">0</div>
                                <div className="stat-label">제출한 영상</div>
                            </div>
                            <div className="stat-card card">
                                <div className="stat-icon">❤️</div>
                                <div className="stat-value">0</div>
                                <div className="stat-label">받은 투표</div>
                            </div>
                            <div className="stat-card card">
                                <div className="stat-icon">🏆</div>
                                <div className="stat-value">0</div>
                                <div className="stat-label">참여 콘테스트</div>
                            </div>
                        </div>

                        <div className="profile-actions">
                            <button className="btn btn-secondary btn-lg w-full" onClick={handleLogout}>
                                로그아웃
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="container">
                <div className="auth-container">
                    <div className="auth-header">
                        <h1>{isLogin ? '로그인' : '회원가입'}</h1>
                        <p>
                            {isLogin
                                ? '계정에 로그인하여 더 많은 기능을 이용하세요'
                                : '새 계정을 만들어 콘테스트에 참여하세요'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {!isLogin && (
                            <div className="form-group">
                                <label htmlFor="nickname">닉네임 *</label>
                                <input
                                    id="nickname"
                                    type="text"
                                    className="input"
                                    placeholder="닉네임을 입력하세요"
                                    value={formData.nickname}
                                    onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                                    required={!isLogin}
                                />
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="email">이메일 *</label>
                            <input
                                id="email"
                                type="email"
                                className="input"
                                placeholder="email@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">비밀번호 *</label>
                            <input
                                id="password"
                                type="password"
                                className="input"
                                placeholder="비밀번호를 입력하세요"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>

                        {error && (
                            <div className="error-message">
                                ⚠️ {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg w-full"
                            disabled={loading}
                        >
                            {loading ? '처리 중...' : isLogin ? '로그인' : '회원가입'}
                        </button>
                    </form>

                    <div className="auth-switch">
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError('');
                            }}
                        >
                            {isLogin ? '계정이 없으신가요? 회원가입' : '이미 계정이 있으신가요? 로그인'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
