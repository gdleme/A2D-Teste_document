import { Body, Container, Heading, Html, Text } from '@react-email/components';

interface ReportsTemplateProps {
  name?: string;
  message?: string;
}

export function ReportsTemplate({ name = 'John Doe', message = '' }: ReportsTemplateProps) {
  return (
    <Html>
      <Body style={{ backgroundColor: '#f9f9f9', padding: '20px' }}>
        <Container style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '6px' }}>
          <Heading style={{ fontSize: '20px', marginBottom: '16px' }}>
            Relatório gerado com sucesso
          </Heading>

          <Text style={{ fontSize: '14px', lineHeight: '24px' }}>
            Olá <strong>{name}</strong>,<br />
            {message}
            {message && <br />}
            Seu relatório automático foi gerado com sucesso e está em anexo neste e-mail.
          </Text>

          <Text style={{ fontSize: '14px', lineHeight: '24px', marginTop: '16px' }}>
            Atenciosamente,
            <br />
            <span style={{ fontWeight: 'bold' }}>A2 Soluções Inteligentes.</span>
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

export default ReportsTemplate;
