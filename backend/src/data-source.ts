import { DataSource, type DataSourceOptions } from 'typeorm';
import { config, type DatabaseConfig } from './config.js';
import { entities } from './entities.js';
import { InitialSchema1766500000000 } from './migrations/1766500000000-initial-schema.js';
import { NoticeDocuments1766600000000 } from './migrations/1766600000000-notice-documents.js';
import { SiteContent1766700000000 } from './migrations/1766700000000-site-content.js';
import { StoredFiles1766800000000 } from './migrations/1766800000000-stored-files.js';

const optionsFor = (db: DatabaseConfig): DataSourceOptions => {
  const isLocal = ['127.0.0.1', '::1', 'localhost'].includes(db.host);
  return {
    type: 'postgres',
    host: db.host,
    port: db.port,
    database: db.name,
    username: db.user,
    password: db.password,
    synchronize: false,
    migrationsRun: false,
    logging: false,
    // A sleeping Neon database needs a moment to wake up.
    connectTimeoutMS: 15_000,
    // Anywhere but this machine: TLS with a verified certificate, tied to the password exchange.
    ...(!isLocal && { ssl: { rejectUnauthorized: true, minVersion: 'TLSv1.2' }, extra: { enableChannelBinding: true } }),
    entities,
    migrations: [InitialSchema1766500000000, NoticeDocuments1766600000000, SiteContent1766700000000, StoredFiles1766800000000],
  };
};

/** The running API. */
export const dataSourceOptions = optionsFor(config.db);

/** Migrations and command-line tools. */
export const createDataSource = () => new DataSource(optionsFor(config.directDb));
