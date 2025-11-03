import { api } from './api';

export const login = async (email: string): Promise<string> => {
  try {
    const response = await api.post('/auth/login', { email });

    return response.data;
  } catch (error) {
    switch (error.response?.status) {
      case 404:
        throw new Error('Não conseguimos localizar um usuário com o endereço de e-mail fornecido.');
      default:
        throw new Error('Ocorreu um erro ao tentar logar o usuário.');
    }
  }
};

export const authenticate = async (token: string): Promise<{ token: string }> => {
  try {
    const response = await api.post(`/auth/authenticate?token=Bearer ${token}`);

    return response.data;
  } catch (error) {
    switch (error.response?.status) {
      case 401:
        throw new Error('Falha na autenticação.');

      case 404:
        throw new Error('Falha na autenticação.');

      default:
        throw new Error('Ocorreu um erro ao autenticar o usuário.');
    }
  }
};

export const logout = async (token: string): Promise<void> => {
  await api
    .post('/auth/disconnect', { token }, { headers: { Authorization: `Bearer ${token}` } })
    .then(() => window.location.replace('/auth/login'));
};
