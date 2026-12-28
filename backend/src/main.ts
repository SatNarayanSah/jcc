import { createApp } from './app.js';
import { keepAwake } from './common/keep-awake.js';
import { config } from './config.js';
import { ContentService } from './content/content.service.js';
import { MediaService } from './media/media.service.js';
import { MediaStorage } from './media/storage.js';

const app = await createApp();
await app.listen(config.port, config.host);
await app.get(MediaStorage).check();
await app.get(ContentService).setUp()
  .catch((error: Error) => console.error(`The website content could not be prepared: ${error.message}`));
app.get(MediaService).scheduleCleanup();
if (config.renderUrl) keepAwake(config.renderUrl);
console.log(`API ready at http://${config.host}:${config.port}/api/v1`);
