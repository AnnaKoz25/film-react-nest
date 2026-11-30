import * as mongoose from 'mongoose';
import { AppConfig } from '../app.config.provider';

export const dbProvider = [
  {
    provide: 'DB_CONNECTION', //токен, по нему провайдер модели будет искать подключение
    useFactory: (config: AppConfig): Promise<typeof mongoose> =>
      mongoose.connect(config.database.url), //берем адрес подключения из кастомного конфига!
    inject: ['CONFIG'], //перед вызовом useFactory найдет наш кастомный конфиг по токену
  },
];
