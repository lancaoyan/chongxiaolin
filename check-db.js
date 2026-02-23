const { getDatabase } = require('./src/lib/db');

async function checkDatabase() {
  try {
    const db = await getDatabase();
    
    // 检查用户表
    const users = await db.all('SELECT * FROM users');
    console.log('Users:', users.length);
    console.log('User data:', users);
    
    // 检查遛狗邀约表
    const walks = await db.all('SELECT * FROM walk_invites');
    console.log('Walk invites:', walks.length);
    console.log('Walk data:', walks);
    
    // 检查指南表
    const guides = await db.all('SELECT * FROM guides');
    console.log('Guides:', guides.length);
    console.log('Guide data:', guides);
    
    await db.close();
  } catch (error) {
    console.error('Error checking database:', error);
  }
}

checkDatabase();