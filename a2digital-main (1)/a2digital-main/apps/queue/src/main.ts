import * as fs from 'node:fs';
import { NestFactory, PartialGraphHost } from '@nestjs/core';
import { AppModule } from './app.module';
import 'reflect-metadata';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    abortOnError: false,
    snapshot: true
  });
  await app.listen(process.env.PORT, '0.0.0.0');
}
bootstrap().catch((err) => {
  fs.writeFileSync('graph.json', PartialGraphHost.toString() ?? '');
  process.exit(1);
});
