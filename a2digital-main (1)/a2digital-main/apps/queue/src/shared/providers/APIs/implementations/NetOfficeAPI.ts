/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@nestjs/common';
import axios, { type AxiosInstance } from 'axios';
import type { IApiProvider, IApiProviderResponse, IRequestOptions } from '../models/IApiProvider';

@Injectable()
export class NetOfficeAPI implements IApiProvider {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.API_NET_OFFICE,
      headers: { token: process.env.TOKEN_NET_OFFICE }
    });
  }

  public async get<T>(
    resource: string,
    options?: IRequestOptions
  ): Promise<IApiProviderResponse<T>> {
    try {
      const response = await this.api.get(resource, { params: { ...options?.queryParams } });

      if (response.data?.error === 'nao autorizado ') {
        return {
          body: {} as T,
          statusCode: 401,
          error: response.data.error
        };
      }

      return {
        body: response.data,
        statusCode: response.status,
        error: null
      };
    } catch (error: any) {
      return {
        body: {} as T,
        statusCode: error.response?.data.status,
        error: error.response?.data.error
      };
    }
  }

  public async post<T>(resource: string, body: unknown): Promise<IApiProviderResponse<T>> {
    try {
      const response = await this.api.post(resource, body);

      return {
        statusCode: response.status,
        body: response.data,
        error: null
      };
    } catch (error: any) {
      return {
        statusCode: error.response.data.status,
        body: {} as T,
        error: error.response.data.error
      };
    }
  }
}
