'use client';

import { ThemeProvider, createTheme } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type React from 'react';
import { ToastContainer } from 'react-toastify';

import { GlobalStyles } from '../styles/GlobalStyles';
import StyledComponentsRegistry from './registry';

import { NotificationsProvider } from '@/contexts/NotificationsContext';
import { AppProgressProvider as ProgressProvider } from '@bprogress/next';
import 'react-toastify/ReactToastify.min.css';
import '../styles/global.css';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

interface GlobalProviderProps {
  children: React.ReactNode;
}

export const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false } }
});

const theme = createTheme({
  breakpoints: { values: { xs: 0, sm: 683, md: 1366, lg: 1536, xl: 1922 } }
});

export function GlobalProvider({ children }: GlobalProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <StyledComponentsRegistry>
          <ProgressProvider
            height="4px"
            color="#EB6209"
            options={{ showSpinner: false }}
            shallowRouting
          >
            <ToastContainer
              closeOnClick={true}
              draggable={true}
              pauseOnHover={true}
              theme="light"
              rtl={false}
              autoClose={5000}
              pauseOnFocusLoss={true}
              newestOnTop={false}
              hideProgressBar={false}
              position="bottom-center"
              style={{ fontSize: '1.6rem', fontFamily: 'Roboto' }}
            />
            <GlobalStyles />
            <NotificationsProvider>{children}</NotificationsProvider>
          </ProgressProvider>
        </StyledComponentsRegistry>

        <ReactQueryDevtools initialIsOpen={false} />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
