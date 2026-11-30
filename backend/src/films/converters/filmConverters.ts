import { FilmsDto } from '../dto/films.dto';
import { SessionsDto } from '../dto/sessions.dto';
import { IFilm, ISchedule } from '../schemas/film.schema';

export const filmsToDto = (films: IFilm[]): FilmsDto => {
  //для отправки на клиент всех фильмов
  return {
    total: films.length,
    items: films.map((elem) => ({
      id: elem.id,
      rating: elem.rating,
      director: elem.director,
      tags: elem.tags,
      title: elem.title,
      about: elem.about,
      description: elem.description,
      image: elem.image,
      cover: elem.cover,
    })),
  };
};

export const sessionToDto = (schedule: ISchedule): SessionsDto => {
  //для отправки на клиент расписания сеансов для фильма
  const { id, daytime, hall, rows, seats, price, taken } = schedule;
  return { id, daytime, hall: String(hall), rows, seats, price, taken };
};
