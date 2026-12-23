import { createApp } from './app.js';
import { config } from './config.js';
import { MediaService } from './media/media.service.js';

const app = await createApp();
await app.listen(config.port, config.host);
app.get(MediaService).scheduleCleanup();
console.log(`API ready at http://${config.host}:${config.port}/api/v1`);
