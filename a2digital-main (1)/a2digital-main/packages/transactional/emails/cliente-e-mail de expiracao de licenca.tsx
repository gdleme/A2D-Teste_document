/* eslint-disable max-len */
import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Tailwind,
  Text
} from '@react-email/components';

interface CustomerLicenseExpirationEmailProps {
  customerName: string;
  licenseType: string;
  expirationDays: number;
}

export const CustomerLicenseExpirationEmail = ({
  customerName,
  licenseType,
  expirationDays
}: CustomerLicenseExpirationEmailProps) => (
  <Html>
    <Head />
    <Preview>{`Licença ${licenseType} de ${customerName} está prestes a expirar!`}</Preview>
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

          <Text className="text-[18px] text-center font-bold mt-4" style={{ color: '#FF7A00' }}>
            Prezado(a), {customerName},
          </Text>

          <Text className="text-[16px] leading-[1.5] mt-4 text-center" style={{ color: '#333333' }}>
            Gostaríamos de lembrá-lo(a) que sua licença <strong>{licenseType}</strong> irá expirar
            no dia <strong>{expirationDays}</strong>. Recomendamos que realize as devidas renovações
            para evitar interrupções nos serviços.
          </Text>

          <Text className="text-[16px] leading-[1.5] mt-4 text-center" style={{ color: '#333333' }}>
            Caso tenha dúvidas ou precise de assistência, entre em contato conosco:
          </Text>

          <Text
            className="text-[16px] text-center font-bold leading-[10px]"
            style={{ marginTop: 40 }}
          >
            <Link href="mailto:contato@a2solucoesinteligentes.com.br" style={{ color: '#666666' }}>
              contato@a2solucoesinteligentes.com.br
            </Link>
          </Text>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);

export default CustomerLicenseExpirationEmail;
