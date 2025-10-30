import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { Person, Relationship, FamilyTreeData } from '@/types';

interface FamilyTreeStore {
  people: Person[];
  relationships: Relationship[];
  selectedPersonId: string | null;

  addPerson: (person: Omit<Person, 'id'>) => void;
  updatePerson: (id: string, updates: Partial<Person>) => void;
  deletePerson: (id: string) => void;

  addRelationship: (rel: Omit<Relationship, 'id'>) => void;
  deleteRelationship: (id: string) => void;

  selectPerson: (id: string | null) => void;

  importFromJSON: (data: FamilyTreeData) => void;
  exportToJSON: () => FamilyTreeData;
  clearTree: () => void;
}

export const useFamilyTreeStore = create<FamilyTreeStore>((set, get) => ({
  people: [],
  relationships: [],
  selectedPersonId: null,

  addPerson: (person) => {
    const newPerson: Person = {
      ...person,
      id: uuidv4(),
    };
    set((state) => ({
      people: [...state.people, newPerson],
    }));
  },

  updatePerson: (id, updates) => {
    set((state) => ({
      people: state.people.map((person) =>
        person.id === id ? { ...person, ...updates } : person
      ),
    }));
  },

  deletePerson: (id) => {
    set((state) => ({
      people: state.people.filter((person) => person.id !== id),
      relationships: state.relationships.filter(
        (rel) => rel.source !== id && rel.target !== id
      ),
      selectedPersonId: state.selectedPersonId === id ? null : state.selectedPersonId,
    }));
  },

  addRelationship: (rel) => {
    const newRelationship: Relationship = {
      ...rel,
      id: uuidv4(),
    };

    // Check for duplicates
    const isDuplicate = get().relationships.some(
      (existing) =>
        (existing.source === rel.source && existing.target === rel.target) ||
        (existing.source === rel.target && existing.target === rel.source)
    );

    if (!isDuplicate) {
      set((state) => ({
        relationships: [...state.relationships, newRelationship],
      }));
    }
  },

  deleteRelationship: (id) => {
    set((state) => ({
      relationships: state.relationships.filter((rel) => rel.id !== id),
    }));
  },

  selectPerson: (id) => {
    set({ selectedPersonId: id });
  },

  importFromJSON: (data) => {
    set({
      people: data.people,
      relationships: data.relationships,
      selectedPersonId: null,
    });
  },

  exportToJSON: () => {
    const state = get();
    return {
      version: '1.0',
      people: state.people,
      relationships: state.relationships,
    };
  },

  clearTree: () => {
    set({
      people: [],
      relationships: [],
      selectedPersonId: null,
    });
  },
}));
