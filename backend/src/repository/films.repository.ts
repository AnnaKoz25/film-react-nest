import { IFilm } from '../films/schemas/film.schema';
/**инструкция требует разделить FilmsRepository и AppRepository,
 * класс и все методы - абстрактные, будут реализованы в AppRepository,
 * возвращаемые промисы взяли из dto
*/
export abstract class FilmsRepository {

  abstract findAllFilms(): Promise<IFilm[]> //иметь ввиду - фронтенд ждет список фильмов без расписания + нужен чистый js объект для деструктуризации в конвертере

  abstract findFilmById(id: string): Promise<IFilm | null>
  
  abstract takeSeat(filmId: string, sessionId: string, seat: string): Promise<boolean>
}