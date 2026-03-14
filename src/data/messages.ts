export interface Message {
  id: number;
  name: string;
  phone: string;
  message: string;
  status: 'pending' | 'replied';
  reply?: string;
  createdAt: Date;
}

// 本地存储消息
export const saveMessage = (message: Omit<Message, 'id' | 'status' | 'createdAt'>) => {
  const messages = getMessages();
  const newMessage: Message = {
    ...message,
    id: Date.now(),
    status: 'pending',
    createdAt: new Date(),
  };
  messages.push(newMessage);
  localStorage.setItem('messages', JSON.stringify(messages));
  return newMessage;
};

export const getMessages = (): Message[] => {
  const stored = localStorage.getItem('messages');
  if (!stored) {
    // 初始化一些示例数据
    const demoMessages: Message[] = [
      {
        id: 1,
        name: '张先生',
        phone: '138****1234',
        message: '我想咨询一下活力源精力胶囊的效果如何？适合什么人群使用？',
        status: 'pending',
        createdAt: new Date('2024-03-14T10:30:00'),
      },
      {
        id: 2,
        name: '李先生',
        phone: '139****5678',
        message: '年龄55岁，有高血压，可以服用免疫盾增强胶囊吗？有什么注意事项？',
        status: 'replied',
        reply: '您好！感谢您的咨询。关于高血压患者服用免疫盾增强胶囊的建议：\n\n1. 请在医生指导下使用\n2. 建议从低剂量开始\n3. 定期监测血压\n4. 如有不适立即停用\n\n如有其他问题，欢迎随时咨询。',
        createdAt: new Date('2024-03-13T15:45:00'),
      },
    ];
    localStorage.setItem('messages', JSON.stringify(demoMessages));
    return demoMessages;
  }
  return JSON.parse(stored).map((m: any) => ({
    ...m,
    createdAt: new Date(m.createdAt),
  }));
};

export const updateMessage = (id: number, reply: string) => {
  const messages = getMessages();
  const index = messages.findIndex(m => m.id === id);
  if (index !== -1) {
    messages[index].status = 'replied';
    messages[index].reply = reply;
    localStorage.setItem('messages', JSON.stringify(messages));
  }
};

export const deleteMessage = (id: number) => {
  const messages = getMessages().filter(m => m.id !== id);
  localStorage.setItem('messages', JSON.stringify(messages));
};
