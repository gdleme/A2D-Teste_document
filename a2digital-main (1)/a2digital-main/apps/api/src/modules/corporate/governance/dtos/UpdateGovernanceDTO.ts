export interface UpdateGovernanceDTO {
  id: number;
  ownerId?: number;
  updatedBy: number;
  isActive?: boolean;
  isActiveStateRegistration?: boolean;
  notificationRecipientsToAdd?: string[];
  isActiveStateRegistrationAt?: Date | null;
  isActiveMunicipalRegistration?: boolean;
  isActiveMunicipalRegistrationAt?: Date | null;
  notificationRecipientsToRemoveIds?: number[];
}
