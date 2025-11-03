import { api } from './api';

export const getCountries = async () => {
  const response = await api.get('/countries');

  return response.data;
};

export const getStatesByCountry = async (countryId: string) => {
  const response = await api.get(`/countries/${countryId}/states`);

  return response.data;
};

export const getStates = async () => {
  const response = await api.get('/states');

  return response.data;
};

export const getCitiesByState = async (stateId: string) => {
  const response = await api.get(`/states/${stateId}/cities`);

  return response.data;
};

export const getCities = async () => {
  const response =
    await api.get<{ id: string; name: string; state: { id: string; name: string } }[]>('/cities');

  return response.data;
};
