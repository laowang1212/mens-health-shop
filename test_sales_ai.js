// 简单的销售AI测试脚本
const fs = require('fs');
const path = require('path');

// 模拟测试环境
const testSalesAILogic = () => {
  console.log('=== 销售AI逻辑测试 ===\n');
  
  // 1. 测试需求提取逻辑
  console.log('1. 需求提取测试:');
  const testMessages = [
    '我今年48岁，最近总感觉疲劳',
    '有关节疼痛的问题',
    '睡眠质量不好，容易醒',
    '记忆力下降，总是忘记事情',
    '有前列腺问题，尿频'
  ];
  
  testMessages.forEach((msg, idx) => {
    const needs = extractNeeds(msg);
    console.log(`   测试${idx + 1}: "${msg}" -> 提取到的需求: ${needs.join(', ') || '无'}`);
  });
  
  console.log('\n2. 产品匹配测试:');
  
  // 模拟产品数据
  const mockProducts = [
    { id: 1, name: '活力源精力胶囊', category: '精力提升', price: 299, originalPrice: 399, stock: 100 },
    { id: 3, name: '关节康软骨素', category: '关节健康', price: 329, originalPrice: 429, stock: 120 },
    { id: 4, name: '安睡梦深睡片', category: '睡眠改善', price: 199, originalPrice: 279, stock: 95 },
    { id: 6, name: '脑力通记忆胶囊', category: '记忆力提升', price: 319, originalPrice: 419, stock: 88 },
    { id: 7, name: '前列腺舒宁胶囊', category: '前列腺健康', price: 289, originalPrice: 389, stock: 105 }
  ];
  
  // 测试不同客户需求的产品推荐
  const testCases = [
    { age: 48, needs: ['精力不足'] },
    { age: 55, needs: ['关节不适'] },
    { age: 60, needs: ['睡眠问题'] },
    { age: 52, needs: ['记忆力下降', '精力不足'] }
  ];
  
  testCases.forEach((testCase, idx) => {
    const recommended = findRelevantProducts(mockProducts, testCase.age, testCase.needs);
    console.log(`   测试${idx + 1}: 年龄${testCase.age}岁, 需求: ${testCase.needs.join(', ')}`);
    console.log(`     推荐产品: ${recommended.map(p => p.name).join(', ')}`);
  });
  
  console.log('\n=== 测试完成 ===');
};

// 从销售AI知识库中提取的需求提取函数
function extractNeeds(message) {
  const needs = [];
  const lowerMessage = message.toLowerCase();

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

// 从销售AI知识库中提取的产品推荐函数
function findRelevantProducts(products, customerAge, customerNeeds) {
  const relevantProducts = [];
  
  for (const product of products) {
    let score = 0;
    
    // 年龄匹配
    if (customerAge >= 40 && customerAge <= 65) {
      score += 10;
    }
    
    // 需求匹配
    for (const need of customerNeeds) {
      if (isNeedRelatedToCategory(need, product.category)) {
        score += 20;
      }
    }
    
    // 促销产品加分
    if (product.price < product.originalPrice) {
      score += 5;
    }
    
    if (score > 15) {
      relevantProducts.push({...product, score});
    }
  }
  
  // 按分数排序
  return relevantProducts.sort((a, b) => b.score - a.score);
}

// 需求与类别匹配函数
function isNeedRelatedToCategory(need, category) {
  const mapping = {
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

// 运行测试
testSalesAILogic();