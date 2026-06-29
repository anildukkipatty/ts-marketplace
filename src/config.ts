export interface AppConfig {
  port: number;
  defaultCurrency: string;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  return {
    port: Number(env.PORT ?? 3000),
    defaultCurrency: env.DEFAULT_CURRENCY ?? "GBP",
  };
}
