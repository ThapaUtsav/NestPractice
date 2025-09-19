import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import {
  AppController,
  CatController,
  LoggingController,
  PipeController,
  PipeStringController,
  StsController,
} from './app.controller';
import {
  AppService,
  CatService,
  FirstService,
  ReturnId,
  SecondSerice,
} from './app.service';
import { LoggerMiddlewareCat, LoggerMiddlewareApp } from './app.middleware';
import { CatsController } from './customproviders/cat.controller';
import { CatsService } from './customproviders/cat.service';

@Module({
  imports: [],
  controllers: [
    AppController,
    CatController,
    PipeController,
    PipeStringController,
    LoggingController,
    CatsController,
    StsController,
  ],
  providers: [
    AppService,
    CatService,
    CatsService,
    SecondSerice,
    FirstService,
    ReturnId,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    //.forRoutes('*')= this sends for every routes
    consumer.apply(LoggerMiddlewareCat).forRoutes('cat');
    consumer.apply(LoggerMiddlewareApp).forRoutes('app');
  }
}
