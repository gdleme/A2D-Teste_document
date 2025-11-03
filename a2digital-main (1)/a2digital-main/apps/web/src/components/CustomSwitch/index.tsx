import React from 'react';

import * as Styled from './styles';

interface CustomSwitchProps {
  value: boolean;
  onChange: () => void;
}

export function CustomSwitch({ onChange, value }: CustomSwitchProps) {
  return (
    <Styled.Container onClick={onChange}>
      <div className={value ? 'switch-on-container' : 'switch-off-container'}>
        <div className={value ? 'dot-on' : 'dot-off'} />
      </div>
    </Styled.Container>
  );
}
