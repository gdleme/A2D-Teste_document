import axios from 'axios';
import { getCookie } from 'cookies-next';
import { redirect } from 'next/navigation';

const baseURL = process.env.NEXT_PUBLIC_API_URL;
const isServer = typeof window === 'undefined';

export const api = axios.create({ baseURL });

api.interceptors.request.use(async (config) => {
  if (isServer) {
    const { cookies } = await import('next/headers');
    const token = cookies().get('@A2_TOKEN')?.value;

    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
  } else {
    const token = getCookie('@A2_TOKEN');

    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      redirect('/auth/login');
    }

    return Promise.reject(error);
  }
);
