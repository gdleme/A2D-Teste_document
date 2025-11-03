export interface Log {
  id: number;
  idNav: string;
  userId: number | null;
  userName: string | null;
  companyId: number | null;
  companyName: string | null;
  event: 'LOGIN' | 'PROJECT_VIEW' | null;
  projectId: number | null;
  projectName: string | null;
  createdAt: Date;
  updatedAt: Date;
}
