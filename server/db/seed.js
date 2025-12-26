import pool from './index.js';

async function seedData() {
    try {
        console.log('🌱 Seeding database with demo data...');

        // Create demo contests
        const contestResult = await pool.query(`
      INSERT INTO contests (title, description, start_date, end_date, status, banner_image_url)
      VALUES 
        (
          '2024 겨울 숏폼 챌린지',
          '겨울을 주제로 한 창의적인 숏폼 영상을 제출해주세요! 가장 많은 투표를 받은 영상이 우승합니다.',
          NOW() - INTERVAL '7 days',
          NOW() + INTERVAL '7 days',
          '진행중',
          'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=1200&h=400&fit=crop'
        ),
        (
          '2024 가을 댄스 콘테스트',
          '가을 감성 가득한 댄스 영상을 공유해주세요!',
          NOW() - INTERVAL '30 days',
          NOW() - INTERVAL '7 days',
          '종료',
          'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1200&h=400&fit=crop'
        )
      RETURNING id
    `);

        console.log('✅ Created demo contests');

        // Create demo user
        const userResult = await pool.query(`
      INSERT INTO users (email, password_hash, nickname)
      VALUES ('demo@example.com', '$2a$10$YourHashedPasswordHere', '데모유저')
      RETURNING id
    `);

        console.log('✅ Created demo user');

        console.log('🎉 Database seeding completed!');
        console.log('\n📝 Demo credentials:');
        console.log('   Email: demo@example.com');
        console.log('   Password: (set your own in the database)');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
}

seedData();
