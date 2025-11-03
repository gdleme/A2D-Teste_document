import { Roboto } from 'next/font/google';

import { GlobalProvider } from '../providers';

import type { PropsWithChildren } from 'react';

const roboto = Roboto({ weight: ['300', '400', '500', '700'], subsets: ['latin'] });
export default function RootPage({ children }: PropsWithChildren) {
  return (
    // biome-ignore lint/a11y/useValidLang: <explanation>
    <html lang="pt-br">
      <head>
        <title>A2 Digital</title>
      </head>

      <body className={roboto.className}>
        <GlobalProvider>
          {/* <IdleTimer> */}
          {children}
          {/* </IdleTimer> */}
        </GlobalProvider>
      </body>
    </html>
  );
}
