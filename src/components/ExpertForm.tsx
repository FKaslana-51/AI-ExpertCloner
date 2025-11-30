import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Expert } from '../App';
import { UserPlus, X, Plus } from 'lucide-react';

interface ExpertFormProps {
  onSubmit: (expert: Omit<Expert, 'id' | 'createdAt'>) => void;
}

export function ExpertForm({ onSubmit }: ExpertFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    field: '',
    description: '',
    knowledge: '',
    suggestedQuestions: ['', '', '', '']
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.field || !formData.description || !formData.knowledge) {
      alert('Semua field harus diisi');
      return;
    }
    
    // Filter out empty questions
    const filteredQuestions = formData.suggestedQuestions.filter(q => q.trim() !== '');
    
    onSubmit({
      ...formData,
      suggestedQuestions: filteredQuestions
    });
    
    setFormData({
      name: '',
      field: '',
      description: '',
      knowledge: '',
      suggestedQuestions: ['', '', '', '']
    });
  };

  const updateQuestion = (index: number, value: string) => {
    const newQuestions = [...formData.suggestedQuestions];
    newQuestions[index] = value;
    setFormData({ ...formData, suggestedQuestions: newQuestions });
  };

  const addQuestion = () => {
    setFormData({ 
      ...formData, 
      suggestedQuestions: [...formData.suggestedQuestions, ''] 
    });
  };

  const removeQuestion = (index: number) => {
    const newQuestions = formData.suggestedQuestions.filter((_, i) => i !== index);
    setFormData({ ...formData, suggestedQuestions: newQuestions });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center gap-2 mb-4">
        <UserPlus className="w-5 h-5 text-blue-600" />
        <h2 className="text-gray-900">Tambah Expert Baru</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name">Nama Expert</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Contoh: Prof. Dr. John Doe"
          />
        </div>

        <div>
          <Label htmlFor="field">Bidang Keahlian</Label>
          <Input
            id="field"
            value={formData.field}
            onChange={(e) => setFormData({ ...formData, field: e.target.value })}
            placeholder="Contoh: Fisika Kuantum"
          />
        </div>

        <div>
          <Label htmlFor="description">Deskripsi Singkat</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Jelaskan latar belakang dan keahlian expert..."
            className="min-h-[80px]"
          />
        </div>

        <div>
          <Label htmlFor="knowledge">Knowledge Base & Pola Pikir</Label>
          <Textarea
            id="knowledge"
            value={formData.knowledge}
            onChange={(e) => setFormData({ ...formData, knowledge: e.target.value })}
            placeholder="Jelaskan secara detail gaya mengajar, pola pikir, pendekatan, filosofi, dan pengetahuan expert. Semakin detail, semakin baik AI dapat meniru expert..."
            className="min-h-[150px]"
          />
          <p className="text-xs text-gray-500 mt-1">
            Tips: Jelaskan bagaimana expert mengajar, memberikan contoh, menjelaskan konsep, dan berinteraksi dengan siswa.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <Label>Suggested Questions (Opsional)</Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addQuestion}
              className="h-7"
            >
              <Plus className="w-3 h-3 mr-1" />
              Tambah
            </Button>
          </div>
          <div className="space-y-2">
            {formData.suggestedQuestions.map((question, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={question}
                  onChange={(e) => updateQuestion(index, e.target.value)}
                  placeholder={`Pertanyaan ${index + 1}`}
                  className="flex-1"
                />
                {formData.suggestedQuestions.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeQuestion(index)}
                    className="shrink-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Pertanyaan yang sering ditanyakan untuk membantu siswa memulai percakapan
          </p>
        </div>

        <Button type="submit" className="w-full">
          Tambah Expert
        </Button>
      </form>
    </div>
  );
}