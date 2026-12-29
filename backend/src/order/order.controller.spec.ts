import { describe, it, beforeEach, jest, expect } from '@jest/globals';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { Test } from '@nestjs/testing';

describe('Test order controller', () => {
  let mock;
  let controller: OrderController;
  let service: OrderService;
  beforeEach(async () => {
    mock = {
      orderTickets: jest.fn(),
    };
    const ref = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [{ provide: OrderService, useValue: mock }],
    }).compile();
    controller = ref.get<OrderController>(OrderController);
    service = ref.get<OrderService>(OrderService);
  });

  it('should call service.orderTickets', () => {
    const orderMock = {
      email: 'example@mail.com',
      phone: '+78888888888',
      tickets: [
        {
          film: 'id',
          session: 'idSession',
          daytime: 'some date',
          row: 1,
          seat: 1,
          price: 100,
        },
      ],
    };
    controller.orderTicket(orderMock);
    expect(service.orderTickets).toHaveBeenCalledWith(orderMock);
  });
});
