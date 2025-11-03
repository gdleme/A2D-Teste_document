import styled from 'styled-components';

export const PrependComponent = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;

  div:nth-child(1) {
    width: 200px;
    @media (max-width: 768px) {
      width: 100%;
    }
  }

  .institution {
    div:nth-child(1) {
      width: 250px;
      @media (max-width: 768px) {
        width: 100% !important;
      }
    }
    @media (max-width: 768px) {
      width: 100% !important;
    }
  }

  .date {
    @media (max-width: 768px) {
      width: 100% !important;
    }
  }
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const InputDate = styled.input`
  width: 150px;
  display: flex;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: 8px;
  border: 2px solid #d0d5dd;
  background: #fff;

  font-family: var(--font-roboto);
  font-size: 14px !important;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
  :placeholder {
    color: #aaaaaa;
  }

  &:hover {
    border: 2px solid var(--primary) !important;
  }

  &:focus {
    border: 2px solid var(--primary) !important;
    outline: none;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;
