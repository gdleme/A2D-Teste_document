import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text
} from '@react-email/components';

interface TimNewRequestForProposalProps {
  kit: string;
  number: string;
  fullName: string;
  company: string;
  document: string;
  email: string;
  state: string;
  city: string;
  createdAt: string;
  attachment: string;
  services: string[];
}

export const TimNewRequestForProposal = ({
  kit = 'Teste 001',
  fullName = 'Teste User',
  company = 'Empresa Teste',
  document = '17.517.998/0001-07',
  email = 'teste@teste.com',
  state = 'SP',
  city = 'São Paulo',
  number = '123567',
  attachment = 'Não informado',
  services = ['Serviço 01', 'Serviço 02', 'Serviço 03'],
  createdAt = `${String(new Date().getDate()).padStart(2, '0')}/${String(new Date().getMonth() + 1).padStart(2, '0')}/${new Date().getFullYear()}`
}: TimNewRequestForProposalProps) => {
  return (
    <Html>
      <Head />
      <Preview>Tim - Nova solicitação de proposta - Cliente</Preview>
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans">
          <Container
            className="max-w-[600px] mx-auto p-4 border border-solid border-[#eaeaea] rounded my-[40px]"
            style={{ color: '#666666' }}
          >
            <Section style={{ textAlign: 'center' }} className="my-8">
              <Img
                src="https://a2digital.blob.core.windows.net/public/logo_grupo_a2.png"
                alt="logo"
                className="w-[180px] h-[50px]"
                width="180"
                height="50"
                style={{ display: 'block', margin: '0 auto' }}
              />
            </Section>

            <Img
              width="100%"
              height="207"
              src="https://a2digital.blob.core.windows.net/public/pessoas_assinando.png"
            />

            <Text className="text-[18px] text-center font-bold mt-4 " style={{ color: '#FF7A00' }}>
              Nova solicitação de proposta
            </Text>

            <Text className="text-[16px] font-bold text-white mt-4">
              # TIM {createdAt} {number}
            </Text>

            <Text className="text-[14px] font-normal leading-[8px]">
              Nome do cliente: {fullName}
            </Text>

            <Text className="text-[14px] font-normal leading-[8px]">
              Nome da empresa: {company}
            </Text>

            <Text className="text-[14px] font-normal leading-[8px]">CNPJ: {document}</Text>

            <Text className="text-[14px] font-normal leading-[8px]">
              E-mail solicitante: {email}
            </Text>

            <Text className="text-[14px] font-normal leading-[8px]">Estado: {state}</Text>

            <Text className="text-[14px] font-normal leading-[8px]">Cidade: {city}</Text>

            <Section className="border border-solid border-[#eaeaea] rounded px-2 my-8">
              <Text className="text-[16px] font-normal leading-[10px]">Escopo: {kit}</Text>

              <Text className="text-[16px] font-bold leading-[10px]">Serviços:</Text>

              <Row>
                {services.map((service, index) => (
                  <Text
                    key={service + '-' + index}
                    className="pl-[20px] text-[14px] font-normal leading-[15px]"
                  >
                    &#9679; {service}
                  </Text>
                ))}
              </Row>
            </Section>

            <Text className="text-[14px] font-normal leading-[8px]">
              Arquivo anexado: {attachment}
            </Text>

            <Text className="text-[16px] text-bold leading-[1.5] mt-4">
              Agradecemos seu interesse em nossos produtos/serviços e por solicitar a proposta. Em
              breve, nosso time de vendas entrará em contato para fornecer todas as informações
              necessárias que atendam às suas necessidades. Estamos ansiosos para trabalhar juntos e
              encontrar a melhor solução para você.
            </Text>

            <Text
              className="text-[16px] text-center font-bold leading-[10px]"
              style={{ marginTop: 40 }}
            >
              <Link
                href="mailto:propostas@a2solucoesinteligentes.com.br"
                style={{ color: '#666666' }}
              >
                propostas@a2solucoesinteligentes.com.br
              </Link>
            </Text>

            <Text className="text-[16px] text-center font-bold leading-[10px]">
              <Link href="https://a2solucoesinteligentes.com.br" style={{ color: '#666666' }}>
                https://a2solucoesinteligentes.com.br
              </Link>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default TimNewRequestForProposal;
