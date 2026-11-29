import {
  BadRequestException,
  ConflictException,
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
    if (!dtoReq.email || !dtoReq.phone || dtoReq.tickets.length <= 0) {
      throw new BadRequestException();
    }

    const resultItems: ResultDto[] = [];
    for (const ticket of dtoReq.tickets) {
      const film = await this.repository.findFilmById(ticket.film);
      if (!film) {
        throw new NotFoundException('Фильм не найден');
      }
      const session = film.schedule.find((el) => el.id === ticket.session);
      if (!session) {
        throw new NotFoundException('Сеанс не найден');
      }

      if (
        ticket.row < 1 ||
        ticket.row > session.rows ||
        ticket.seat < 1 ||
        ticket.seat > session.seats ||
        ticket.price < 0
      ) {
        throw new BadRequestException();
      }
      const seatCoordinate = `${ticket.row}:${ticket.seat}`;
      const isNotTaken = await this.repository.takeSeat(
        ticket.film,
        ticket.session,
        seatCoordinate,
      );
      if (!isNotTaken) {
        throw new ConflictException('Место занято');
      }
      resultItems.push(ticketToDto(ticket));
    }
    const result: createOrderDtoRes = {
      total: resultItems.length,
      items: resultItems,
    };
    return result;
  }
}
