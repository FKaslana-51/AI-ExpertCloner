export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  expertId: string;
  expertName: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

const STORAGE_KEY = 'ai-expert-cloner-conversations';

export const conversationStorage = {
  getAll(): Conversation[] {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    
    const conversations = JSON.parse(data);
    // Convert date strings back to Date objects
    return conversations.map((conv: any) => ({
      ...conv,
      createdAt: new Date(conv.createdAt),
      updatedAt: new Date(conv.updatedAt),
      messages: conv.messages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      }))
    }));
  },

  getByExpert(expertId: string): Conversation[] {
    return this.getAll().filter(conv => conv.expertId === expertId);
  },

  getById(id: string): Conversation | null {
    const conversations = this.getAll();
    return conversations.find(conv => conv.id === id) || null;
  },

  save(conversation: Conversation): void {
    const conversations = this.getAll();
    const index = conversations.findIndex(conv => conv.id === conversation.id);
    
    if (index >= 0) {
      conversations[index] = conversation;
    } else {
      conversations.push(conversation);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  },

  delete(id: string): void {
    const conversations = this.getAll().filter(conv => conv.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  },

  deleteByExpert(expertId: string): void {
    const conversations = this.getAll().filter(conv => conv.expertId !== expertId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  },

  generateTitle(messages: Message[]): string {
    // Generate title from first user message
    const firstUserMessage = messages.find(msg => msg.role === 'user');
    if (!firstUserMessage) return 'Percakapan Baru';
    
    const content = firstUserMessage.content;
    return content.length > 50 ? content.substring(0, 50) + '...' : content;
  }
};
