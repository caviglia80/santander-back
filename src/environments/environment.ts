
export const environment = {
  port: 3000,
  corsOrigin: 'http://localhost:4200',
  globalPrefix: 'api',
  db: {
    host: process.env.DB_HOST ?? 'localhost',
    port: Number.parseInt(process.env.DB_PORT ?? '5433', 10),
    username: process.env.DB_USERNAME ?? 'santander_user',
    password: process.env.DB_PASSWORD ?? 'santander_pass',
    database: process.env.DB_DATABASE ?? 'santander_db',
    autoLoadEntities: true,
    synchronize: true,
    logging: true as const,
    logger: 'advanced-console' as const,
  },
};
