# 숏폼 콘테스트 플랫폼 🎬

다양한 SNS 플랫폼(틱톡, 숏츠, 릴스)의 숏폼 영상을 한곳에 모아, 사용자 투표를 통해 콘테스트를 진행하고 소통하는 플랫폼입니다.

## 주요 기능 ✨

### Phase 1 (MVP) - 현재 구현됨
- ✅ 사용자 인증 (회원가입/로그인)
- ✅ 콘테스트 목록 조회
- ✅ 영상 제출 (SNS URL 입력)
- ✅ 영상 목록 조회 (동적 그리드 레이아웃)
- ✅ 투표 기능 (IP 기반 + 로그인 기반)
- ✅ 하단 내비게이션
- ✅ 과거 콘테스트 결과 조회

## 기술 스택 🛠️

### Frontend
- React 19 + TypeScript
- Vite
- React Router v6
- Axios
- CSS3 (Premium Dark Theme)

### Backend
- Node.js + Express
- PostgreSQL
- JWT Authentication
- bcryptjs

### 지원 플랫폼
- 🎵 TikTok
- ▶️ YouTube Shorts
- 📷 Instagram Reels

## 시작하기 🚀

### 필수 요구사항
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### 설치 및 실행

#### 1. 저장소 클론
```bash
cd shortcontest
```

#### 2. 환경 변수 설정

**백엔드 (.env)**
```bash
cp .env.example .env
```

`.env` 파일을 열고 데이터베이스 정보를 입력하세요:
```
DATABASE_URL=postgresql://username:password@localhost:5432/shortcontest
JWT_SECRET=your-super-secret-jwt-key
PORT=3001
CLIENT_URL=http://localhost:5173
```

**프론트엔드 (client/.env)**
```bash
cd client
cp .env.example .env
```

#### 3. 의존성 설치

**백엔드**
```bash
npm install
```

**프론트엔드**
```bash
cd client
npm install
```

#### 4. 데이터베이스 설정

PostgreSQL 데이터베이스를 생성하세요:
```sql
CREATE DATABASE shortcontest;
```

마이그레이션 실행:
```bash
npm run db:migrate
```

#### 5. 서버 실행

**백엔드 (터미널 1)**
```bash
npm run dev
```
서버가 http://localhost:3001 에서 실행됩니다.

**프론트엔드 (터미널 2)**
```bash
cd client
npm run dev
```
앱이 http://localhost:5173 에서 실행됩니다.

## API 엔드포인트 📡

### 인증
- `POST /api/v1/auth/register` - 회원가입
- `POST /api/v1/auth/login` - 로그인
- `GET /api/v1/auth/me` - 현재 사용자 정보

### 콘테스트
- `GET /api/v1/contests` - 콘테스트 목록
- `GET /api/v1/contests/:id` - 콘테스트 상세
- `GET /api/v1/contests/:id/entries` - 콘테스트 영상 목록
- `POST /api/v1/contests/:id/entries` - 영상 제출
- `GET /api/v1/contests/:id/results` - 콘테스트 결과

### 투표
- `POST /api/v1/entries/:id/vote` - 영상 투표
- `GET /api/v1/entries/:id/vote-status` - 투표 상태 확인
- `GET /api/v1/entries/contest/:id/my-votes` - 내 투표 목록

## 프로젝트 구조 📁

```
shortcontest/
├── server/                 # 백엔드
│   ├── db/                # 데이터베이스
│   │   ├── index.js       # DB 연결
│   │   ├── schema.sql     # 스키마
│   │   └── migrate.js     # 마이그레이션
│   ├── routes/            # API 라우트
│   │   ├── auth.js
│   │   ├── contests.js
│   │   └── entries.js
│   ├── middleware/        # 미들웨어
│   │   └── auth.js
│   ├── utils/             # 유틸리티
│   │   ├── jwt.js
│   │   └── videoEmbed.js
│   └── index.js           # 서버 진입점
├── client/                # 프론트엔드
│   ├── src/
│   │   ├── api/          # API 클라이언트
│   │   ├── components/   # 컴포넌트
│   │   ├── context/      # Context API
│   │   ├── pages/        # 페이지
│   │   ├── App.tsx       # 앱 진입점
│   │   └── index.css     # 글로벌 스타일
│   └── package.json
└── package.json
```

## 다음 단계 (Phase 2+) 🔮

- [ ] 모바일 동적 그리드 레이아웃 고도화
- [ ] 영상 삭제 처리 자동화
- [ ] 투표 조작 방지 시스템
- [ ] 알림 시스템 (투표 리마인더)
- [ ] SNS 공유 기능
- [ ] 실시간 투표 현황 (WebSocket)
- [ ] 투표 참여 보상 (뱃지/포인트)
- [ ] 관리자 대시보드

## 라이선스 📄

ISC

## 기여하기 🤝

이슈와 풀 리퀘스트를 환영합니다!
