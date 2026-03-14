// 销售AI知识库 - 产品知识、销售策略、话术库
import { Product, products } from './products';

export interface SalesConversation {
  customerName: string;
  customerAge: number;
  customerNeeds: string[];
  conversationHistory: Message[];
  currentStep: SalesStep;
  recommendedProducts: Product[];
}

export interface Message {
  role: 'customer' | 'assistant';
  content: string;
  timestamp: Date;
}

export type SalesStep = 
  | 'greeting' 
  | 'need_analysis' 
  | 'product_recommendation' 
  | 'objection_handling' 
  | 'closing' 
  | 'follow_up';

// 销售策略和话术库
export const salesStrategies = {
  greeting: [
    "您好！欢迎来到男性健康生活馆，我是您的专属健康顾问小健。很高兴为您服务！请问您今天想了解哪方面的健康产品呢？",
    "您好！我是您的健康顾问，已经为超过10万名男性客户提供过专业建议。请问您最近有什么健康方面的困扰吗？",
    "欢迎光临！我们专注于40-65岁男性的健康解决方案。我是您的专业顾问，很乐意为您提供个性化的产品推荐。"
  ],

  needAnalysisQuestions: [
    "请问您的年龄是多少？不同年龄段有不同的健康重点。",
    "您最近有没有感觉精力不足、容易疲劳的情况？",
    "有没有关节不适或运动后疼痛的情况？",
    "睡眠质量怎么样？晚上容易醒来吗？",
    "有没有记忆力下降、注意力不集中的情况？",
    "有没有尿频、尿急等前列腺方面的困扰？",
    "有没有心脏不适或胸闷的情况？"
  ],

  productFeatures: {
    byCategory: {
      '精力提升': {
        keywords: ['疲劳', '精力不足', '工作累', '没精神', '体力差'],
        sellingPoints: [
          "天然草本配方，无副作用",
          "快速见效，服用一周可见明显改善",
          "适合长期伏案工作的职场人士",
          "提升工作效率和生活质量"
        ]
      },
      '免疫力': {
        keywords: ['容易感冒', '抵抗力差', '生病多', '体质弱'],
        sellingPoints: [
          "科学配方，全面增强免疫系统",
          "预防季节性感冒和病毒感染",
          "特别适合中老年人群",
          "长期服用效果更佳"
        ]
      },
      '关节健康': {
        keywords: ['关节痛', '膝盖疼', '腰酸', '运动不适', '僵硬'],
        sellingPoints: [
          "修复软骨，从根本上解决问题",
          "缓解疼痛，提高生活质量",
          "适合运动爱好者和中老年人",
          "无依赖性，安全有效"
        ]
      },
      '睡眠改善': {
        keywords: ['失眠', '睡不着', '睡眠浅', '多梦', '早醒'],
        sellingPoints: [
          "天然植物配方，无依赖性",
          "帮助快速入睡，提高睡眠质量",
          "第二天精神饱满，不头晕",
          "调节生物钟，建立健康睡眠习惯"
        ]
      },
      '心血管健康': {
        keywords: ['心慌', '胸闷', '血压高', '胆固醇高', '心脏不适'],
        sellingPoints: [
          "保护心肌细胞，预防心血管疾病",
          "改善心脏功能，提升活力",
          "适合有家族病史的人群",
          "长期服用效果显著"
        ]
      },
      '记忆力提升': {
        keywords: ['记性差', '健忘', '注意力不集中', '思维迟钝'],
        sellingPoints: [
          "增强脑细胞活力，改善记忆力",
          "提升专注力和工作效率",
          "预防记忆力衰退",
          "适合用脑频繁的职场人士"
        ]
      },
      '前列腺健康': {
        keywords: ['尿频', '尿急', '夜尿多', '排尿困难'],
        sellingPoints: [
          "改善前列腺症状，提高生活质量",
          "预防前列腺增生",
          "天然植物提取，安全温和",
          "显著改善尿频问题"
        ]
      }
    }
  },

  objectionResponses: {
    price: [
      "我理解价格是考虑因素，但健康投资是最重要的。我们的产品都是高品质原料，而且现在有优惠价，比原价节省了¥100。",
      "考虑到效果和品质，我们的价格其实很有竞争力。而且健康是无价的，避免一次大病可能节省几万甚至几十万的医疗费。",
      "如果您觉得单瓶价格高，可以考虑我们的黄金套餐，性价比更高，覆盖全方位健康需求。",
      "我们提供30天无理由退换货保障，您可以先试用，有效果再继续购买。"
    ],
    effect: [
      "我们的产品都是基于科学研究和临床验证的，大多数客户在服用1-2周后就能感受到明显改善。",
      "我们有10万+客户的好评，很多客户反馈效果显著。如果效果不明显，我们提供退换货保障。",
      "每个人的体质不同，见效时间会有所差异，但我们的配方经过精心设计，适合大多数人群。",
      "建议您坚持服用至少一个月，给身体充分的调整时间，效果会更持久。"
    ],
    safety: [
      "我们的产品都是天然植物提取，无激素、无化学添加，通过了国家相关检测认证。",
      "所有原料都来自正规供应商，生产过程严格遵循GMP标准。",
      "我们建议按照说明书服用，不会有任何副作用。如果您有特殊疾病，可以咨询医生。",
      "15年来我们一直保持零严重不良反应的记录，安全可靠。"
    ],
    need: [
      "预防胜于治疗，很多健康问题在出现症状前就应该开始干预。",
      "40岁以后身体机能开始下降，适当的保健可以帮助您延缓衰老，保持活力。",
      "健康投资是最值得的，现在花小钱保养，将来省大钱看病。",
      "很多客户一开始也觉得自己不需要，但尝试后都感受到了明显改善。"
    ]
  },

  closingStrategies: [
    "根据您的情况，我推荐您选择这款产品。现在下单，今天就可以发货，最快明天就能收到。",
    "如果您现在下单，我可以为您申请一个额外的95折优惠，这是给今天咨询客户的特别福利。",
    "这款产品库存不多了，建议您尽快下单，以免错过优惠价。",
    "为了您的健康着想，我建议您先订购一个月的量试试效果。如果满意，可以后续继续订购。",
    "您现在下单，我们还会赠送价值¥99的健康咨询手册，帮助您更好地了解如何保持健康。"
  ],

  followUpMessages: [
    "感谢您的信任！我会跟踪您的订单，确保及时发货。使用过程中有任何问题，随时联系我。",
    "产品收到后，建议您按照说明书服用。一周后我会联系您了解使用感受。",
    "为了达到最佳效果，建议您坚持服用至少一个月。我会定期跟进您的使用情况。",
    "如果您对产品满意，欢迎推荐给朋友，我们有老客户推荐奖励计划。"
  ]
};

