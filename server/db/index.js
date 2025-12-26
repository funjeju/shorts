// Simple in-memory database for demo purposes
// Replace with actual PostgreSQL connection in production

class InMemoryDB {
  constructor() {
    this.contests = [
      {
        id: '1',
        title: '2024 겨울 숏폼 챌린지',
        description: '겨울을 주제로 한 창의적인 숏폼 영상을 제출해주세요! 가장 많은 투표를 받은 영상이 우승합니다.',
        start_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        status: '진행중',
        banner_image_url: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=1200&h=400&fit=crop',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '2',
        title: '2024 가을 댄스 콘테스트',
        description: '가을 감성 가득한 댄스 영상을 공유해주세요!',
        start_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        status: '종료',
        banner_image_url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1200&h=400&fit=crop',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];

    this.users = [];
    this.videoEntries = [];
    this.votes = [];
  }

  // Contest queries
  async getContests(filters = {}) {
    let results = [...this.contests];

    if (filters.status) {
      results = results.filter(c => c.status === filters.status);
    }

    return results;
  }

  async getContestById(id) {
    return this.contests.find(c => c.id === id);
  }

  // Video entry queries
  async getEntriesByContest(contestId) {
    return this.videoEntries
      .filter(e => e.contest_id === contestId && !e.deleted_at)
      .sort((a, b) => b.total_votes - a.total_votes);
  }

  async createEntry(entry) {
    const newEntry = {
      id: String(this.videoEntries.length + 1),
      ...entry,
      total_votes: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      deleted_at: null
    };
    this.videoEntries.push(newEntry);
    return newEntry;
  }

  async getEntryById(id) {
    return this.videoEntries.find(e => e.id === id);
  }

  // Vote queries
  async createVote(vote) {
    const newVote = {
      id: String(this.votes.length + 1),
      ...vote,
      voted_at: new Date().toISOString()
    };
    this.votes.push(newVote);

    // Update vote count
    const entry = this.videoEntries.find(e => e.id === vote.video_entry_id);
    if (entry) {
      entry.total_votes++;
    }

    return newVote;
  }

  async checkVote(videoEntryId, userId, voterIp) {
    return this.votes.find(v =>
      v.video_entry_id === videoEntryId &&
      (userId ? v.user_id === userId : v.voter_ip === voterIp && !v.user_id)
    );
  }

  async getVotesByContest(contestId, userId, voterIp) {
    const contestEntries = this.videoEntries.filter(e => e.contest_id === contestId);
    const entryIds = contestEntries.map(e => e.id);

    return this.votes.filter(v =>
      entryIds.includes(v.video_entry_id) &&
      (userId ? v.user_id === userId : v.voter_ip === voterIp && !v.user_id)
    );
  }

  // User queries
  async createUser(user) {
    const newUser = {
      id: String(this.users.length + 1),
      ...user,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    this.users.push(newUser);
    return newUser;
  }

  async getUserByEmail(email) {
    return this.users.find(u => u.email === email);
  }

  async getUserById(id) {
    return this.users.find(u => u.id === id);
  }
}

// Export singleton instance
const db = new InMemoryDB();

export const query = async (text, params) => {
  console.log('Query:', text.substring(0, 100));
  // This is a mock - real implementation would use the query text
  return { rows: [] };
};

export default db;
