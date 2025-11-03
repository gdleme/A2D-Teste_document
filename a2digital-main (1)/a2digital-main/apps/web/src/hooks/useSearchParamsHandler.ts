import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

type NavigateOptions = {
  scroll?: boolean;
  replace?: boolean;
  shallow?: boolean;
  prefetch?: boolean;
};

export function useSearchParamsHandler() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (params: object) => {
      const queryString = new URLSearchParams(searchParams.toString());

      for (const [name, value] of Object.entries(params)) {
        if (value) {
          queryString.set(name, value);
        } else {
          queryString.delete(name);
        }
      }
      return queryString.toString();
    },
    [searchParams]
  );

  const updateSearchParams = useCallback(
    (params: object, options?: NavigateOptions) => {
      const newQueryString = createQueryString(params);
      router.push(`${pathname}?${newQueryString}`, options);
    },
    [createQueryString, pathname, router]
  );

  const removeSearchParam = (name: string, options?: NavigateOptions) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(name);
    router.push(`${pathname}?${params.toString()}`, options);
  };

  return { updateSearchParams, removeSearchParam };
}
