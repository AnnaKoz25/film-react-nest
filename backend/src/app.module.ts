import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ConfigModule } from '@nestjs/config';
import * as path from 'node:path';


import { FilmsController } from './films/films.controller';
import { OrderController } from './order/order.controller';
import { FilmsService } from './films/films.service';
import { OrderService } from './order/order.service';
import { DatabaseOrmModule } from './database/dbOrm.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: '.env',
    }),
    //раздача статических файлов из public
    ServeStaticModule.forRoot({
      serveRoot: '/content/afisha',
      rootPath: path.join(__dirname, '..', 'public', 'content', 'afisha'),
    }),
    DatabaseOrmModule
  ],
  controllers: [FilmsController, OrderController],
  providers: [
    FilmsService,
    OrderService,
  ],
})
export class AppModule {}
