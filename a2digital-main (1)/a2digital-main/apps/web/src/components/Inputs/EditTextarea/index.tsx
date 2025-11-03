import { Box, InputBase } from '@mui/material';
import type { GridRenderEditCellParams } from '@mui/x-data-grid';
import React from 'react';

export function EditTextarea(props: GridRenderEditCellParams<any>) {
  const { id, field, value, api } = props;
  const [valueState, setValueState] = React.useState(value);
  const handleChange = React.useCallback(
    (event) => {
      const newValue = event.target.value;
      setValueState(newValue);
      api.setEditCellValue({ id, field, value: newValue }, event);
    },
    [api, field, id]
  );

  return (
    <Box width="100%">
      <InputBase
        multiline={true}
        rows={4}
        value={valueState}
        sx={{ width: '100%' }}
        onChange={handleChange}
        style={{
          fontSize: '1.4rem',
          padding: '5px',
          fontWeight: '400',
          fontFamily: 'var(--font-roboto)'
        }}
      />
    </Box>
  );
}
