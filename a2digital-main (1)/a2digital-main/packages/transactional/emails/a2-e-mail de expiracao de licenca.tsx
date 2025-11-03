import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Preview,
  Section,
  Tailwind,
  Text
} from '@react-email/components';
interface A2LicenseExpirationEmailProps {
  companyName: string;
  expirationDays: number;
}

export const A2LicenseExpirationEmail = ({
  companyName = 'PRTE Inc. Company Name',
  expirationDays = 10
}: A2LicenseExpirationEmailProps) => (
  <Html>
    <Head />
    <Preview>{`Licença do cliente ${companyName} expira em breve!`}</Preview>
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

          <Text className="text-[16px] leading-[1.5] mt-4 text-center" style={{ color: '#333333' }}>
            A licença do cliente <strong>{companyName}</strong> irá expirar no dia{' '}
            <strong>{expirationDays}</strong>. É importante tomar as medidas necessárias para
            garantir a renovação em tempo hábil.
          </Text>

          <Text className="text-[16px] leading-[1.5] mt-4 text-center" style={{ color: '#333333' }}>
            Por favor, entre em contato com o cliente para assegurar que não haja interrupções nos
            serviços.
          </Text>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);

export default A2LicenseExpirationEmail;
