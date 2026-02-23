export interface User {
  id: number;
  username: string;
  password: string;
  nickname: string;
  avatar: string;
  community: string;
}

// 模拟数据库
export let users: User[] = [
  {
    id: 1,
    username: 'user1',
    password: 'password123',
    nickname: '我的账户',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar&image_size=square',
    community: '阳光花园'
  }
];

// 导出其他模拟数据
export interface WalkInvite {
  id: number;
  nickname: string;
  pet: string;
  time: string;
  location: string;
  type: string;
  price?: number;
  hours?: string;
  avatar?: string;
}

export let freeWalks: WalkInvite[] = [
  {
    id: 1,
    nickname: '小明',
    pet: '金毛',
    time: '今天 18:00',
    location: '小区花园',
    type: 'free',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20golden%20retriever%20dog%20avatar&image_size=square'
  },
  {
    id: 2,
    nickname: '小红',
    pet: '泰迪',
    time: '明天 09:00',
    location: '小区广场',
    type: 'free',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20teddy%20dog%20avatar&image_size=square'
  },
  {
    id: 3,
    nickname: '小李',
    pet: '柯基',
    time: '明天 16:00',
    location: '小区公园',
    type: 'free',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20corgi%20dog%20avatar&image_size=square'
  }
];

export let walkers: WalkInvite[] = [
  {
    id: 1,
    nickname: '王师傅',
    pet: '专业遛狗师',
    time: '周一至周日',
    location: '全小区',
    type: 'paid',
    price: 50,
    hours: '1小时',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20dog%20walker%20avatar&image_size=square'
  },
  {
    id: 2,
    nickname: '李师傅',
    pet: '专业遛狗师',
    time: '周一至周五',
    location: '全小区',
    type: 'paid',
    price: 40,
    hours: '1小时',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20dog%20walker%20avatar&image_size=square'
  }
];

// 养宠指南数据
export interface PetGuide {
  id: number;
  title: string;
  category: string;
  content: string;
  image?: string;
}

export let petGuides: PetGuide[] = [
  {
    id: 1,
    title: '狗狗日常护理',
    category: '喂养',
    content: '定期给狗狗洗澡、梳毛，保持皮肤清洁。每天检查狗狗的耳朵、眼睛和口腔，确保健康。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20grooming%20tips&image_size=landscape_4_3'
  },
  {
    id: 2,
    title: '猫咪饮食指南',
    category: '喂养',
    content: '猫咪需要高蛋白、低碳水的饮食，选择优质猫粮，定期换水。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20food%20guide&image_size=landscape_4_3'
  },
  {
    id: 3,
    title: '狗狗驱虫常识',
    category: '驱虫',
    content: '狗狗需要定期体内外驱虫，幼犬每2周一次，成年犬每3个月一次。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20deworming%20tips&image_size=landscape_4_3'
  },
  {
    id: 4,
    title: '猫咪疫苗接种',
    category: '疫苗',
    content: '猫咪需要接种猫三联疫苗，每年加强一次，预防常见传染病。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20vaccination&image_size=landscape_4_3'
  },
  {
    id: 5,
    title: '狗狗常见病护理',
    category: '常见病护理',
    content: '狗狗常见疾病包括感冒、腹泻等，注意观察症状，及时就医。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20health%20care&image_size=landscape_4_3'
  },
  {
    id: 6,
    title: '猫咪训练基础',
    category: '训练基础',
    content: '猫咪训练需要耐心，使用正向激励，训练内容包括使用猫砂盆、不抓家具等。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20training%20basics&image_size=landscape_4_3'
  }
];
