import styled from 'styled-components';

export const Title = styled.p`
  color: #667085;
  font-family: var(--font-roboto);
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  margin-bottom: 10px;
`;

export const Description = styled.p`
  color: #667085;
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 300;
  line-height: 24px;
`;

export const ContainerCountList = styled.div`
  display: flex;
  padding: 5px 10px;
  align-items: center;
  gap: 10px;
  width: fit-content;
  border-radius: 6px;
  background: rgba(240, 128, 25, 0.05);

  color: var(--Dark-Gray, #454545);
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 14px;

  margin-top: 10px;
`;
