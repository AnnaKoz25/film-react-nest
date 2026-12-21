import {beforeEach, describe, expect, it, jest} from '@jest/globals'
import { Test } from '@nestjs/testing'
import { FilmsController } from './films.controller'
import { FilmsService } from './films.service'

describe('Test films controller', () => {
    let mock;
    let controller: FilmsController;
    let service: FilmsService;
    beforeEach(async () => {
        mock = { //подменили оба метода сервиса (будем проверять именно факт вызова метода, поэтому моки - пустые функции)
            findAllfilms: jest.fn(),
            findFilmScheduleById: jest.fn()
        }
        const ref = await Test.createTestingModule({//тестовый модуль, в котором сервис подменяется на мок
            controllers: [FilmsController],
            providers: [{provide: FilmsService, useValue: mock}]
        }).compile()
        controller = ref.get<FilmsController>(FilmsController)//достали из тестового модуля контроллер (который будет вызывать уже замоканный сервис)
        service = ref.get<FilmsService>(FilmsService)//сам замоканный сервис (то,что положили в useValue)
    })

    it('should call service.findAllfilms', () => {
        controller.findAllFilms()
        expect(service.findAllfilms).toHaveBeenCalled()
    })

    it('should call service.findFilmScheduleById', () => {
        const id = '1';
        controller.findScheduleFilmById(id);
        expect(service.findFilmScheduleById).toHaveBeenCalledWith(id)
    })
})