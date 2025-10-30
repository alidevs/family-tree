import { useState } from 'react';
import FamilyTreeCanvas from './components/FamilyTreeCanvas';
import PersonEditModal from './components/PersonEditModal';
import RelationshipModal from './components/RelationshipModal';
import Toolbar from './components/Toolbar';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [editingPersonId, setEditingPersonId] = useState<string | null>(null);
  const [isPersonModalOpen, setIsPersonModalOpen] = useState(false);
  const [isRelationshipModalOpen, setIsRelationshipModalOpen] = useState(false);

  const handleAddPerson = () => {
    setEditingPersonId(null);
    setIsPersonModalOpen(true);
  };

  const handleEditPerson = (id: string) => {
    setEditingPersonId(id);
    setIsPersonModalOpen(true);
  };

  const handleAddRelationship = () => {
    setIsRelationshipModalOpen(true);
  };

  return (
    <div className="h-screen flex flex-col">
      <Toolbar
        onAddPerson={handleAddPerson}
        onAddRelationship={handleAddRelationship}
      />
      <div className="flex-1">
        <FamilyTreeCanvas
          onEditPerson={handleEditPerson}
          onAddRelationship={handleAddRelationship}
        />
      </div>
      <PersonEditModal
        personId={editingPersonId}
        isOpen={isPersonModalOpen}
        onClose={() => setIsPersonModalOpen(false)}
      />
      <RelationshipModal
        isOpen={isRelationshipModalOpen}
        onClose={() => setIsRelationshipModalOpen(false)}
      />
      <Toaster />
    </div>
  );
}

export default App;
