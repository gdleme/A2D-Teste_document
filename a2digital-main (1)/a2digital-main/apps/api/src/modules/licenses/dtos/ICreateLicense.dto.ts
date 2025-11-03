export interface ICreateLicenseDTO {
  title: string;
  phase: string;
  institutionId: number;
  daysBeforeNotification: number[];
}
