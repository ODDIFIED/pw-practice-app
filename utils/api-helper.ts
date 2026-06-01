import { APIRequestContext, expect } from '@playwright/test';

export class ApiHelper {
  readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async get(path: string) {
    const response = await this.request.get(path);
    return response;
  }

  async post(path: string, data: unknown) {
    const response = await this.request.post(path, { data });
    return response;
  }

  async put(path: string, data: unknown) {
    const response = await this.request.put(path, { data });
    return response;
  }

  async delete(path: string) {
    const response = await this.request.delete(path);
    return response;
  }

  async expectStatus(response: { status(): number }, expected: number) {
    expect(response.status()).toBe(expected);
  }
}
