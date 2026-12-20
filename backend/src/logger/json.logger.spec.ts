import {afterEach, beforeEach, describe, expect, it, jest} from "@jest/globals"
import { JsonLogger } from "./json.logger";

describe('JsonLogger', () => {

    let logger: JsonLogger
        beforeEach(() => {
            logger = new JsonLogger();
        })

    it('should be log', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});//ставим шпиона и подменяем вывод в реальную консоль
        logger.log('test log')
        expect(spy).toHaveBeenCalledWith('{"level":"log","message":"test log","optionalParams":[]}')
    })

    it('should be error', () => {
        const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
        logger.error('test error');
        expect(spy).toHaveBeenCalledWith('{"level":"error","message":"test error","optionalParams":[]}')
    })

    it('should be warn', () => {
        const spy = jest.spyOn(console, 'warn').mockImplementation(() => {})
        logger.warn('test warn');
        expect(spy).toHaveBeenCalledWith('{"level":"warn","message":"test warn","optionalParams":[]}')
    });

    it('should be debug', () => {
        const spy = jest.spyOn(console, "debug").mockImplementation(() => {})
        logger.debug('test debug');
        expect(spy).toHaveBeenCalledWith('{"level":"debug","message":"test debug","optionalParams":[]}')
    })

    it('optionalParams is not empty', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {})
        logger.log('test log','test optionalParams');
        expect(spy).toHaveBeenCalledWith('{"level":"log","message":"test log","optionalParams":["test optionalParams"]}')
    })

    it('verbose', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        logger.verbose('test verbose');
        expect(spy).toHaveBeenCalledWith('{"level":"verbose","message":"test verbose","optionalParams":[]}')
    })

    afterEach(() => {
        jest.restoreAllMocks()
    })
})