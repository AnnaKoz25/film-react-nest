import { Body, Controller, Post } from '@nestjs/common';
import { createOrderDtoReq } from './dto/order.dto';
import { OrderService } from './order.service';

@Controller('order')
export class OrderController {
  constructor(private readonly service: OrderService) {}

  @Post()
  orderTicket(@Body() body: createOrderDtoReq) {
    return this.service.orderTickets(body); //теперь постман работать не будет - расхождение с фронтендом
  }
}
