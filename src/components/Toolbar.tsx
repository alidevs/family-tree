import { Button } from '@/components/ui/button';
import { useFamilyTreeStore } from '@/store/familyTreeStore';
import { toast } from 'sonner';
import type { FamilyTreeData } from '@/types';

interface ToolbarProps {
  onAddPerson: () => void;
  onAddRelationship: () => void;
}

export default function Toolbar({ onAddPerson, onAddRelationship }: ToolbarProps) {
  const { importFromJSON, exportToJSON } = useFamilyTreeStore();

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string) as FamilyTreeData;

        // Basic validation
        if (!data.people || !data.relationships || !data.version) {
          throw new Error('Invalid file format');
        }

        importFromJSON(data);
        toast.success('تم استيراد شجرة العائلة بنجاح');
      } catch (error) {
        toast.error('ملف JSON غير صالح');
      }
    };
    reader.readAsText(file);

    // Reset input so same file can be imported again
    e.target.value = '';
  };

  const handleExport = () => {
    const data = exportToJSON();
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'family-tree.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success('تم تصدير شجرة العائلة بنجاح');
  };

  return (
    <div className="flex items-center gap-2 p-4 bg-white border-b">
      <Button onClick={onAddPerson}>إضافة شخص</Button>
      <Button variant="outline" onClick={onAddRelationship}>
        إضافة علاقة
      </Button>
      <div className="flex-1" />
      <label htmlFor="import-file">
        <Button variant="outline" asChild>
          <span>استيراد</span>
        </Button>
        <input
          id="import-file"
          type="file"
          accept=".json"
          onChange={handleImport}
          className="hidden"
        />
      </label>
      <Button variant="outline" onClick={handleExport}>
        تصدير
      </Button>
    </div>
  );
}
