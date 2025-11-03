import type { LicenseType } from '@/schemas/LicenseType';
import { InstitutionService } from '@/services/InstitutionService';
import { LicenseTypeService } from '@/services/LicenseTypeService';
import { UpdateLicense } from './update';

export default async function ({ params }: { params: { id: string } }) {
  const { id } = params;

  const institutionService = new InstitutionService();
  const licenseTypeService = new LicenseTypeService();

  try {
    const institutions = await institutionService.findAll(1, 9999);
    const licenseType = await licenseTypeService.findById(id);

    return <UpdateLicense institutions={institutions.data} licenseType={licenseType} />;
  } catch {
    return <UpdateLicense institutions={[]} licenseType={{} as LicenseType} />;
  }
}
