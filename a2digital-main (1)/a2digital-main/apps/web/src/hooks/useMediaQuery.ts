import { useMediaQuery as useMediaQueryMaterialUi } from '@mui/material';

export function useMediaQuery() {
  return {
    sm: useMediaQueryMaterialUi('(max-width: 	540px)'),
    md: useMediaQueryMaterialUi('(max-width: 	768px)'),
    lg: useMediaQueryMaterialUi('(max-width: 	1024px)'),
    xl: useMediaQueryMaterialUi('(max-width: 	1280px)'),
    xl2: useMediaQueryMaterialUi('(max-width: 1536px)'),
    xl3: useMediaQueryMaterialUi('(max-width: 1760px)'),
    xl4: useMediaQueryMaterialUi('(max-width: 1920px)')
  };
}