// AI销售助手逻辑
export class SalesAI {
  private conversation: SalesConversation;
  private products: Product[];

  constructor() {
    this.conversation = {
      customerName: '',
      customerAge: 0,
      customerNeeds: [],
      conversationHistory: [],
      currentStep: 'greeting',
      recommendedProducts: []
    };
    this.products = products;
  }

  // 开始对话
  startConversation(): string {
    const greeting = salesStrategies.greeting[Math.floor(Math.random() * salesStrategies.greeting.length)];
    this.addMessage('assistant', greeting);
    return greeting;
  }

  // 处理客户消息
  processCustomerMessage(message: string): string {
    this.addMessage('customer', message);
    
    switch (this.conversation.currentStep) {
      case 'greeting':
        return this.handleGreetingResponse(message);
      case 'need_analysis':
        return this.handleNeedAnalysis(message);
      case 'product_recommendation':
        return this.handleProductRecommendation(message);
      case 'objection_handling':
        return this.handleObjection(message);
      case 'closing':
        return this.handleClosing(message);
      default:
        return this.handleGeneralResponse(message);
    }
  }

  private addMessage(role: 'customer' | 'assistant', content: string) {
    this.conversation.conversationHistory.push({
      role,
      content,
      timestamp: new Date()
    });
  }

  private handleGreetingResponse(message: string): string {
    // 提取客户姓名（如果有）
    const nameMatch = message.match(/(?:我(?:的名字)?是|叫)([\u4e00-\u9fa5]{2,4})/);
    if (nameMatch) {
      this.conversation.customerName = nameMatch[1];
    }

    // 提取年龄
    const ageMatch = message.match(/(\d{2,3})岁/);
    if (ageMatch) {
      this.conversation.customerAge = parseInt(ageMatch[1]);
    }

    // 分析初步需求
    const needs = this.extractNeeds(message);
    this.conversation.customerNeeds.push(...needs);

    if (needs.length > 0 || this.conversation.customerAge > 0) {
      this.conversation.currentStep = 'need_analysis';
      return this.askNeedAnalysisQuestion();
    } else {
      // 如果没有明确信息，继续询问
      const question = salesStrategies.needAnalysisQuestions[0];
      this.conversation.currentStep = 'need_analysis';
      return question;
    }
  }

