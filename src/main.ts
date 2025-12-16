import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Activer CORS pour Socket.IO
  app.enableCors({
    origin: '*',
    credentials: true,
  });
  
  await app.listen(process.env.PORT ?? 3000);
  console.log(`Application lancée sur: http://localhost:3000`);
  console.log(`Interface de chat disponible sur: http://localhost:3000`);
}
bootstrap();
