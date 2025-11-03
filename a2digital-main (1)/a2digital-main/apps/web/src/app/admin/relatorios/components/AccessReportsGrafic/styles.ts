import styled from 'styled-components';

export const Container = styled.div`
  flex: 1 1 calc(50% - 70px);

  height: 300px;

  margin: 25px 0;

  padding: 24px 24px 40px;

  border-radius: 16px;
  background: var(--White, #fff);

  @media (max-width: 1024px) {
    flex: 1 1 calc(100% - 70px);

    margin: 0;
  }

  @media (max-width: 768px) {
    flex: 1 1 calc(100% - 16px);
    margin: 0;

    padding: 12px;
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;

  @media (max-width: 1024px) {
    margin-bottom: 14px;
  }

  @media (max-width: 768px) {
    margin-bottom: 12px;
  }
`;

export const Title = styled.p`
  color: var(--Black, #131313);
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.2px;

  @media (max-width: 1024px) {
    font-size: 18px;
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const ContainerFilter = styled.div<{ $show: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  position: relative;
  user-select: none;
  border: 1px solid black;

  border-bottom: ${(props) => (props.$show ? 'none' : '')};
  padding: ${(props) => (props.$show ? '0 20px' : '8px 20px')};
  border-radius: ${(props) => (props.$show ? '10px 10px 0 0' : '10px')};

  width: 90px;
`;

export const FilterTitle = styled.p`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-right: -15px;
  color: var(--Dark-Gray, #454545);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.3px;

  @media (max-width: 1024px) {
    font-size: 12px;
  }

  @media (max-width: 768px) {
    font-size: 10px;
  }
`;

export const FilterModal = styled.div<{ $show: boolean }>`
  position: absolute;
  top: 100%;
  left: 0;
  width: 70px;
  background-color: white;
  opacity: 1;
  z-index: 11;
  border: 1px solid black;
  border-top: none;
  border-radius: ${(props) => (props.$show ? '0 0 8px 8px' : '8px')};
  padding: 10px 20px;
  margin-left: -1px;

  max-height: ${({ $show }) => ($show ? '190px' : '0')};
  overflow-y: auto;

  transition: max-height 0.3s ease;

  opacity: ${({ $show }) => ($show ? '1' : '0')};
  visibility: ${({ $show }) => ($show ? 'visible' : 'hidden')};

  scroll-behavior: smooth;

  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #667085;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: #888;
  }

  &::-webkit-scrollbar-track {
    background-color: #888;
  }
`;

export const ModalItem = styled.div`
  color: #667085;
  text-align: center;
  font-family: var(--font-roboto);
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.3px;

  &:hover {
    color: #1d1b20;
  }

  padding: 3px 0;
`;

export const ArrowIcon = styled.div<{ $show: boolean }>``;
