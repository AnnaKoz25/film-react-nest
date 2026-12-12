import { IFilm } from '../films/types/types';
/**инструкция требует разделить FilmsRepository и AppRepository,
 * класс и все методы - абстрактные, будут реализованы в AppRepository,
 * возвращаемые промисы взяли из dto
 */
export abstract class FilmsRepository {
  abstract findAllFilms(): Promise<IFilm[]>;

  abstract findFilmById(id: string): Promise<IFilm | null>;

  abstract takeSeats(
    filmId: string,
    sessionId: string,
    seats: string[],
  ): Promise<boolean>;
}
