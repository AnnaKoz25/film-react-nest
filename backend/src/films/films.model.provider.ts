import * as mongoose from 'mongoose';
import { FilmSchema } from './schemas/film.schema';

export const filmsModelProvider = [
  {
    provide: 'FILM_MODEL', //токен будет передаваться в репозиторий
    useFactory: (connection: mongoose.Connection) =>
      connection.model('Film', FilmSchema), //создали модель по схеме и подключили
    inject: ['DB_CONNECTION'], //нашли подключение к бд
  },
];
