import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configurarApp } from './configurar-app.js';
import { configurarSwagger } from './configurar-swagger.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configurarApp(app);
  configurarSwagger(app);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