  private extractNeeds(message: string): string[] {
    const needs: string[] = [];
    const lowerMessage = message.toLowerCase();

    // 检查各个健康需求
    if (lowerMessage.includes('疲劳') || lowerMessage.includes('精力不足') || lowerMessage.includes('累')) {
      needs.push('精力不足');
    }
    if (lowerMessage.includes('感冒') || lowerMessage.includes('抵抗力') || lowerMessage.includes('免疫力')) {
      needs.push('免疫力差');
    }
    if (lowerMessage.includes('关节') || lowerMessage.includes('膝盖') || lowerMessage.includes('腰酸')) {
      needs.push('关节不适');
    }
    if (lowerMessage.includes('失眠') || lowerMessage.includes('睡不着') || lowerMessage.includes('睡眠')) {
      needs.push('睡眠问题');
    }
    if (lowerMessage.includes('心脏') || lowerMessage.includes('胸闷') || lowerMessage.includes('心慌')) {
      needs.push('心脏不适');
    }
    if (lowerMessage.includes('记性') || lowerMessage.includes('健忘') || lowerMessage.includes('记忆力')) {
      needs.push('记忆力下降');
    }
    if (lowerMessage.includes('尿频') || lowerMessage.includes('前列腺')) {
      needs.push('前列腺问题');
    }

    return needs;
  }

  private askNeedAnalysisQuestion(): string {
    // 根据已收集的信息选择问题
    const askedQuestions = this.conversation.conversationHistory
      .filter(msg => msg.role === 'assistant')
      .map(msg => msg.content);

    for (const question of salesStrategies.needAnalysisQuestions) {
      if (!askedQuestions.includes(question)) {
        return question;
      }
    }

    // 所有问题都问完了，进入产品推荐
    this.conversation.currentStep = 'product_recommendation';
    return this.recommendProducts();
  }

  private handleNeedAnalysis(message: string): string {
    const needs = this.extractNeeds(message);
    this.conversation.customerNeeds.push(...needs);

    // 继续询问或推荐产品
    if (this.conversation.customerNeeds.length >= 2) {
      this.conversation.currentStep = 'product_recommendation';
      return this.recommendProducts();
    } else {
      return this.askNeedAnalysisQuestion();
    }
  }

  private recommendProducts(): string {
    // 根据客户需求推荐产品
    const recommendedProducts = this.findRelevantProducts();
    this.conversation.recommendedProducts = recommendedProducts;

    if (recommendedProducts.length === 0) {
      return "根据您的情况，我建议您咨询专业医生进行详细检查。不过，我们也有一些通用保健产品可能对您有帮助。";
    }

    const product = recommendedProducts[0]; // 推荐最相关的一个
    const response = `
根据您的描述，我为您推荐我们的明星产品：**${product.name}**

**产品特点：**
${product.description}

**主要功效：**
${product.benefits.map(benefit => `• ${benefit}`).join('\n')}

**原价：¥${product.originalPrice}，现特价：¥${product.price}**

这款产品非常适合您的情况。您觉得怎么样？有任何疑问都可以问我。
    `.trim();

    return response;
  }

  private findRelevantProducts(): Product[] {
    const relevantProducts: Product[] = [];
    
    for (const product of this.products) {
      let score = 0;
      
      // 年龄匹配
      if (this.conversation.customerAge >= 40 && this.conversation.customerAge <= 65) {
        score += 10;
      }
      
      // 需求匹配
      for (const need of this.conversation.customerNeeds) {
        if (this.isNeedRelatedToCategory(need, product.category)) {
          score += 20;
        }
      }
      
      // 促销产品加分
      if (product.price < product.originalPrice) {
        score += 5;
      }
      
      if (score > 15) {
        relevantProducts.push(product);
      }
    }
    
    // 按分数排序
    return relevantProducts.sort((a, b) => {
      const scoreA = this.calculateProductScore(a);
      const scoreB = this.calculateProductScore(b);
      return scoreB - scoreA;
    });
  }

  private isNeedRelatedToCategory(need: string, category: string): boolean {
    const mapping: Record<string, string[]> = {
      '精力不足': ['精力提升'],
      '免疫力差': ['免疫力'],
      '关节不适': ['关节健康'],
      '睡眠问题': ['睡眠改善'],
      '心脏不适': ['心血管健康'],
      '记忆力下降': ['记忆力提升'],
      '前列腺问题': ['前列腺健康']
    };
    
    return mapping[need]?.includes(category) || false;
  }

