'use client';

import { logout } from '@/services';
import { deleteCookie, getCookie } from 'cookies-next';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useIdleTimer } from 'react-idle-timer';
import { toast } from 'react-toastify';

export function IdleTimer({ children }) {
  const pathname = usePathname();

  const router = useRouter();

  const TIMER_MINUTES = 30;

  const [state, setState] = useState<boolean>(
    Boolean(pathname !== '/auth/login') ||
      Boolean(pathname !== '/privacy/policy') ||
      Boolean(pathname !== '/privacy/terms')
  );
  const [_remaining, setRemaining] = useState<number>(0);

  const onIdle = async () => {
    const token = getCookie('@A2_TOKEN');

    try {
      await logout(token);
      router.replace('/auth/login');
    } catch {
      toast.error('Erro ao fazer logout');
    } finally {
      deleteCookie('@A2_TOKEN');
      deleteCookie('@A2_REFRESH_TOKEN');
    }
  };

  const onActive = () => {
    setState(true);
  };

  const { getRemainingTime } = useIdleTimer({
    onIdle,
    onActive,
    timeout: TIMER_MINUTES * 60 * 1000,
    startOnMount: pathname !== '/',
    throttle: 1000
  });

  useEffect(() => {
    if (!state) router.push('/');

    const interval = setInterval(() => {
      setRemaining(Math.ceil(getRemainingTime() / 1000));
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  });

  return children;
}
