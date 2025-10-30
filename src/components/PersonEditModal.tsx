import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFamilyTreeStore } from "@/store/familyTreeStore";
import { toast } from "sonner";
import type { Person } from "@/types";

interface PersonEditModalProps {
  personId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PersonEditModal({
  personId,
  isOpen,
  onClose,
}: PersonEditModalProps) {
  const { people, addPerson, updatePerson, deletePerson } =
    useFamilyTreeStore();

  const [formData, setFormData] = useState({
    name: "",
    gender: "" as Person["gender"],
    birthDate: "",
    deathDate: "",
  });

  const isEditMode = personId !== null;
  const person = people.find((p) => p.id === personId);

  useEffect(() => {
    if (isEditMode && person) {
      setFormData({
        name: person.name,
        gender: person.gender,
        birthDate: person.birthDate || "",
        deathDate: person.deathDate || "",
      });
    } else {
      setFormData({
        name: "",
        gender: undefined,
        birthDate: "",
        deathDate: "",
      });
    }
  }, [isEditMode, person]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("الاسم مطلوب");
      return;
    }

    if (formData.birthDate && formData.deathDate) {
      const birth = new Date(formData.birthDate);
      const death = new Date(formData.deathDate);
      if (birth > death) {
        toast.error("يجب أن يكون تاريخ الميلاد قبل تاريخ الوفاة");
        return;
      }
    }

    if (isEditMode && personId) {
      updatePerson(personId, {
        name: formData.name,
        gender: formData.gender,
        birthDate: formData.birthDate || undefined,
        deathDate: formData.deathDate || undefined,
      });
      toast.success("تم تحديث الشخص بنجاح");
    } else {
      addPerson({
        name: formData.name,
        gender: formData.gender,
        birthDate: formData.birthDate || undefined,
        deathDate: formData.deathDate || undefined,
      });
      toast.success("تم إضافة الشخص بنجاح");
    }

    onClose();
  };

  const handleDelete = () => {
    if (personId && confirm("هل أنت متأكد من حذف هذا الشخص؟")) {
      deletePerson(personId);
      toast.success("تم حذف الشخص بنجاح");
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditMode ? "تعديل شخص" : "إضافة شخص"}</DialogTitle>
          <DialogDescription>
            {isEditMode
              ? "قم بتحديث تفاصيل الشخص أدناه."
              : "إضافة شخص جديد إلى شجرة العائلة."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">الاسم *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="محمد أحمد"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="gender">الجنس</Label>
              <Select
                name="gender"
                value={formData.gender}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    gender: value as Person["gender"],
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الجنس" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">ذكر</SelectItem>
                  <SelectItem value="female">أنثى</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="birthDate">تاريخ الميلاد</Label>
              <Input
                id="birthDate"
                name="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={(e) =>
                  setFormData({ ...formData, birthDate: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="deathDate">تاريخ الوفاة</Label>
              <Input
                id="deathDate"
                name="deathDate"
                type="date"
                value={formData.deathDate}
                onChange={(e) =>
                  setFormData({ ...formData, deathDate: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            {isEditMode && (
              <Button
                type="button"
                variant="destructive"
                onClick={handleDelete}
              >
                حذف
              </Button>
            )}
            <Button type="button" variant="outline" onClick={onClose}>
              إلغاء
            </Button>
            <Button type="submit">حفظ</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
