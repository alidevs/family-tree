import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useFamilyTreeStore } from '@/store/familyTreeStore';
import { toast } from 'sonner';
import type { RelationshipType } from '@/types';

interface RelationshipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RelationshipModal({
  isOpen,
  onClose,
}: RelationshipModalProps) {
  const { people, addRelationship } = useFamilyTreeStore();

  const [formData, setFormData] = useState({
    source: '',
    target: '',
    type: 'parent' as RelationshipType,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.source || !formData.target) {
      toast.error('يرجى اختيار كلا الشخصين');
      return;
    }

    if (formData.source === formData.target) {
      toast.error('لا يمكن إنشاء علاقة مع نفس الشخص');
      return;
    }

    addRelationship({
      source: formData.source,
      target: formData.target,
      type: formData.type,
    });

    toast.success('تم إضافة العلاقة بنجاح');

    setFormData({
      source: '',
      target: '',
      type: 'parent',
    });

    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>إضافة علاقة</DialogTitle>
          <DialogDescription>
            إنشاء علاقة بين شخصين في شجرة العائلة.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="type">نوع العلاقة</Label>
              <Select
                name="type"
                value={formData.type}
                onValueChange={(value) =>
                  setFormData({ ...formData, type: value as RelationshipType })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="parent">والد ← طفل</SelectItem>
                  <SelectItem value="partner">شريك</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="source">
                {formData.type === 'parent' ? 'الوالد' : 'الشخص الأول'}
              </Label>
              <Select
                name="source"
                value={formData.source}
                onValueChange={(value) => setFormData({ ...formData, source: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر شخصاً" />
                </SelectTrigger>
                <SelectContent>
                  {people.map((person) => (
                    <SelectItem key={person.id} value={person.id}>
                      {person.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="target">
                {formData.type === 'parent' ? 'الطفل' : 'الشخص الثاني'}
              </Label>
              <Select
                name="target"
                value={formData.target}
                onValueChange={(value) => setFormData({ ...formData, target: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر شخصاً" />
                </SelectTrigger>
                <SelectContent>
                  {people.map((person) => (
                    <SelectItem key={person.id} value={person.id}>
                      {person.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              إلغاء
            </Button>
            <Button type="submit">إضافة</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
