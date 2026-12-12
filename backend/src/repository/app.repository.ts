import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';

import { IFilm } from '../films/types/types';
import { FilmsRepository } from './films.repository';
import { Film } from '../films/entities/film.entity';
import { Schedule } from '../films/entities/schedule.entity';
import { isUUID } from 'class-validator';

@Injectable()
export class AppRepository extends FilmsRepository {
  constructor(
    @InjectRepository(Film) private readonly filmRepo: Repository<Film>,
    private dataSource: DataSource,
  ) {
    super();
  }

  async findAllFilms(): Promise<IFilm[]> {
    return this.filmRepo.find();
  }

  async findFilmById(id: string): Promise<IFilm | null> {
    if (!isUUID(id)) {
      throw new BadRequestException('Некорректный id фильма');
    }
    return this.filmRepo.findOne({
      where: { id: id },
      relations: ['schedule'],
    });
  }

  /**Т.к. нельзя допустить "двойного" бронирования одного и того же места,
   * логика добавления в бд и проверка есть ли там места с этими номерами реализована в репозитории,
   * чтобы исключить несколько параллельных запросов к бд.
   * теперь в аргументы приходит массив мест и проверяется полностью, если одно из мест массива уже было занято - бронирование не пройдет ни на одно место
   */
  async takeSeats(
    filmId: string,
    sessionId: string,
    seats: string[],
  ): Promise<boolean> {
    return this.dataSource.transaction(async (manager) => {
      //автоматизируем транзакцию
      for (const seat of seats) {
        const result = await manager
          .createQueryBuilder()
          .update(Schedule) //обновляем точечно только расписание
          //если taken пуст, просто добавляем туда место как есть, если не пуст - добавляем сначала запятую, потом место.
          .set({
            taken: () =>
              `CASE WHEN taken ='' THEN :seat ELSE taken || ',' || :seat END`,
          })
          .where('id = :sessionId', { sessionId }) //сверяем id сеанса, тоже самое - с фильмом
          .andWhere('"filmId" = :filmId', { filmId }) //обязательно кавычки, иначе - sql приведет к нижнему регистру и ничего не найдется
          /**доп условие - сначала в начало и конец списка добавляем запятые, чтобы искать по единому шаблону
           * проверяем, что taken НЕ содержит переданное место (используем конкатенацию для шаблона)*/
          .andWhere(`NOT (',' || taken || ',') LIKE '%,' || :seat || ',%'`)
          .setParameter('seat', seat) //т.к. seat используем в нескольких местах, пишем явно, что именно должно быть передано (seat), когда вызывается этот параметр
          .execute();
        if (result.affected !== 1) {
          throw new ConflictException(`Место ${seat} занято`);
        }
      }
      return true;
    });
  }
}
