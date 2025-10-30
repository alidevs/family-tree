export interface Person {
  id: string;
  name: string;
  gender?: "male" | "female";
  birthDate?: string;
  deathDate?: string;
  position?: { x: number; y: number };
}

export type RelationshipType = "parent" | "partner";

export interface Relationship {
  id: string;
  type: RelationshipType;
  source: string;
  target: string;
}

export interface FamilyTreeData {
  version: string;
  people: Person[];
  relationships: Relationship[];
}
