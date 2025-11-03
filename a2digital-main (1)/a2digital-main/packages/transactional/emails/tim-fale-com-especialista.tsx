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

interface Props {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  state: string;
  type: 'PHONE' | 'WHATSAPP';
}

export function TimContactForm({
  firstName = 'Teste',
  lastName = 'Teste',
  email = 'teste@teste.com',
  phone = '(11) 91234-5678',
  state = 'SP',
  type = 'PHONE'
}: Props) {
  const formattedPhone = phone.replace(/\D/g, '');
  const whatsappLink = `https://wa.me/${formattedPhone}`;
  const phoneLink = `tel:+55${formattedPhone}`;

  return (
    <Html>
      <Head />
      <Preview>Tim - Fale com um especialista</Preview>
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans">
          <Container
            className="max-w-[600px] mx-auto p-4 border border-solid border-[#eaeaea] rounded my-[40px]"
            style={{ color: '#666666' }}
          >
            <Section style={{ textAlign: 'center' }} className="my-8">
              <Img
                src="https://i.imgur.com/BWo5RwS.png"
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
              src='https://i.imgur.com/HBMQJx6.png" style="width: 724px; height: 207px;"/>'
            />

            <Text className="text-[18px] text-center font-bold mt-4" style={{ color: '#FF7A00' }}>
              Fale com um especialista
            </Text>

            <Text className="text-[14px] font-normal leading-[8px]">
              Nome: {firstName} {lastName}
            </Text>
            <Text className="text-[14px] font-normal leading-[8px]">
              E-mail:{' '}
              <a href={`mailto:${email}`} style={{ color: '#FF7A00', textDecoration: 'underline' }}>
                {email}
              </a>
            </Text>
            <Text className="text-[14px] font-normal leading-[8px]">
              Telefone:{' '}
              <a
                href={type === 'WHATSAPP' ? whatsappLink : phoneLink}
                style={{ color: '#FF7A00', textDecoration: 'underline' }}
              >
                {phone}
              </a>
            </Text>
            <Text className="text-[14px] font-normal leading-[8px]">Estado: {state}</Text>
            <Text className="text-[14px] font-normal leading-[8px]">
              Tipo de contato: {type === 'PHONE' ? 'Ligação' : 'Whatsapp'}
            </Text>
            <Container className="h-5" />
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
}

export default TimContactForm;
