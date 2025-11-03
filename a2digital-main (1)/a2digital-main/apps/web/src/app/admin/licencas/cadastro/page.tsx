import { InstitutionService } from '@/services/InstitutionService';
import { CreateLicense } from './create';

export default async function () {
  const institutionService = new InstitutionService();

  try {
    const institutions = await institutionService.findAll(1, 9999);

    return <CreateLicense institutions={institutions.data} />;
  } catch {
    return <CreateLicense institutions={[]} />;
  }
}
