/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable camelcase */
import { z } from 'zod';
import { parseDate } from './dates';

const required_error = 'Campo obrigatório.';

export const createUserFormSchema = z.object({
  name: z.string({ required_error }).nullable(),
  email: z.string({ required_error }).nullable(),
  company: z.object(
    {
      id: z.string({ required_error }).min(1, { message: required_error }),
      label: z.string({ required_error }).min(1, { message: required_error })
    },
    { required_error, invalid_type_error: required_error }
  ),
  department: z
    .object(
      {
        id: z.string({ required_error }).optional(),
        label: z.string({ required_error }).optional()
      },
      { required_error, invalid_type_error: required_error }
    )
    .optional(),
  profile: z.string({ required_error: 'Por favor, Selecione uma opção.' }).nullable()
  // TODO hide permission MANAGER
  // societaryServicesPermission: z.boolean().optional()
});

export const createA2UserFormSchema = z.object({
  name: z.string({ required_error }).nullable(),
  email: z.string({ required_error }).nullable(),
  departments: z
    .array(
      z.object({
        id: z.string(),
        label: z.string()
      }),
      { required_error }
    )
    .optional(),
  profile: z.string({ required_error: 'Por favor, Selecione uma opção.' }).nullable(),
  governancePermission: z.boolean().optional()
  // societaryServicesPermission: z.boolean().optional()
});

export const loginFormSchema = z.object({
  email: z
    .string({ required_error })
    .email({ message: 'Informe o endereço no formato nome@exemplo.com .' })
    .nullable()
});

export const createDepartmentFormSchema = z.object({
  name: z.string({ required_error }).min(1, required_error).nullable()
});

export const contactFormSchema = z.object({
  name: z.string({ required_error }).nullable(),
  email: z.string({ required_error }).email({ message: 'E-mail inválido.' }).nullable(),
  message: z.string({ required_error }).nullable()
});

export const createBannerFormSchema = z
  .object({
    title: z.string({ required_error }).nullable(),
    alt: z.string({ required_error }).url({ message: 'URL inválida.' }).optional(),
    permanent: z.boolean().optional(),
    file: z
      .object({} as any, { required_error })
      .array()
      .max(2, { message: 'Apenas duas mídias são permitidas.' }),
    expirationDate: z
      .string({ required_error })
      .refine((date) => new Date(date) >= new Date(), {
        message: 'Data de expiração inválida.'
      })
      .nullable(),
    publicationDate: z
      .string({ required_error })
      .refine((date) => parseDate(date) >= parseDate(new Date().toISOString()), {
        message: 'Data de publicação inválida.'
      })
      .nullable()
  })
  .refine((data) => new Date(data.expirationDate) > new Date(data.publicationDate), {
    message: 'A data de expiração deve ser posterior à data de publicação.',
    path: ['expirationDate']
  });

export const updateBannerFormSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    file: z.string(),
    alt: z.string({ required_error }).url({ message: 'URL inválida.' }).optional(),
    expirationDate: z
      .string({ required_error })
      .refine((date) => new Date(date) >= new Date(), { message: 'Data de expiração inválida.' })
      .nullable(),
    publicationDate: z
      .string({ required_error })
      .refine((date) => new Date(date) >= new Date(), { message: 'Data de publicação inválida.' })
      .nullable()
  })
  .refine((data) => new Date(data.expirationDate) > new Date(data.publicationDate), {
    message: 'A data de expiração deve ser posterior à data de publicação.',
    path: ['expirationDate']
  });

export const createCorporateGovernanceFormSchema = z.object({
  netOfficeClient: z.object(
    {
      id: z.string(),
      value: z.string()
    },
    { required_error }
  ),
  cnpj: z.string({ required_error })
});

export enum ECnpjStatus {
  NULL = 'NULL',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  UNFIT = 'UNFIT',
  ACTIVE_AND_NON_REGULAR = 'ACTIVE_AND_NON_REGULAR',
  DEACTIVATED = 'DEACTIVATED'
}

export const createLegalNameFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  status: z.object({ id: z.nativeEnum(ECnpjStatus), label: z.string() }, { required_error }),
  name: z.string({ required_error })
});

export const createAddressFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  addressStreet: z.string({ required_error }),
  complement: z.string().optional(),
  zipCode: z.string({ required_error }),
  city: z.object(
    { id: z.string(), label: z.string() },
    { required_error, invalid_type_error: required_error }
  ),
  state: z.object(
    { id: z.string(), label: z.string() },
    { required_error, invalid_type_error: required_error }
  ),
  country: z.object(
    { id: z.string(), label: z.string() },
    { required_error, invalid_type_error: required_error }
  )
});

export const createCompanyTypeFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  companyType: z.string({ required_error }),
  nire: z.string({ required_error })
});

export const createSocialObjectFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  socialObject: z.string({ required_error })
});

export const createCnaeFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  code: z.string({ required_error }),
  title: z.string({ required_error })
});

export enum EStateRegistrationStatuses {
  CLOSED = 'CLOSED',
  ACTIVE = 'ACTIVE',
  NONE = 'NONE',
  SUSPENDED = 'SUSPENDED'
}

export const createStateRegistrationFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  stateRegistration: z.string({ required_error }),
  status: z.object({ id: z.nativeEnum(EStateRegistrationStatuses), label: z.string() })
});

