# 숏폼 콘테스트 플랫폼 - 빠른 시작 가이드 🚀

## 1. 데이터베이스 설정

### PostgreSQL 설치 및 데이터베이스 생성
```bash
# PostgreSQL이 설치되어 있지 않다면 설치하세요
# Windows: https://www.postgresql.org/download/windows/

# PostgreSQL에 접속
psql -U postgres

# 데이터베이스 생성
CREATE DATABASE shortcontest;

# 사용자 생성 (선택사항)
CREATE USER shortcontest_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE shortcontest TO shortcontest_user;
```

### 환경 변수 설정
`.env` 파일을 열고 데이터베이스 연결 정보를 수정하세요:
```env
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/shortcontest
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=3001
CLIENT_URL=http://localhost:5173
```

## 2. 데이터베이스 마이그레이션

```bash
npm run db:migrate
```

## 3. 데모 데이터 추가 (선택사항)

```bash
npm run db:seed
```

## 4. 서버 실행

### 백엔드 서버 시작
```bash
# 터미널 1
npm run dev
```

서버가 http://localhost:3001 에서 실행됩니다.

### 프론트엔드 앱 시작
```bash
# 터미널 2
cd client
npm run dev
```

앱이 http://localhost:5173 에서 실행됩니다.

## 5. 브라우저에서 확인

브라우저를 열고 http://localhost:5173 으로 이동하세요!

## 주요 기능 테스트

### 1. 회원가입/로그인
- 우측 하단 "프로필" 탭 클릭
- 회원가입 또는 로그인

### 2. 콘테스트 보기
- "콘테스트" 탭에서 진행 중인 콘테스트 확인

### 3. 영상 제출
- 홈 화면에서 "영상 제출하기" 버튼 클릭
- SNS 영상 URL 입력 (TikTok, YouTube Shorts, Instagram Reels)

### 4. 투표하기
- 영상 카드의 하트 버튼 클릭
- 비로그인: IP당 영상별 1표
- 로그인: 계정당 영상별 1표

### 5. 결과 보기
- "결과" 탭에서 종료된 콘테스트의 우승자 확인

## 문제 해결

### 데이터베이스 연결 오류
- PostgreSQL이 실행 중인지 확인
- `.env` 파일의 DATABASE_URL이 올바른지 확인

### 포트 충돌
- 3001 또는 5173 포트가 이미 사용 중이면 `.env`에서 포트 변경

### 의존성 오류
```bash
# 백엔드
rm -rf node_modules package-lock.json
npm install

# 프론트엔드
cd client
rm -rf node_modules package-lock.json
npm install
```

## 다음 단계

- [ ] Instagram API 액세스 토큰 설정 (server/utils/videoEmbed.js)
- [ ] 프로덕션 배포 (AWS, Vercel 등)
- [ ] 관리자 기능 추가
- [ ] 실시간 투표 현황 (WebSocket)

## 지원

문제가 발생하면 이슈를 생성해주세요!
