import { Body, Controller, Post } from '@nestjs/common';
import { createOrderDtoReq, TicketDto } from './dto/order.dto';
import { OrderService } from './order.service';

@Controller('order')
export class OrderController {
  constructor(private readonly service: OrderService) {}

  @Post()
  orderTicket(@Body() body: createOrderDtoReq | TicketDto[]) {
    const dto: createOrderDtoReq = Array.isArray(body)
      ? { email: 'forpastman@gmail', phone: '+78888888888', tickets: body } //иначе постман не работает - расхождение с фронтендом
      : body;
    return this.service.orderTickets(dto);
  }
}
