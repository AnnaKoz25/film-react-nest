import { ResultDto, TicketDto } from '../dto/order.dto';

export const ticketToDto = (ticket: TicketDto): ResultDto => {
  const { film, session, daytime, row, seat, price } = ticket;
  return { film, session, daytime, row, seat, price, id: crypto.randomUUID() };
};
