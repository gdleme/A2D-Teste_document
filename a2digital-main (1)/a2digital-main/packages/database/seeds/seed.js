/* eslint-disable @typescript-eslint/no-var-requires */
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { PrismaClient, UserTypes, Roles, ProjectStatus } = require('@prisma/client');
const axios = require('axios');

const prisma = new PrismaClient();

function formatRegexAccents(data) {
  return data
    .replace(/[aáàäâã]/gi, 'a')
    .replace(/[eéëèêẽ]/gi, 'e')
    .replace(/[iíïìĩî]/gi, 'i')
    .replace(/[oóöòõô]/gi, 'o')
    .replace(/[uüúùũû]/gi, 'u')
    .replace(/[cç]/gi, 'c')
    .replace(/[nñ]/gi, 'n');
}

async function seed() {
  const currentDate = new Date();
  const futureDate = new Date(currentDate);
  futureDate.setDate(currentDate.getDate() + 1);

  try {
    await prisma.$transaction(async (prisma) => {
      await prisma.country.create({
        data: {
          name: 'BRASIL',
          states: {
            create: {
              name: 'SP',
              cities: {
                create: {
                  name: 'SAO PAULO'
                }
              }
            }
          }
        }
      });

      // Inserir empresas
      const company = await prisma.company.create({
        data: {
          externalId: '123456',
          name: 'Acme Inc',
          document: '123-456-789'
        }
      });

      const companyA2 = await prisma.company.create({
        data: {
          externalId: '654321',
          name: 'A2 Inc',
          document: '987-654-321'
        }
      });

      // Inserir departamentos das empresas
      const companyDepartment = await prisma.companyDepartment.create({
        data: {
          companyId: company.id,
          title: 'marketing',
          description: 'marketing department'
        }
      });

      const companyDepartmentA2 = await prisma.companyDepartment.create({
        data: {
          companyId: companyA2.id,
          title: 'administration',
          description: 'administration department'
        }
      });

      // Inserir um usuário
      const user = await prisma.user.create({
        data: {
          type: UserTypes.A2,
          name: 'Anne Evans',
          email: 'anne.evans@example.com',
          companyId: company.id,
          role: Roles.ADMIN
        }
      });

      const userA2 = await prisma.user.create({
        data: {
          type: UserTypes.A2,
          name: 'Will Son',
          email: 'will.son@example.com',
          companyId: company.id,
          role: Roles.ADMIN
        }
      });

      // Inserir usuários em departamentos
      await prisma.userDepartment.create({
        data: {
          userId: user.id,
          companyDepartmentId: companyDepartment.id
        }
      });

      await prisma.userDepartment.create({
        data: {
          userId: userA2.id,
          companyDepartmentId: companyDepartmentA2.id
        }
      });

      // Inserir projetos
      const project = await prisma.project.create({
        data: {
          externalId: 'proj1',
          title: 'project 1',
          companyId: company.id,
          estimatedAt: futureDate,
          pending: false,
          status: ProjectStatus.OPENING
        }
      });

      // Inserir usuários em projetos
      await prisma.userProject.create({
        data: {
          userId: user.id,
          projectId: project.id,
          role: 'ADMIN'
        }
      });

      // Inserir projeto em departamentos
      await prisma.companyDepartmentProject.create({
        data: {
          companyDepartmentId: companyDepartment.id,
          projectId: project.id
        }
      });

      // Inserir escopos
      const scope = await prisma.scope.create({
        data: {
          externalId: 'scope1',
          title: 'scope 1',
          projectId: project.id
        }
      });

      // Inserir instituição
      const institution = await prisma.institution.create({
        data: {
          title: 'Institution 1'
        }
      });

      // Inserir tarefas
      const task = await prisma.task.create({
        data: {
          externalId: 'task1',
          scopeId: scope.id,
          estimatedAt: new Date(),
          title: 'Task One',
          description: 'task 1',
          status: 'OPEN',
          institutionId: institution.id,
          assignedTo: userA2.id,
          protocol: 'protocol1',
          protocoled: currentDate
        }
      });

      // Inserir documentos
      const document = await prisma.document.create({
        data: {
          url: 'https://document.url'
        }
      });

      // Inserir documentos da task
      await prisma.taskDocument.create({
        data: {
          documentId: document.id,
          title: 'DOCUMENT',
          taskId: task.id
        }
      });

      // Inserir mudanças
      const change = await prisma.change.create({
        data: {
          title: 'Change 1',
          fields: { key: 'value' }
        }
      });

      // Inserir mudanças de entidade
      await prisma.entityChange.create({
        data: {
          companyId: company.id,
          changeId: change.id,
          before: { key: 'value' },
          after: { key: 'new_value' }
        }
      });

      // Inserir banners
      await prisma.banner.create({
        data: {
          title: 'banner 1',
          alt: 'banner Alt Text',
          url: 'https://example.com/banner1.jpg',
          publishedAt: currentDate,
          unpublishedAt: futureDate
        }
      });

      // Inserir notificações
      await prisma.notification.create({
        data: {
          title: 'Notification 1',
          content: 'notification content',
          destination: 'contato@prte.com.br'
        }
      });

      const country = await prisma.country.findFirst({ where: { name: 'BRASIL' } });

      if (!country) return;

      const existingStates = await prisma.state.findMany({ where: { countryId: country.id } });
      const existingStateSet = new Set(existingStates.map((state) => state.name));

      const states = await axios
        .get('https://brasilapi.com.br/api/ibge/uf/v1/')
        .then((response) => response.data.filter((state) => !existingStateSet.has(state.sigla)));

      if (states.length > 0) {
        await prisma.state.createMany({
          data: states.map((state) => ({ name: state.sigla, countryId: country.id }))
        });
      }

      const allStates = await prisma.state.findMany({ where: { countryId: country.id } });

      await Promise.all(
        allStates.map(async (state) => {
          const existingCities = await prisma.city.findMany({ where: { stateId: state.id } });
          const existingCitySet = new Set(
            existingCities.map((city) => formatRegexAccents(city.name).toLocaleUpperCase())
          );

          const cities = await axios
            .get(
              `https://brasilapi.com.br/api/ibge/municipios/v1/${state.name}?providers=dados-abertos-br,gov,wikipedia`
            )
            .then((response) =>
              response.data.filter(
                (city) => !existingCitySet.has(formatRegexAccents(city.nome).toLocaleUpperCase())
              )
            );

          if (cities.length > 0) {
            await prisma.city.createMany({
              data: cities.map((city) => ({ name: city.nome, stateId: state.id }))
            });
          }
        })
      );
    });
  } catch (error) {
    console.error('Erro durante o seed: ', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
