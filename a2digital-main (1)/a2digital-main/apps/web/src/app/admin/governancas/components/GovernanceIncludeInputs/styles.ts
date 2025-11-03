import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;

  @media (max-width: 768px) {
    .governance-text-field {
      width: 100%;
      flex: none !important;
      min-width: 100%;
    }

    .autocomplete-input {
      min-width: 100%;
      width: 100%;
    }
  }
`;
