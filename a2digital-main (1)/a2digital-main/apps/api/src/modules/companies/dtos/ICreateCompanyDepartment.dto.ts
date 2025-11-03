export interface ICreateCompanyDepartmentDTO {
  title: string;
  description: string;
  companyId: number;
}

export interface ICreateCompanyDepartmentRequestDTO {
  title: string;
  userId: string;
  description: string;
  companyId?: string;
}
