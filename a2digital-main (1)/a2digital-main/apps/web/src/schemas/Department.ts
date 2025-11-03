export interface Department {
  id: string;
  title: string;
  description: string;
  users?: { id: string; name: string }[];
  createdAt: Date;
  updatedAt: Date;
}
