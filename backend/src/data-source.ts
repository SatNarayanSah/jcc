import { DataSource, type DataSourceOptions } from 'typeorm';
import { config } from './config.js';
import { entities } from './entities.js';
import { InitialSchema1766500000000 } from './migrations/1766500000000-initial-schema.js';
import { NoticeDocuments1766600000000 } from './migrations/1766600000000-notice-documents.js';

// MySQL 8 sends its public key to encrypt the password. That is safe on this machine; anywhere else, use TLS.
const isLocal = ['127.0.0.1', '::1', 'localhost'].includes(config.db.host);

export const dataSourceOptions: DataSourceOptions = {
  type: 'mysql',
  host: config.db.host,
  port: config.db.port,
  database: config.db.name,
  username: config.db.user,
  password: config.db.password,
  charset: 'utf8mb4',
  timezone: 'Z',
  synchronize: false,
  migrationsRun: false,
  logging: false,
  extra: isLocal ? { allowPublicKeyRetrieval: true } : {},
  ...(!isLocal && { ssl: { minVersion: 'TLSv1.2' } }),
  entities,
  migrations: [InitialSchema1766500000000, NoticeDocuments1766600000000],
};

export const createDataSource = () => new DataSource(dataSourceOptions);