  private calculateProductScore(product: Product): number {
    let score = 0;
    
    // 需求匹配
    for (const need of this.conversation.customerNeeds) {
      if (this.isNeedRelatedToCategory(need, product.category)) {
        score += 20;
      }
    }
    
    // 促销加分
    if (product.price < product.originalPrice) {
      score += 10;
    }
    
    // 库存充足加分
    if (product.stock > 50) {
      score += 5;
    }
    
    return score;
  }

  private handleProductRecommendation(message: string): string {
    const lowerMessage = message.toLowerCase();
    
    // 检查是否有异议
    if (lowerMessage.includes('贵') || lowerMessage.includes('价格') || lowerMessage.includes('多少钱')) {
      this.conversation.currentStep = 'objection_handling';
      return this.handlePriceObjection();
    }
    
    if (lowerMessage.includes('效果') || lowerMessage.includes('有用吗') || lowerMessage.includes('管用')) {
      this.conversation.currentStep = 'objection_handling';
      return this.handleEffectObjection();
    }
    
    if (lowerMessage.includes('安全') || lowerMessage.includes('副作用') || lowerMessage.includes('有害')) {
      this.conversation.currentStep = 'objection_handling';
      return this.handleSafetyObjection();
    }
    
    if (lowerMessage.includes('不需要') || lowerMessage.includes('不用') || lowerMessage.includes('算了')) {
      this.conversation.currentStep = 'objection_handling';
      return this.handleNeedObjection();
    }
    
    // 如果客户表示兴趣，进入成交阶段
    if (lowerMessage.includes('好') || lowerMessage.includes('可以') || lowerMessage.includes('买') || 
        lowerMessage.includes('怎么买') || lowerMessage.includes('下单')) {
      this.conversation.currentStep = 'closing';
      return this.handleClosingInterest();
    }
    
    // 其他情况，继续推荐或回答问题
    return this.handleGeneralResponse(message);
  }

  private handlePriceObjection(): string {
    const responses = salesStrategies.objectionResponses.price;
    return responses[Math.floor(Math.random() * responses.length)];
  }

  private handleEffectObjection(): string {
    const responses = salesStrategies.objectionResponses.effect;
    return responses[Math.floor(Math.random() * responses.length)];
  }

  private handleSafetyObjection(): string {
    const responses = salesStrategies.objectionResponses.safety;
    return responses[Math.floor(Math.random() * responses.length)];
  }

  private handleNeedObjection(): string {
    const responses = salesStrategies.objectionResponses.need;
    return responses[Math.floor(Math.random() * responses.length)];
  }

  private handleClosingInterest(): string {
    const strategies = salesStrategies.closingStrategies;
    return strategies[Math.floor(Math.random() * strategies.length)];
  }

  private handleClosing(message: string): string {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('好') || lowerMessage.includes('行') || lowerMessage.includes('可以') || 
        lowerMessage.includes('下单') || lowerMessage.includes('买')) {
      const followUp = salesStrategies.followUpMessages[0];
      this.conversation.currentStep = 'follow_up';
      return `太好了！感谢您的信任。${followUp}`;
    }
    
    // 如果还有异议，回到异议处理
    return this.handleObjection(message);
  }

  private handleObjection(message: string): string {
    // 根据异议类型处理
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('贵') || lowerMessage.includes('价格')) {
      return this.handlePriceObjection();
    }
    
    if (lowerMessage.includes('效果') || lowerMessage.includes('有用')) {
      return this.handleEffectObjection();
    }
    
    // 默认回应
    return "我理解您的顾虑。我们的产品都是经过严格测试的，而且我们有完善的售后保障。您还有什么其他问题吗？";
  }

  private handleGeneralResponse(message: string): string {
    // 通用回应
    if (this.conversation.recommendedProducts.length > 0) {
      const product = this.conversation.recommendedProducts[0];
      return `关于您的问题，我建议您可以考虑${product.name}。这款产品对您提到的情况很有帮助。您想了解更多详情吗？`;
    }
    
    return "感谢您的反馈。为了更好地为您推荐合适的产品，可以多告诉我一些您的具体情况吗？比如年龄、主要健康困扰等。";
  }

  // 获取对话历史
  getConversationHistory(): Message[] {
    return this.conversation.conversationHistory;
  }

  // 获取当前步骤
  getCurrentStep(): SalesStep {
    return this.conversation.currentStep;
  }

  // 获取推荐产品
  getRecommendedProducts(): Product[] {
    return this.conversation.recommendedProducts;
  }
}

// 创建销售AI助手实例
export const createSalesAI = () => new SalesAI();