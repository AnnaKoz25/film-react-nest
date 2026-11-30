import { Controller, Get, Param } from '@nestjs/common';
import { FilmsService } from './films.service';

@Controller('films')
export class FilmsController {
  constructor(private readonly service: FilmsService) {}

  @Get()
  findAllFilms() {
    return this.service.findAllfilms();
  }

  //вернем расписание для выбранного фильма, апи фронтенда требует только расписание, а не весь фильм
  @Get(':id/schedule')
  findScheduleFilmById(@Param('id') id: string) {
    return this.service.findFilmScheduleById(id);
  }
}
