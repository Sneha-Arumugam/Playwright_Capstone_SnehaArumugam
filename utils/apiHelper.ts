import { APIRequestContext } from '@playwright/test';
import { testConfig } from '../config/test.config';
import { GeneratedUser } from './dataGenerator';

export class ApiHelper {
  constructor(private readonly request: APIRequestContext) {}

  async createUserAccount(user: GeneratedUser): Promise<{ responseCode: number; message: string }> {
    const response = await this.request.post(testConfig.apiEndpoints.createAccount, {
      form: {
        name: user.name,
        email: user.email,
        password: user.password,
        title: user.title,
        birth_date: user.birthDay,
        birth_month: user.birthMonth,
        birth_year: user.birthYear,
        firstname: user.firstName,
        lastname: user.lastName,
        company: user.company,
        address1: user.address1,
        address2: user.address2,
        country: user.country,
        zipcode: user.zipcode,
        state: user.state,
        city: user.city,
        mobile_number: user.mobileNumber,
      },
    });
    return response.json();
  }

  async deleteUserAccount(email: string, password: string): Promise<{ responseCode: number; message: string }> {
    const response = await this.request.delete(testConfig.apiEndpoints.deleteAccount, {
      form: { email, password },
    });
    return response.json();
  }
}
