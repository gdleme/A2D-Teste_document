import { fontSize, heightPixel, widthPixel } from '@/utils';
import styled from 'styled-components';

export const Container = styled.div`
  background-color: rgba(0, 0, 0, 0.5);
  position: fixed;
  width: 100%;
  height: 100%;
  z-index: 2000;
`;

export const ContainerModal = styled.div`
  width: ${widthPixel(600)};
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  background-color: #ffffff;
  box-shadow: 0px 0px 18px 0px rgba(0, 0, 0, 0.75);
  border-radius: 16px;
  padding: 2.4rem;
  flex-direction: column;
  align-items: center;
`;

export const Title = styled.p`
  color: var(--neutral-30);
  text-align: center;
  font-size: 2.8rem;
  font-style: normal;
  font-weight: 400;
  line-height: 36px;
  margin: 1.6rem 0;
`;

export const Description = styled.p`
  font-size: 1.6rem;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  color: #1d1b20;
`;

export const ContainerButtons = styled.div`
  display: flex;
  gap: 4rem;
  margin-top: 1.6rem;
`;

export const DataUser = styled.div``;

export const Data = styled.p`
  font-size: 1.4rem;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  color: var(--neutral-30);
`;

export const Departaments = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
`;

export const Close = styled.p`
  position: absolute;
  font-size: ${fontSize(18)};
  right: ${widthPixel(16)};
  top: ${heightPixel(16)};
  font-weight: 500;
  cursor: pointer;
  &:hover {
    opacity: 0.1;
  }
`;