export const updateStateRegistrationFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  stateRegistration: z.string({ required_error }),
  status: z.object({ id: z.nativeEnum(EStateRegistrationStatuses), label: z.string() })
});

export const createLicensingFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  expiredAt: z.string({ required_error }),
  license: z.string({ required_error })
});

export enum EShareCapitalType {
  POSITIVE = 'POSITIVE',
  NEGATIVE = 'NEGATIVE'
}

export const createShareCapitalFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  amount: z.string({ required_error }),
  shareCapitalType: z.object(
    {
      id: z.nativeEnum(EShareCapitalType),
      label: z.string()
    },
    { required_error, invalid_type_error: required_error }
  ),
  holdedStock: z.string({ required_error }).optional(),
  stock: z.string({ required_error }).optional()
});

export enum EManagementProfiles {
  SOCIO = 'SOCIO',
  SOCIO_ADMINISTRADOR = 'SOCIO_ADMINISTRADOR',
  DIRETOR = 'DIRETOR'
}

export const createManagementFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  profile: z.object(
    { id: z.nativeEnum(EManagementProfiles), label: z.string() },
    { required_error }
  ),
  name: z.string({ required_error }),
  cnpj: z.string({ required_error }).optional(),
  initialAt: z.string({ required_error }).optional(),
  endAt: z.string({ required_error }).optional()
});

export const createCorporateBranchFormSchema = z.object({
  constitutionAt: z.string({ required_error }),
  nire: z.string({ required_error }),
  cnpj: z.string({ required_error }),
  registrationAt: z.string({ required_error }),
  streetAddress: z.string({ required_error }),
  addressAddictions: z.string({ required_error }),
  city: z.object(
    { id: z.string(), label: z.string() },
    { required_error, invalid_type_error: required_error }
  ),
  state: z.object(
    { id: z.string(), label: z.string() },
    { required_error, invalid_type_error: required_error }
  ),
  zipCode: z.string({ required_error }),
  purpose: z.string({ required_error })
});

export const updateCorporateBranchFormSchema = z.object({
  constitutionAt: z.string({ required_error }),
  registrationAt: z.string({ required_error }),
  operationType: z.object({ id: z.enum(['ADDRESS', 'PURPOSE']), label: z.string() }).optional(),
  nire: z.string({ required_error }),
  branchCnpj: z.object({ id: z.string(), label: z.string() }, { required_error }),
  streetAddress: z.string({ required_error }).optional(),
  addressAddictions: z.string({ required_error }).optional(),
  city: z
    .object(
      { id: z.string(), label: z.string() },
      { required_error, invalid_type_error: required_error }
    )
    .optional(),
  state: z
    .object(
      { id: z.string(), label: z.string() },
      { required_error, invalid_type_error: required_error }
    )
    .optional(),
  zipCode: z.string({ required_error }).optional(),
  purpose: z.string({ required_error }).optional()
});

export const updateLegalNameFormSchema = z.object({
  legalName: z.string({ required_error }).optional(),
  operatedAt: z.string({ required_error }).optional(),
  status: z
    .object({ id: z.nativeEnum(ECnpjStatus), label: z.string() }, { required_error })
    .optional()
});

export const updateAddressFormSchema = z.object({
  operatedAt: z.string({ required_error }).optional(),
  streetAddress: z.string({ required_error }).optional(),
  complement: z.string({ required_error }).optional(),
  zipCode: z.string({ required_error }).optional(),
  city: z.object({ id: z.string(), label: z.string() }).optional(),
  state: z.object({ id: z.string(), label: z.string() }).optional(),
  country: z.object({ id: z.string(), label: z.string() }).optional()
});

export const updateCompanyTypeAndNireFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  companyType: z.string({ required_error }),
  nire: z.string({ required_error })
});

export const updatePurposeFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  purpose: z.string({ required_error })
});

export const updateCnaeFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  code: z.string({ required_error }),
  title: z.string({ required_error })
});

export const updateShareCapitalFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  amount: z.string({ required_error }),
  shareCapitalType: z.object(
    {
      id: z.nativeEnum(EShareCapitalType),
      label: z.string()
    },
    { required_error, invalid_type_error: required_error }
  ),
  holdedStock: z.string({ required_error }),
  stock: z.string({ required_error })
});

export const updateLicenseFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  expiredAt: z.string({ required_error }),
  license: z.string({ required_error })
});

export const updateManagementFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  profile: z.object(
    { id: z.nativeEnum(EManagementProfiles), label: z.string() },
    { required_error }
  ),
  name: z.string({ required_error }),
  initialAt: z.string({ required_error }).optional(),
  endAt: z.string({ required_error }).optional()
});

export const updateBranchFormSchema = z.object({
  operatedAt: z.string({ required_error }),
  streetAddress: z.string({ required_error }).optional(),
  addressAddictions: z.string({ required_error }).optional(),
  city: z
    .object(
      { id: z.string(), label: z.string() },
      { required_error, invalid_type_error: required_error }
    )
    .optional(),
  state: z
    .object(
      { id: z.string(), label: z.string() },
      { required_error, invalid_type_error: required_error }
    )
    .optional(),
  zipCode: z.string({ required_error }).optional(),
  purpose: z.string({ required_error }).optional()
});
