export interface CreateLicenseType {
  title: string;
  phase: string;
  daysBeforeNotification: number[];
  institution: { id?: string; title?: string };
}

export interface FindAllLicenseType {
  page: number;
  limit: number;
  title?: string;
}

export interface UpdateLicenseType extends CreateLicenseType {
  id: string;
}

export interface LicenseType {
  id: string;
  title: string;
  phase: string;
  institution: {
    id: string;
    title: string;
  };
  days_before_notification: number[];
  created_at: Date;
  updated_at: Date;
}

export interface PaginatedLicenseType {
  data: LicenseType[];
  count: number;
}
