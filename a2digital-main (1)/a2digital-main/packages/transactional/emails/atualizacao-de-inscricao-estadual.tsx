import {
  Body,
  Column,
  Container,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text
} from '@react-email/components';
import type React from 'react';

interface StateRegistrationUpdateProps {
  cnpj: string;
  state: string;
  status: string;
  taxRegime: string;
  legalName: string;
  operatedAt: string;
  companySize: string;
  companyType: string;
  companyName: string;
  stateRegistration: string;
  mainEconomicActivity: string;
  registrationStatusAt: string;
  stateRegistrationType: string;
}

export function StateRegistrationUpdate(props: StateRegistrationUpdateProps) {
  function maskCNPJ(value: string) {
    return value
      ? value
          .replace(/\D/g, '')
          .replace(/^(\d{2})(\d)/, '$1.$2')
          .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
          .replace(/\.(\d{3})(\d)/, '.$1/$2')
          .replace(/(\d{4})(\d)/, '$1-$2')
      : '#';
  }

  return (
    <Html>
      <Body>
        <Preview>Atualização de Inscrição Estadual</Preview>
        <Container style={{ background: 'white', maxWidth: 650 }}>
          <Section>
            <Row>
              <Column align="center">
                <Link href="https://a2solucoesinteligentes.com.br/">
                  <Img
                    width="400"
                    height="170"
                    style={{ objectFit: 'cover' }}
                    src="https://a2digital.blob.core.windows.net/public/logo_a2_digital.png"
                  />
                </Link>
              </Column>
            </Row>
            <Row style={{ margin: '10px 0' }}>
              <Column align="center">
                <Heading style={{ color: '#ec7100' }}>
                  Atualização de {props.stateRegistration ?? '#'}
                </Heading>
              </Column>
            </Row>

            <Row>
              <Column style={{ background: '#ec7100', padding: '2% 4%' }}>
                <Text style={{ fontSize: 14, fontWeight: 'bold', margin: 0, color: 'white' }}>
                  Cliente: <span style={{ fontWeight: '400' }}>{props.companyName ?? '#'}</span>
                </Text>
                <Text style={{ fontSize: 14, fontWeight: 'bold', margin: 0, color: 'white' }}>
                  Razão Social: <span style={{ fontWeight: '400' }}>{props.legalName ?? '#'}</span>
                </Text>
                <Text style={{ fontSize: 14, fontWeight: 'bold', margin: 0, color: 'white' }}>
                  CNPJ: <span style={{ fontWeight: '400' }}>{maskCNPJ(props.cnpj)}</span>
                </Text>
                <Text style={{ fontSize: 14, fontWeight: 'bold', margin: 0, color: 'white' }}>
                  Tipo juridico:{' '}
                  <span style={{ fontWeight: '400' }}>{props.companyType ?? '#'}</span>
                </Text>
                <Text style={{ fontSize: 14, fontWeight: 'bold', margin: 0, color: 'white' }}>
                  Estado: <span style={{ fontWeight: '400' }}>{props.state ?? '#'}</span>
                </Text>
              </Column>
            </Row>

            <Row style={{ margin: '10px 0' }}>
              <Column align="center">
                <Heading style={{ color: '#ec7100', fontSize: '1.5rem' }}>
                  Identificamos uma alteração na sua Inscrição Estadual
                </Heading>
              </Column>
            </Row>
          </Section>

          <Section style={{ padding: '10px 0' }}>
            <Row>
              <Column style={{ width: '48%' }}>
                <Text style={label}>Número da Inscrição Estadual</Text>
                <Text style={textInput}>{props?.stateRegistration ?? '#'}</Text>
              </Column>
              <Column style={{ width: 20 }} />
              <Column style={{ width: '48%' }}>
                <Text style={{ ...label, color: '#FF3700' }}>Situação Cadastral</Text>
                <Text style={{ ...textInput, color: '#FF3700' }}>{props?.status ?? '#'}</Text>
              </Column>
            </Row>

            <Row style={{ marginTop: 10 }}>
              <Column style={{ width: '48%' }}>
                <Text style={label}>Data do Inicio da Atividade</Text>
                <Text style={textInput}>{props?.operatedAt ?? '#'}</Text>
              </Column>
              <Column style={{ width: 20 }} />
              <Column style={{ width: '48%' }}>
                <Text style={label}>Data da Situação Cadastral</Text>
                <Text style={textInput}>{props?.registrationStatusAt ?? '#'}</Text>
              </Column>
            </Row>

            <Row style={{ marginTop: 10 }}>
              <Column>
                <Text style={label}>Porte</Text>
                <Text style={textInput}>{props?.companySize ?? '#'}</Text>
              </Column>
            </Row>
            <Row style={{ marginTop: 10 }}>
              <Column>
                <Text style={label}>Tipo de Inscrição Estadual</Text>
                <Text style={textInput}>
                  {props?.stateRegistrationType
                    ? props.stateRegistrationType.length === 0
                      ? '#'
                      : props.stateRegistrationType
                    : '#'}
                </Text>
              </Column>
            </Row>
            <Row style={{ marginTop: 10 }}>
              <Column>
                <Text style={label}>Regime de Tributação</Text>
                <Text style={textInput}>{props?.taxRegime ?? '#'}</Text>
              </Column>
            </Row>

            <Row style={{ marginTop: 10 }}>
              <Column>
                <Text style={label}>Atividade Principal</Text>
                <Text style={{ ...textInput, textAlign: 'justify' }}>
                  {props?.mainEconomicActivity ?? '#'}
                </Text>
              </Column>
            </Row>
          </Section>

          <Section style={{ margin: '40px 0 40px' }}>
            <Row>
              <Column valign="top" style={{ width: '50%' }}>
                <Text style={{ ...socialTitle, marginTop: 0 }}>Precisa de ajuda?</Text>
                <Row>
                  <Column style={{ width: 30 }}>
                    <Img src="https://a2digital.blob.core.windows.net/public/Whatsapp.png" />
                  </Column>
                  <Column>
                    <Link style={socialLink} href="https://wa.me/5511000000000">
                      (11) 00000 - 0000
                    </Link>
                  </Column>
                </Row>
                <Row style={{ marginTop: 9 }}>
                  <Column style={{ width: 30 }}>
                    <Img src="https://a2digital.blob.core.windows.net/public/Email.png" />
                  </Column>
                  <Column>
                    <Link style={socialLink} href="mailto:propostas@a2solucoesinteligentes.com.br">
                      propostas@a2solucoesinteligentes.com.br
                    </Link>
                  </Column>
                </Row>
                <Text style={{ ...socialTitle, marginTop: '7rem' }}>Nos acompanhe! 👇</Text>
                <Row>
                  <Column>
                    <Row>
                      <Column style={{ width: 30 }}>
                        <Img src="https://a2digital.blob.core.windows.net/public/Website.png" />
                      </Column>
                      <Column>
                        <Link href="https://a2solucoesinteligentes.com.br/" style={socialLink}>
                          Website
                        </Link>
                      </Column>
                    </Row>
                  </Column>
                  <Column>
                    <Row>
                      <Column style={{ width: 30 }}>
                        <Img src="https://a2digital.blob.core.windows.net/public/Linkedin.png" />
                      </Column>
                      <Column>
                        <Link
                          href="https://www.linkedin.com/company/a2-s-i-assessoria-empresaria-ltda-epp/"
                          style={socialLink}
                        >
                          LinkedIn
                        </Link>
                      </Column>
                    </Row>
                  </Column>
                  <Column>
                    <Row>
                      <Column style={{ width: 30 }}>
                        <Img src="https://a2digital.blob.core.windows.net/public/Instagram.png" />
                      </Column>
                      <Column>
                        <Link
                          href="https://www.instagram.com/grupoa2solucoesinteligentes/"
                          style={socialLink}
                        >
                          Instagram
                        </Link>
                      </Column>
                    </Row>
                  </Column>
                </Row>
              </Column>

              <Column style={{ width: '50%' }}>
                <Section style={{ textAlign: 'right' }}>
                  <strong style={info}>São Paulo</strong>
                </Section>
                <Section style={{ textAlign: 'right' }}>
                  <strong style={info}>+55 11 5464 6800</strong>
                </Section>
                <Section style={{ textAlign: 'right' }}>
                  <strong style={info}>Avenida Paulista, 1.912 – 8º andar</strong>
                </Section>
                <Section style={{ textAlign: 'right' }}>
                  <strong style={info}>Cep: 01310-200 – São Paulo/SP, Brasil</strong>
                </Section>
                <Section style={{ textAlign: 'right', marginTop: '1rem' }}>
                  <strong style={info}>Barueri</strong>
                </Section>
                <Section style={{ textAlign: 'right' }}>
                  <strong style={info}>+55 11 5464 6800</strong>
                </Section>
                <Section style={{ textAlign: 'right' }}>
                  <strong style={info}>Alameda Rio Negro, 500, Conjunto 10 – Sala A</strong>
                </Section>
                <Section style={{ textAlign: 'right' }}>
                  <strong style={info}>Cep: 06454-000 – Barueri/SP, Brasil</strong>
                </Section>
                <Section style={{ textAlign: 'right', marginTop: '1rem' }}>
                  <strong style={info}>Rio de Janeiro</strong>
                </Section>
                <Section style={{ textAlign: 'right' }}>
                  <strong style={info}>+55 21 3514 5990</strong>
                </Section>
                <Section style={{ textAlign: 'right' }}>
                  <strong style={info}>Avenida Almirante Barroso, 81 – 31º andar,</strong>
                </Section>
                <Section style={{ textAlign: 'right' }}>
                  <strong style={info}>
                    Sala: 31A102 – 20031-004 – Rio de Janeiro/RJ – Brasil
                  </strong>
                </Section>
              </Column>
            </Row>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const label: React.CSSProperties = {
  fontFamily: 'Roboto',
  fontSize: 14,
  fontWeight: 700,
  color: '#667085',
  background: 'white',
  padding: '0 6px',
  margin: 0
};

const textInput: React.CSSProperties = {
  padding: '12px 0px 8px 16px',
  fontFamily: 'Roboto',
  fontSize: 14,
  margin: '0 auto',
  color: '#4D4542'
};

const socialTitle: React.CSSProperties = {
  fontSize: 20,
  color: '#EC7100',
  fontFamily: 'Roboto',
  fontWeight: 'bold'
};

const socialLink: React.CSSProperties = {
  color: '#535353',
  fontSize: 12,
  fontFamily: 'Roboto',
  fontWeight: 400
};

const info: React.CSSProperties = {
  color: '#909090',
  fontSize: 10,
  fontWeight: 400,
  lineHeight: 1.5,
  fontFamily: 'Roboto',
  textAlign: 'right'
};

export default StateRegistrationUpdate;
