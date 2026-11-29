export class TicketDto {
  film: string;
  session: string;
  daytime: string;
  row: number;
  seat: number;
  price: number;
}

export class createOrderDtoReq {
  email: string;
  phone: string;
  tickets: TicketDto[];
}

export class ResultDto extends TicketDto {
  id: string;
}

export class createOrderDtoRes {
  total: number;
  items: ResultDto[];
}
