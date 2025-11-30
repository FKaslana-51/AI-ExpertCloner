import { useState } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { ExpertList } from './components/ExpertList';
import { ExpertForm } from './components/ExpertForm';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Brain } from 'lucide-react';

export interface Expert {
  id: string;
  name: string;
  field: string;
  description: string;
  knowledge: string;
  suggestedQuestions: string[];
  createdAt: Date;
}

function App() {
  const [experts, setExperts] = useState<Expert[]>([
    {
      id: '1',
      name: 'Prof. Dr. Budi Santoso',
      field: 'Matematika Terapan',
      description: 'Expert dalam kalkulus, aljabar linear, dan matematika diskrit dengan pengalaman mengajar 20 tahun',
      knowledge: 'Saya adalah profesor matematika dengan spesialisasi dalam kalkulus dan aljabar linear. Saya mengajarkan konsep-konsep matematika dengan pendekatan praktis dan aplikatif. Saya percaya bahwa matematika harus dipahami secara konseptual, bukan hanya dihafal. Saya sering menggunakan analogi dan contoh kehidupan nyata untuk menjelaskan konsep abstrak.',
      suggestedQuestions: [
        'Apa itu turunan dan bagaimana cara menghitungnya?',
        'Jelaskan konsep limit dalam kalkulus',
        'Bagaimana cara menyelesaikan sistem persamaan linear?',
        'Apa perbedaan antara vektor dan matriks?'
      ],
      createdAt: new Date('2024-01-15')
    },
    {
      id: '2',
      name: 'Dr. Sarah Wijaya',
      field: 'Pemrograman & Algoritma',
      description: 'Ahli dalam algoritma, struktur data, dan pengembangan software dengan pengalaman industri 15 tahun',
      knowledge: 'Saya adalah software engineer dan akademisi dengan fokus pada algoritma dan struktur data. Pengalaman saya di industri tech membuat saya memahami pentingnya menulis kode yang efisien dan maintainable. Saya mengajarkan tidak hanya syntax, tapi juga problem-solving mindset dan best practices dalam software development.',
      suggestedQuestions: [
        'Apa itu Big O notation dan mengapa penting?',
        'Bagaimana cara kerja algoritma sorting?',
        'Jelaskan perbedaan array dan linked list',
        'Apa itu recursion dan kapan sebaiknya digunakan?'
      ],
      createdAt: new Date('2024-02-20')
    }
  ]);
  
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(experts[0]);

  const handleAddExpert = (expertData: Omit<Expert, 'id' | 'createdAt'>) => {
    const newExpert: Expert = {
      ...expertData,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setExperts([...experts, newExpert]);
  };

  const handleDeleteExpert = (id: string) => {
    setExperts(experts.filter(expert => expert.id !== id));
    if (selectedExpert?.id === id) {
      setSelectedExpert(experts[0] || null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Brain className="w-10 h-10 text-blue-600" />
            <h1 className="text-blue-900">AI Expert Cloner</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Menyerap, menyimpan, dan mereplikasi pengetahuan serta pola pikir expert ke dalam bentuk digital interaktif. 
            Akses keahlian 24/7 untuk pembelajaran berkelanjutan.
          </p>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-6">
            <TabsTrigger value="chat">Chat dengan Expert</TabsTrigger>
            <TabsTrigger value="manage">Kelola Expert</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Expert List Sidebar */}
              <div className="lg:col-span-1">
                <ExpertList 
                  experts={experts}
                  selectedExpert={selectedExpert}
                  onSelectExpert={setSelectedExpert}
                />
              </div>

              {/* Chat Interface */}
              <div className="lg:col-span-3">
                {selectedExpert ? (
                  <ChatInterface expert={selectedExpert} />
                ) : (
                  <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
                    <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Pilih expert untuk memulai chat</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="manage" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Add Expert Form */}
              <div>
                <ExpertForm onSubmit={handleAddExpert} />
              </div>

              {/* Expert List Management */}
              <div>
                <div className="bg-white rounded-lg shadow-sm border p-6">
                  <h2 className="mb-4">Daftar Expert ({experts.length})</h2>
                  <div className="space-y-3">
                    {experts.map((expert) => (
                      <div key={expert.id} className="flex items-start justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex-1">
                          <h3 className="text-gray-900">{expert.name}</h3>
                          <p className="text-gray-600 text-sm">{expert.field}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteExpert(expert.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          Hapus
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default App;