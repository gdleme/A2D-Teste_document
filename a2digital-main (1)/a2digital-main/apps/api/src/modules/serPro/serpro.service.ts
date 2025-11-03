import { Injectable, UnauthorizedException } from '@nestjs/common';
import axios, { type AxiosResponse, HttpStatusCode } from 'axios';
import type { Company } from './entities/domain/company';
import type { CompanyDTO } from './entities/dto/company';
import { companyMapper } from './entities/mappers/company';

@Injectable()
export class SerProService {
  async execute(cnpj: string): Promise<Company> {
    const url = `${process.env.SERPRO_API_URL}${process.env.SERPRO_API_PATH}`;

    if (!process.env.SERPRO_ACCESS_TOKEN) {
      process.env.SERPRO_ACCESS_TOKEN = await this.getAccessToken();
    }

    try {
      const { data }: AxiosResponse<CompanyDTO, unknown> = await axios.get(
        `${url}/empresa/${cnpj}`,
        {
          headers: {
            Authorization: `Bearer ${process.env.SERPRO_ACCESS_TOKEN}` // Test Bearer
          }
        }
      );

      return companyMapper(data);
    } catch (err) {
      if (err.response.status === HttpStatusCode.Unauthorized) {
        throw new UnauthorizedException('Serpro error: ' + err.response.data.description);
      }
    }
  }

  async getAccessToken(): Promise<string> {
    const url = `${process.env.SERPRO_API_URL}`;

    try {
      const { data }: AxiosResponse<{ access_token: string }, unknown> = await axios.post(
        `${url}/token`,
        'grant_type=client_credentials',
        {
          auth: {
            username: process.env.SERPRO_CONSUMER_KEY,
            password: process.env.SERPRO_CONSUMER_SECRET
          },
          headers: {
            'Content-Type': 'text/plain'
          }
        }
      );

      return data.access_token;
    } catch (err) {
      console.log(err);
      return null;
    }
  }
}
