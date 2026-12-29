import { LoggerService, Injectable } from '@nestjs/common';
@Injectable()
export class TSKVLogger implements LoggerService {
  formatMessage(level: string, message: unknown, ...optionalParams: unknown[]) {
    let formattedMessage: string;
    let formattedParams: string;
    try {
      if (typeof message !== 'string') {
        formattedMessage = JSON.stringify(message) ?? String(message); //некоректные данные обернутся в кавычки и станут строкой
      } else {
        formattedMessage = message;
      }

      if (optionalParams.length === 0) {
        formattedParams = '';
      } else {
        formattedParams =
          JSON.stringify(optionalParams) ?? String(optionalParams);
      }
      formattedMessage = formattedMessage
        .replace(/\t/g, ' ')
        .replace(/\n/g, ' '); // на всякий случай убираем из сообщения \t и \n
      formattedParams = formattedParams.replace(/\t/g, ' ').replace(/\n/g, ' ');
      return `level=${level}\tmessage=${formattedMessage}\toptionalParams=${formattedParams}\n`;
    } catch {
      return `level=${level}\tmessage=некорректные данные\toptionalParams=некорректные данные\n`;
    }
  }

  log(message: unknown, ...optionalParams: unknown[]) {
    console.log(this.formatMessage('log', message, ...optionalParams));
  }

  error(message: unknown, ...optionalParams: unknown[]) {
    console.error(this.formatMessage('error', message, ...optionalParams));
  }

  warn(message: unknown, ...optionalParams: unknown[]) {
    console.warn(this.formatMessage('warn', message, ...optionalParams));
  }

  verbose(message: unknown, ...optionalParams: unknown[]) {
    console.log(this.formatMessage('verbose', message, ...optionalParams));
  }

  debug(message: unknown, ...optionalParams: unknown[]) {
    console.debug(this.formatMessage('debug', message, ...optionalParams));
  }
}
