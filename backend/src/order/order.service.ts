import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { FilmsRepository } from '../repository/films.repository';
import {
  createOrderDtoReq,
  createOrderDtoRes,
  ResultDto,
} from './dto/order.dto';
import { ticketToDto } from './converters/orderConverters';

@Injectable()
export class OrderService {
  constructor(private readonly repository: FilmsRepository) {}

  async orderTickets(dtoReq: createOrderDtoReq) {
    const filmId = dtoReq.tickets[0].film; //сеанс можно выбрать только один (исходя из фронтенда), поэтому в tickets у всех билетов будет одинаковый filmId и sessionId
    const sessionId = dtoReq.tickets[0].session; //поэтому нет смысла проверять filmId и sessionId у каждого билета и мы просто берем первый, потому что хоть 1 элемент там должен быть, иначе проверки в dto не прошли бы
    const film = await this.repository.findFilmById(filmId);
    if (!film) {
      throw new NotFoundException('Фильм не найден');
    }
    const session = film.schedule.find((el) => el.id === sessionId);
    if (!session) {
      throw new NotFoundException('Сеанс не найден');
    }
    for (const ticket of dtoReq.tickets) {
      if (
        ticket.row < 1 ||
        ticket.row > session.rows ||
        ticket.seat < 1 ||
        ticket.seat > session.seats
      ) {
        throw new BadRequestException();
      }
    }
    const seats = dtoReq.tickets.map((el) => `${el.row}:${el.seat}`);
    await this.repository.takeSeats(filmId, sessionId, seats);
    const resultItems: ResultDto[] = dtoReq.tickets.map((el) =>
      ticketToDto(el),
    );
    const result: createOrderDtoRes = {
      total: resultItems.length,
      items: resultItems,
    };
    return result;
  }
}
