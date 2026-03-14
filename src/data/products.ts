export interface Product {
  id: number;
  name: string;
  shortDesc: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  ingredients: string[];
  benefits: string[];
  dosage: string;
  stock: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "活力源精力胶囊",
    shortDesc: "提升精力，恢复体力，增强工作专注力",
    description: "专为中年男性研发的精力提升产品，采用天然草本精华配方，帮助您在工作中保持充沛精力，提升专注力和执行力。适合长期伏案工作、精力下降的男性朋友使用。",
    price: 299,
    originalPrice: 399,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    category: "精力提升",
    ingredients: [
      "玛卡提取物 - 200mg",
      "人参提取物 - 150mg",
      "枸杞子提取物 - 100mg",
      "淫羊藿提取物 - 80mg",
      "维生素B群 - 50mg"
    ],
    benefits: [
      "快速恢复体力，消除疲劳",
      "提升工作专注力和记忆力",
      "增强身体代谢功能",
      "改善睡眠质量",
      "提升性功能和活力"
    ],
    dosage: "每日2次，每次2粒，饭后温水送服。建议连续服用3个月为最佳。",
    stock: 100
  },
  {
    id: 2,
    name: "免疫盾增强胶囊",
    shortDesc: "增强免疫力，预防疾病，守护健康防线",
    description: "科学配方，采用多种免疫增强成分，全面激活身体免疫系统，帮助抵抗病毒和细菌侵袭，减少生病频率，让您的健康更有保障。",
    price: 359,
    originalPrice: 459,
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&h=400&fit=crop",
    category: "免疫力",
    ingredients: [
      "维生素C - 500mg",
      "维生素D3 - 1000IU",
      "锌元素 - 15mg",
      "硒元素 - 55mcg",
      "益生菌复合物 - 10亿CFU",
      "灵芝多糖 - 100mg"
    ],
    benefits: [
      "显著增强免疫细胞活性",
      "提高抗病毒能力",
      "预防季节性感冒",
      "加速身体恢复",
      "减少生病次数"
    ],
    dosage: "每日1次，每次2粒，早晨空腹服用效果更佳。",
    stock: 85
  },
  {
    id: 3,
    name: "关节康软骨素",
    shortDesc: "保护关节，缓解疼痛，灵活自如",
    description: "专为40岁以上男性关节健康研发，采用高品质软骨素和氨糖配方，有效缓解关节疼痛，修复受损软骨，让您的关节重获灵活，运动无负担。",
    price: 329,
    originalPrice: 429,
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop",
    category: "关节健康",
    ingredients: [
      "硫酸软骨素 - 400mg",
      "氨糖盐酸盐 - 500mg",
      "MSM - 300mg",
      "姜黄素 - 100mg",
      "维生素K2 - 45mcg"
    ],
    benefits: [
      "修复受损软骨组织",
      "缓解关节疼痛和僵硬",
      "增加关节灵活性",
      "保护关节免受磨损",
      "预防关节炎发展"
    ],
    dosage: "每日3次，每次1粒，建议坚持服用3-6个月。",
    stock: 120
  },
  {
    id: 4,
    name: "安睡梦深睡片",
    shortDesc: "改善睡眠，告别失眠，精神焕发",
    description: "天然助眠配方，帮助快速入睡，延长深度睡眠时间，提高睡眠质量。早上醒来精神饱满，不再有睡眠不足的困扰。",
    price: 199,
    originalPrice: 279,
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=400&fit=crop",
    category: "睡眠改善",
    ingredients: [
      "褪黑素 - 5mg",
      "缬草提取物 - 200mg",
      "西番莲提取物 - 150mg",
      "镁元素 - 200mg",
      "维生素B6 - 10mg"
    ],
    benefits: [
      "快速进入睡眠状态",
      "延长深度睡眠时间",
      "减少夜间醒来次数",
      "改善睡眠质量",
      "第二天精力充沛"
    ],
    dosage: "睡前30分钟服用1粒，不建议长期连续使用。",
    stock: 95
  },
  {
    id: 5,
    name: "心动力辅酶Q10",
    shortDesc: "保护心脏，提升活力，预防心血管疾病",
    description: "高浓度辅酶Q10，被誉为心脏的加油站，有效保护心肌细胞，提升心脏功能，预防心血管疾病，让您的心脏更加强健。",
    price: 269,
    originalPrice: 369,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=400&fit=crop",
    category: "心血管健康",
    ingredients: [
      "辅酶Q10 - 100mg",
      "维生素E - 30IU",
      "维生素C - 200mg",
      "Omega-3鱼油 - 300mg"
    ],
    benefits: [
      "增强心脏泵血功能",
      "改善心肌能量代谢",
      "预防心绞痛和心律不齐",
      "降低心血管疾病风险",
      "提升整体活力"
    ],
    dosage: "每日2次，每次1粒，饭后服用效果更佳。",
    stock: 110
  },
  {
    id: 6,
    name: "脑力通记忆胶囊",
    shortDesc: "提升记忆，增强脑力，思维清晰",
    description: "专为中年男性研发的脑力提升产品，采用多种脑营养精华，改善记忆力，提升专注力，预防脑力衰退，让您思维敏捷，工作高效。",
    price: 319,
    originalPrice: 419,
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=400&fit=crop",
    category: "记忆力提升",
    ingredients: [
      "银杏叶提取物 - 120mg",
      "磷脂酰丝氨酸 - 100mg",
      "DHA - 200mg",
      "B族维生素 - 100mg",
      "人参皂苷 - 50mg"
    ],
    benefits: [
      "增强短期和长期记忆力",
      "提升专注力和学习效率",
      "改善思维清晰度",
      "预防记忆力衰退",
      "提高工作效率"
    ],
    dosage: "每日2次，每次1粒，建议早晨和中午服用。",
    stock: 88
  },
  {
    id: 7,
    name: "前列腺舒宁胶囊",
    shortDesc: "保护前列腺，改善尿频，生活无忧",
    description: "专为中年男性前列腺健康研发，采用锯叶棕等天然植物精华，有效改善尿频、尿急等症状，保护前列腺健康，让生活更加轻松自在。",
    price: 289,
    originalPrice: 389,
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=400&h=400&fit=crop",
    category: "前列腺健康",
    ingredients: [
      "锯叶棕提取物 - 320mg",
      "南瓜籽油 - 300mg",
      "番茄红素 - 10mg",
      "锌元素 - 15mg",
      "维生素E - 30IU"
    ],
    benefits: [
      "改善尿频、尿急症状",
      "减少夜间起夜次数",
      "保护前列腺健康",
      "预防前列腺增生",
      "提升生活质量"
    ],
    dosage: "每日2次，每次1粒，建议持续服用3个月。",
    stock: 105
  },
  {
    id: 8,
    name: "全能营养黄金套餐",
    shortDesc: "全面营养，综合保健，一站式解决方案",
    description: "我们的明星产品套餐，包含精力、免疫、关节、睡眠、心血管、脑力、前列腺七大类核心产品，全方位呵护男性健康，让您拥有健康活力的人生。",
    price: 1999,
    originalPrice: 2599,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop",
    category: "综合套餐",
    ingredients: ["包含以上7类核心产品的综合组合"],
    benefits: [
      "全方位健康保护",
      "性价比超高",
      "一次购买解决所有需求",
      "省心省力",
      "专业搭配更有效"
    ],
    dosage: "各产品按照说明分开服用。",
    stock: 50
  }
];

export const categories = [
  "全部产品",
  "精力提升",
  "免疫力",
  "关节健康",
  "睡眠改善",
  "心血管健康",
  "记忆力提升",
  "前列腺健康",
  "综合套餐"
];
