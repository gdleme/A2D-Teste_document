-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'ADMINISTRADOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'CONSELHEIRO_DE_ADMINISTRACAO';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'PRESIDENTE';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'PROCURADOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SECERTARIO';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIEDADE_CONSORCIADA';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIEDADE_FILIADA';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_CAPITALISTA';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_COMANDITADO';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_COMANDITARIO';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_DE_INDUSTRIA';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_GERENTE';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_INCAPAZ';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_MENOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_OSTENSIVO';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'TESOUREIRO';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_PESSOA_JURIDICA_DOMICILIADO_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_PESSOA_JURIDICA_DOMICILIADO_BRASIL';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_PESSOA_FISICA_RESIDENTE_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_PESSOA_FISICA_RESIDENTE_BRASIL';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_COM_CAPITAL';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_SEM_CAPITAL';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'FUNDADOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_COMANDITADO_RESIDENTE_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_COMANDITARIO_PESSOA_FISICA_DOMICILIADO_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_COMANDITARIO_PESSOA_JURIDICA_DOMICILIADO_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'SOCIO_COMANDITARIO_INCAPAZ';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'PRODUTOR_RURAL';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'COTAS_TESOURARIA';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'TITULAR_PESSOA_FISICA_RESIDENTE_OU_DOMICILIADO_BRASIL';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'TITULAR_PESSOA_FISICA_RESIDENTE_OU_DOMICILIADO_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'TITULAR_PESSOA_FISICA_INCAPAZ_OU_RELATIVAMENTE_INCAPAZ';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'TITULAR_PESSOA_FISICA_MENOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'ADMINISTRADOR_RESIDENTE_OU_DOMICILIADO_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'CONSELHEIRO_DE_ADMINISTRACAO_RESIDENTE_OU_DOMICILIADO_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'DIRETOR_RESIDENTE_OU_DOMICILIADO_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'PRESIDENTE_RESIDENTE_OU_DOMICILIADO_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'FUNDADOR_RESIDENTE_OU_DOMICILIADO_EXTERIOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'PROTETOR';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'VICE_PRESIDENTE';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'TITULAR_PESSOA_JURIDICA_DOMICILIADA_BRASIL';
ALTER TYPE "GovernanceAdministratorProfile" ADD VALUE 'TITULAR_PESSOA_JURIDICA_DOMICILIADA_EXTERIOR';
