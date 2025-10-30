import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import type { Person } from '@/types';

interface PersonNodeData {
  person: Person;
  onEdit: (id: string) => void;
}

function PersonNode({ data }: NodeProps<PersonNodeData>) {
  const { person, onEdit } = data;

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '?';
    const date = new Date(dateStr);
    return date.getFullYear().toString();
  };

  const getGenderColor = (gender?: string) => {
    switch (gender) {
      case 'male':
        return 'bg-blue-100 border-blue-300';
      case 'female':
        return 'bg-pink-100 border-pink-300';
      default:
        return 'bg-gray-100 border-gray-300';
    }
  };

  return (
    <div
      className={`px-4 py-3 rounded-lg border-2 shadow-md min-w-[180px] cursor-pointer hover:shadow-lg transition-shadow ${getGenderColor(
        person.gender
      )}`}
      onClick={() => onEdit(person.id)}
    >
      <Handle type="target" position={Position.Top} className="w-3 h-3" />

      <div className="text-center">
        <div className="font-semibold text-sm">{person.name}</div>
        <div className="text-xs text-gray-600 mt-1">
          {formatDate(person.birthDate)} - {formatDate(person.deathDate)}
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
}

export default memo(PersonNode);
