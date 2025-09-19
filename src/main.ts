import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //if u want global middleware for every codebase
  //app.use(Middleware Name)
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
