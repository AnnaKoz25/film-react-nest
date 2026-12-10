import { Injectable } from '@nestjs/common';
import { FilmsRepository } from '../repository/films.repository';
import { filmsToDto, sessionToDto } from './converters/filmConverters';

@Injectable()
export class FilmsService {
  constructor(private readonly repository: FilmsRepository) {}

  async findAllfilms() {
    const films = await this.repository.findAllFilms();
    return filmsToDto(films);
  }

  //фронт ждет только расписание
  async findFilmScheduleById(id: string) {
    const film = await this.repository.findFilmById(id);
    if (!film) {
      return { total: 0, items: [] };
    }
    const schedule = film.schedule;
    const result = schedule.map((elem) => sessionToDto(elem));
    return { total: result.length, items: result };
  }
}
