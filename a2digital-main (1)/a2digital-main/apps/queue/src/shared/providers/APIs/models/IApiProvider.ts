export interface IApiProviderResponse<T> {
  statusCode: number;
  body: T;
  error: string | null;
}

export interface IRequestOptions {
  queryParams?: Record<string, unknown>;
}

export interface IApiProvider {
  post<T>(resource: string, body: unknown): Promise<IApiProviderResponse<T>>;
  get<T>(resource: string, options?: IRequestOptions): Promise<IApiProviderResponse<T>>;
}
