/** API settings from the flavor's env file (base URL and API key). */
export class ApiConfig {
  constructor(
    readonly baseUrl: string,
    readonly apiKey: string,
  ) {}

  get apiUrl(): string {
    return this.baseUrl;
  }
}
