export interface IShowOrderDTO {
  id: string;
  company: {
    id: string;
    name: string;
  };
  user: {
    id: string;
    name: string;
    email: string;
  };
  kit: {
    id: string;
    title: string;
  };
  total: number;
  created_at: Date;
  updated_at: Date;
}
