import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigService } from "@nestjs/config";

import { Film } from "../films/entities/film.entity";
import { Schedule } from "../films/entities/schedule.entity";
import { FilmsRepository } from "../repository/films.repository";
import { AppRepository } from "../repository/app.repository";

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => {
                const driver = config.get<string>('DATABASE_DRIVER')
                if(driver !== 'postgres') {
                    throw new Error('Используйте postgres')
                }
                const dbUrl = new URL(config.get<string>('DATABASE_URL'));//достаем url и сохраняем в переменную
                dbUrl.username = config.get<string>('DATABASE_USERNAME')//вручную кладем (перезаписываем) в url наши логин и пароль из env
                dbUrl.password = config.get<string>('DATABASE_PASSWORD')//иначе pg идет в DATABASE_URL и ищет там пароль -> не находит -> сервер не подключается к бд
                return {
                type: driver,
                url: dbUrl.toString(),
                autoLoadEntities: true,
                synchronize: false
                }
            }
        }),
        TypeOrmModule.forFeature([Film, Schedule])
    ],
    providers: [{
        provide: FilmsRepository,
        useClass: AppRepository
    }],
    exports: [FilmsRepository]
})
export class DatabaseOrmModule {}