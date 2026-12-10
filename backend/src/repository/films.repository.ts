import { Inject, Injectable } from '@nestjs/common';
import { IFilm } from '../films/schemas/film.schema';
import { Model } from 'mongoose';

@Injectable()
export class FilmsRepository {
  constructor(@Inject('FILM_MODEL') private readonly filmModel: Model<IFilm>) {}

  async findAllFilms() {
    return await this.filmModel.find({}, { schedule: 0 }).lean<IFilm[]>(); //потому что фронтенд ждет список фильмов без расписания + нужен чистый js объект для деструктуризации в конвертере
  }

  async findFilmById(id: string) {
    return await this.filmModel.findOne({ id: id }); //у нас свой id! _id из бд не используем
  }

  /**
   * Для бронирования билетов нужно знать id фильма, id сеанса и номер места.
   * @param filmId
   * @param sessionId
   * @param seat
   * Т.к. нельзя допустить "двойного" бронирования одного и того же места,
   * логика добавления в бд и проверка есть ли там места с этими номерами реализована в репозитории,
   * чтобы исключить несколько параллельных запросов к бд.
   */
  async takeSeat(filmId: string, sessionId: string, seat: string) {
    const result = await this.filmModel.updateOne(
      {
        id: filmId,
        schedule: { $elemMatch: { id: sessionId, taken: { $ne: seat } } }, //проверяем место только в конкретный сеанс, его не должно быть в массиве taken
      },
      { $push: { 'schedule.$.taken': seat } }, //если условие успешно, добавляем место ${row}:${seat} в массив taken прямо в бд (обновляем данные)
    );
    return result.modifiedCount === 1; //если нам удалось записать место в бд, вернем сервису true
  }
}
