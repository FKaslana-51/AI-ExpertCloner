import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Send, Loader2, AlertCircle, Plus, History, Trash2, Lightbulb } from 'lucide-react';
import { Expert } from '../App';
import { Alert, AlertDescription } from './ui/alert';
import { conversationStorage, Conversation, Message } from '../lib/conversationStorage';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';

interface ChatInterfaceProps {
  expert: Expert;
}

export function ChatInterface({ expert }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Halo! Saya adalah AI yang telah mempelajari pengetahuan dan pola pikir ${expert.name}. Saya siap membantu Anda belajar tentang ${expert.field}. Silakan ajukan pertanyaan!`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [showApiKeyInput, setShowApiKeyInput] = useState(true);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [conversationHistory, setConversationHistory] = useState<Conversation[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Load conversation history for current expert
    const history = conversationStorage.getByExpert(expert.id);
    setConversationHistory(history);
    
    // Reset to new conversation when expert changes
    startNewConversation();
  }, [expert]);

  const startNewConversation = () => {
    const initialMessage: Message = {
      id: '1',
      role: 'assistant',
      content: `Halo! Saya adalah AI yang telah mempelajari pengetahuan dan pola pikir ${expert.name}. Saya siap membantu Anda belajar tentang ${expert.field}. Silakan ajukan pertanyaan!`,
      timestamp: new Date()
    };
    setMessages([initialMessage]);
    setCurrentConversationId(null);
  };

  const saveCurrentConversation = () => {
    if (messages.length <= 1) return; // Don't save if only initial message

    const conversationId = currentConversationId || Date.now().toString();
    const title = conversationStorage.generateTitle(messages);
    
    const conversation: Conversation = {
      id: conversationId,
      expertId: expert.id,
      expertName: expert.name,
      title,
      messages,
      createdAt: currentConversationId 
        ? conversationStorage.getById(conversationId)?.createdAt || new Date()
        : new Date(),
      updatedAt: new Date()
    };

    conversationStorage.save(conversation);
    setCurrentConversationId(conversationId);
    
    // Update history
    const history = conversationStorage.getByExpert(expert.id);
    setConversationHistory(history);
  };

  const loadConversation = (conversationId: string) => {
    const conversation = conversationStorage.getById(conversationId);
    if (conversation) {
      setMessages(conversation.messages);
      setCurrentConversationId(conversationId);
    }
  };

  const deleteConversation = (conversationId: string) => {
    if (confirm('Yakin ingin menghapus percakapan ini?')) {
      conversationStorage.delete(conversationId);
      const history = conversationStorage.getByExpert(expert.id);
      setConversationHistory(history);
      
      if (currentConversationId === conversationId) {
        startNewConversation();
      }
    }
  };

  const callOpenRouter = async (userMessage: string) => {
    // Construct system prompt with expert knowledge
    const systemPrompt = `Anda adalah ${expert.name}, seorang expert di bidang ${expert.field}. 
    
Deskripsi: ${expert.description}

Pengetahuan dan pola pikir Anda:
${expert.knowledge}

Tugas Anda adalah menjawab pertanyaan siswa dengan gaya mengajar dan pola pikir seperti expert aslinya. Berikan penjelasan yang mendalam, gunakan analogi jika perlu, dan pastikan siswa benar-benar memahami konsep yang diajarkan. Anda mengajar dalam Bahasa Indonesia.`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.href,
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.slice(1).map(msg => ({
            role: msg.role,
            content: msg.content
          })),
          { role: 'user', content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      throw new Error('Failed to get response from OpenRouter');
    }

    const data = await response.json();
    return data.choices[0].message.content;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    if (!apiKey) {
      alert('Silakan masukkan OpenRouter API Key terlebih dahulu');
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await callOpenRouter(userMessage.content);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => {
        const newMessages = [...prev, assistantMessage];
        // Save conversation after adding assistant message
        setTimeout(() => {
          const conversationId = currentConversationId || Date.now().toString();
          const title = conversationStorage.generateTitle(newMessages);
          
          const conversation: Conversation = {
            id: conversationId,
            expertId: expert.id,
            expertName: expert.name,
            title,
            messages: newMessages,
            createdAt: currentConversationId 
              ? conversationStorage.getById(conversationId)?.createdAt || new Date()
              : new Date(),
            updatedAt: new Date()
          };

          conversationStorage.save(conversation);
          setCurrentConversationId(conversationId);
          
          // Update history
          const history = conversationStorage.getByExpert(expert.id);
          setConversationHistory(history);
        }, 0);
        
        return newMessages;
      });
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Maaf, terjadi kesalahan saat memproses pertanyaan Anda. Pastikan API Key OpenRouter valid dan Anda memiliki saldo yang cukup.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border flex flex-col h-[600px]">
      {/* Header */}
      <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-gray-900">{expert.name}</h2>
            <p className="text-gray-600 text-sm">{expert.field}</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={startNewConversation}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Percakapan Baru
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <History className="w-4 h-4" />
                  Riwayat ({conversationHistory.length})
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                {conversationHistory.length === 0 ? (
                  <div className="p-4 text-center text-gray-500 text-sm">
                    Belum ada riwayat percakapan
                  </div>
                ) : (
                  <>
                    {conversationHistory
                      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
                      .map((conv) => (
                        <div key={conv.id}>
                          <DropdownMenuItem
                            className="flex items-start justify-between gap-2 cursor-pointer"
                            onSelect={(e) => {
                              e.preventDefault();
                            }}
                          >
                            <div 
                              className="flex-1 min-w-0"
                              onClick={() => loadConversation(conv.id)}
                            >
                              <p className="text-sm truncate">{conv.title}</p>
                              <p className="text-xs text-gray-500">
                                {conv.updatedAt.toLocaleDateString('id-ID')} • {conv.messages.length} pesan
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteConversation(conv.id);
                              }}
                              className="shrink-0 h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                        </div>
                      ))}
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* API Key Input */}
      {showApiKeyInput && (
        <div className="p-4 border-b bg-yellow-50">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-2">
                <p className="text-sm">
                  Masukkan OpenRouter API Key untuk mengaktifkan AI Expert. 
                  Dapatkan API key di <a href="https://openrouter.ai/keys" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">openrouter.ai/keys</a>
                </p>
                <div className="flex gap-2">
                  <input
                    type="password"
                    placeholder="sk-or-..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="flex-1 px-3 py-1 text-sm border rounded-md"
                  />
                  <Button 
                    size="sm" 
                    onClick={() => setShowApiKeyInput(false)}
                    disabled={!apiKey}
                  >
                    Simpan
                  </Button>
                </div>
              </div>
            </AlertDescription>
          </Alert>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              <p className={`text-xs mt-1 ${
                message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
              }`}>
                {message.timestamp.toLocaleTimeString('id-ID', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>
        ))}
        
        {/* Suggested Questions - Show when only initial message */}
        {messages.length === 1 && expert.suggestedQuestions.length > 0 && !isLoading && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-gray-600">
              <Lightbulb className="w-4 h-4" />
              <p className="text-sm">Pertanyaan yang mungkin ingin Anda tanyakan:</p>
            </div>
            <div className="grid gap-2">
              {expert.suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInput(question)}
                  className="text-left p-3 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 hover:border-blue-300 transition-colors text-sm text-gray-700"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg p-3">
              <Loader2 className="w-5 h-5 animate-spin text-gray-600" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t">
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tulis pertanyaan Anda..."
            className="min-h-[60px] max-h-[120px] resize-none"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          <Button 
            type="submit" 
            size="icon" 
            disabled={isLoading || !input.trim()}
            className="h-[60px] w-[60px] shrink-0"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Tekan Enter untuk kirim, Shift+Enter untuk baris baru
        </p>
      </form>
    </div>
  );
}