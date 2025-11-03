import type { IApiProvider, IApiProviderResponse, IRequestOptions } from '../models/IApiProvider';

export class FakeAxiosProvider implements IApiProvider {
  constructor(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    private body: any,
    private statusCode: number,
    private error: string | null
  ) {}

  public async get<T>(
    resource: string,
    options?: IRequestOptions | undefined
  ): Promise<IApiProviderResponse<T>> {
    console.info({ resource, options });

    return {
      statusCode: this.statusCode,
      body: this.body,
      error: this.error
    };
  }
  public async post<T>(resource: string, body: unknown): Promise<IApiProviderResponse<T>> {
    console.info({ resource, body });

    return { statusCode: this.statusCode, body: this.body, error: this.error };
  }
}
