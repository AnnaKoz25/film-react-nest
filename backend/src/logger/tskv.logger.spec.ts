import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { TSKVLogger } from './tskv.logger';

describe('TSKVLogger', () => {
  let logger: TSKVLogger;
  beforeEach(() => {
    logger = new TSKVLogger();
  });

  it('should be log', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    logger.log('test log');
    expect(spy).toHaveBeenCalledWith(
      'level=log\tmessage=test log\toptionalParams=\n',
    );
  });

  it('should be error', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    logger.error('test error');
    expect(spy).toHaveBeenCalledWith(
      'level=error\tmessage=test error\toptionalParams=\n',
    );
  });

  it('should be warn', () => {
    const spy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    logger.warn('test warn');
    expect(spy).toHaveBeenCalledWith(
      'level=warn\tmessage=test warn\toptionalParams=\n',
    );
  });

  it('should be debug', () => {
    const spy = jest.spyOn(console, 'debug').mockImplementation(() => {});
    logger.debug('test debug');
    expect(spy).toHaveBeenCalledWith(
      'level=debug\tmessage=test debug\toptionalParams=\n',
    );
  });

  it('should be verbose', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    logger.verbose('test verbose');
    expect(spy).toHaveBeenCalledWith(
      'level=verbose\tmessage=test verbose\toptionalParams=\n',
    );
  });

  it('optionalParams is not empty', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    logger.log('test log', 'test optionalParams');
    expect(spy).toHaveBeenCalledWith(
      'level=log\tmessage=test log\toptionalParams=["test optionalParams"]\n',
    );
  });

  it('correct output with undefined', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    logger.log(undefined);
    expect(spy).toHaveBeenCalledWith(
      'level=log\tmessage=undefined\toptionalParams=\n',
    );
  });

  it('correct output with object', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    logger.log({ number: 1 });
    expect(spy).toHaveBeenCalledWith(
      'level=log\tmessage={"number":1}\toptionalParams=\n',
    );
  });

  it('correct TSKV-format', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    logger.log('testLine1\ttestLine2\ntestNewLine');
    expect(spy).toHaveBeenCalledWith(
      'level=log\tmessage=testLine1 testLine2 testNewLine\toptionalParams=\n',
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });
});
