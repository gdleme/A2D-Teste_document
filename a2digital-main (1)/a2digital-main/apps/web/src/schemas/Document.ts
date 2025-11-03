export interface TaskDocument {
  id: string;
  task_id: string;
  title: string;
  document_id: string;
  created_at: string;
  updated_at: string;
  document: {
    url: string;
  };
}
