export interface IUpdateLicenseDTO {
  id: string;
  title: string;
  phase: string;
  institutionId: number;
  daysBeforeNotification: number[];
}
