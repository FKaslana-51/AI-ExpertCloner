import { Expert } from '../App';
import { Button } from './ui/button';
import { GraduationCap } from 'lucide-react';

interface ExpertListProps {
  experts: Expert[];
  selectedExpert: Expert | null;
  onSelectExpert: (expert: Expert) => void;
}

export function ExpertList({ experts, selectedExpert, onSelectExpert }: ExpertListProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <h3 className="mb-4 text-gray-900 flex items-center gap-2">
        <GraduationCap className="w-5 h-5" />
        Expert Tersedia
      </h3>
      <div className="space-y-2">
        {experts.map((expert) => (
          <button
            key={expert.id}
            onClick={() => onSelectExpert(expert)}
            className={`w-full text-left p-3 rounded-lg border transition-all ${
              selectedExpert?.id === expert.id
                ? 'bg-blue-50 border-blue-300 shadow-sm'
                : 'hover:bg-gray-50 border-transparent'
            }`}
          >
            <h4 className="text-gray-900 text-sm mb-1">{expert.name}</h4>
            <p className="text-gray-600 text-xs">{expert.field}</p>
          </button>
        ))}
        {experts.length === 0 && (
          <p className="text-gray-500 text-sm text-center py-4">
            Belum ada expert. Tambahkan expert baru di tab "Kelola Expert".
          </p>
        )}
      </div>
    </div>
  );
}
