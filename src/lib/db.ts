import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

let db: Database | null = null;

// 初始化数据库
async function initDatabase() {
  if (!db) {
    db = await open({
      filename: './pet-neighbor.db',
      driver: sqlite3.Database
    });

    // 设置编码为UTF-8
    await db.exec('PRAGMA encoding = "UTF-8";');

    // 创建用户表
    await db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nickname TEXT NOT NULL,
        avatar TEXT,
        community TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 创建宠物表
    await db.exec(`
      CREATE TABLE IF NOT EXISTS pets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        breed TEXT NOT NULL,
        age INTEGER,
        avatar TEXT,
        FOREIGN KEY (user_id) REFERENCES users (id)
      );
    `);

    // 创建遛狗邀约表
    await db.exec(`
      CREATE TABLE IF NOT EXISTS walk_invites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        nickname TEXT NOT NULL,
        pet TEXT NOT NULL,
        time TEXT NOT NULL,
        location TEXT NOT NULL,
        type TEXT NOT NULL, -- free 或 paid
        price INTEGER,
        hours TEXT,
        status TEXT DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id)
      );
    `);

    // 创建订单表
    await db.exec(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        walker_id INTEGER NOT NULL,
        walker_name TEXT NOT NULL,
        time TEXT NOT NULL,
        price INTEGER NOT NULL,
        status TEXT DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id),
        FOREIGN KEY (walker_id) REFERENCES users (id)
      );
    `);

    // 创建指南表
    await db.exec(`
      CREATE TABLE IF NOT EXISTS guides (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        category TEXT NOT NULL,
        image TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 创建收藏表
    await db.exec(`
      CREATE TABLE IF NOT EXISTS favorites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        guide_id INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id),
        FOREIGN KEY (guide_id) REFERENCES guides (id),
        UNIQUE (user_id, guide_id)
      );
    `);

    // 插入一些示例数据
    await db.exec(`
      INSERT OR IGNORE INTO users (nickname, avatar, community) VALUES
      ('小明', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar&image_size=square', '阳光花园'),
      ('小红', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20female%20pet%20owner%20avatar&image_size=square', '阳光花园'),
      ('张师傅', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20male%20dog%20walker%20avatar&image_size=square', '阳光花园'),
      ('李阿姨', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20female%20dog%20walker%20avatar&image_size=square', '阳光花园');
    `);

    await db.exec(`
      INSERT OR IGNORE INTO pets (user_id, name, breed, age, avatar) VALUES
      (1, '大黄', '金毛', 2, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20golden%20retriever%20dog%20avatar&image_size=square'),
      (2, '小泰迪', '泰迪', 1, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20teddy%20dog%20avatar&image_size=square');
    `);

    await db.exec(`
      INSERT OR IGNORE INTO walk_invites (user_id, nickname, pet, time, location, type, price, hours, status) VALUES
      (1, '小明', '金毛', '今天 18:00', '小区花园', 'free', null, null, 'active'),
      (2, '小红', '泰迪', '明天 09:00', '小区广场', 'free', null, null, 'active'),
      (3, '张师傅', '遛狗服务', '9:00-18:00', '阳光花园', 'paid', 30, '9:00-18:00', 'active'),
      (4, '李阿姨', '遛狗服务', '8:00-17:00', '阳光花园', 'paid', 25, '8:00-17:00', 'active');
    `);

    await db.exec(`
      INSERT OR IGNORE INTO guides (title, content, category, image) VALUES
      ('狗狗日常饮食指南', '狗狗的日常饮食应包括适量的蛋白质、碳水化合物、脂肪、维生素和矿物质。幼犬需要更多的营养，而成犬则需要控制热量摄入。建议选择优质的狗粮，并根据狗狗的年龄、体重和活动量调整喂食量。', '喂养', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20food%20nutrition%20guide&image_size=landscape_4_3'),
      ('猫咪饮食注意事项', '猫咪是 obligate carnivores（ obligate carnivores），需要大量的动物蛋白质。它们对牛磺酸有特殊需求，缺乏会导致严重健康问题。建议选择专为猫咪设计的猫粮，并确保提供新鲜的水。', '喂养', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20food%20nutrition%20guide&image_size=landscape_4_3'),
      ('狗狗驱虫时间表', '幼犬应在2周龄开始驱虫，每2周一次，直到12周龄。之后每3个月驱虫一次。成年狗狗每3-6个月驱虫一次，具体取决于生活环境和活动范围。', '驱虫', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20deworming%20schedule&image_size=landscape_4_3'),
      ('猫咪驱虫方法', '猫咪应在6周龄开始驱虫，每2周一次，直到16周龄。之后每3个月驱虫一次。建议使用兽医推荐的驱虫药物，并按照说明正确使用。', '驱虫', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20deworming%20method&image_size=landscape_4_3'),
      ('狗狗疫苗接种指南', '狗狗的核心疫苗包括狂犬病疫苗、犬瘟热疫苗、犬细小病毒疫苗和犬腺病毒疫苗。幼犬应在6-8周龄开始接种，每3-4周一次，直到16周龄。之后每年加强免疫一次。', '疫苗', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20vaccination%20guide&image_size=landscape_4_3'),
      ('猫咪疫苗接种计划', '猫咪的核心疫苗包括狂犬病疫苗、猫瘟热疫苗、猫杯状病毒疫苗和猫鼻气管炎疫苗。幼猫应在8周龄开始接种，每4周一次，直到16周龄。之后每年加强免疫一次。', '疫苗', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20vaccination%20schedule&image_size=landscape_4_3'),
      ('狗狗腹泻处理方法', '狗狗腹泻可能由多种原因引起，如饮食不当、感染、压力等。轻度腹泻可通过禁食12-24小时，然后喂食易消化的食物（如煮熟的鸡肉和米饭）来缓解。如果腹泻严重或持续超过24小时，应立即就医。', '常见病护理', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20diarrhea%20treatment&image_size=landscape_4_3'),
      ('猫咪感冒护理', '猫咪感冒的症状包括打喷嚏、流鼻涕、咳嗽等。应保持猫咪温暖，提供充足的水分，并确保其有足够的休息。如果症状严重或持续超过3天，应咨询兽医。', '常见病护理', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20cold%20care&image_size=landscape_4_3'),
      ('狗狗基本指令训练', '狗狗的基本指令包括坐下、趴下、停留、过来等。训练时应使用正面强化法，如奖励零食和表扬。保持训练 sessions 短而频繁，每次不超过10-15分钟。', '训练基础', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20basic%20training&image_size=landscape_4_3'),
      ('猫咪如厕训练', '猫咪的如厕训练相对简单，只需提供猫砂盆并引导其使用即可。猫砂盆应放在安静、易接近的地方，并定期清理。如果猫咪拒绝使用猫砂盆，可能是因为压力、健康问题或猫砂盆不干净。', '训练基础', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20litter%20training&image_size=landscape_4_3');
    `);
  }
  return db;
}

// 导出数据库连接
export async function getDatabase() {
  return await initDatabase();
}

// 关闭数据库连接
export async function closeDatabase() {
  if (db) {
    await db.close();
    db = null;
  }
}