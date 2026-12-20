import { LoggerService, Injectable } from "@nestjs/common";
@Injectable()
export class TSKVLogger implements LoggerService {
    formatMessage(level: string, message: any, ...optionalParams: any[]) {
        let formattedMessage: string;
        let formattedParams: string;
        if(typeof message !== 'string') {
            formattedMessage = JSON.stringify(message);
        } else {
            formattedMessage = message;
        }
        
        if(optionalParams.length === 0) {
            formattedParams = "";
        } else {
            formattedParams = JSON.stringify(optionalParams);
        }
        formattedMessage = formattedMessage.replace(/\t/g, ' ').replace(/\n/g, ' ');// на всякий случай убираем из сообщения \t и \n
        formattedParams = formattedParams.replace(/\t/g, ' ').replace(/\n/g, ' ');
        return `level=${level}\tmessage=${formattedMessage}\toptionalParams=${formattedParams}\n`
    }

    log(message: any, ...optionalParams: any[]) {
        console.log(this.formatMessage('log', message, ...optionalParams))
    }

    error(message: any, ...optionalParams: any[]) {
        console.error(this.formatMessage('error', message, ...optionalParams))
    }
    
    warn(message: any, ...optionalParams: any[]) {
        console.warn(this.formatMessage('warn', message, ...optionalParams))
    }

    verbose(message: any, ...optionalParams: any[]) {
        console.log(this.formatMessage('verbose', message, ...optionalParams))
    }
    
    debug(message: any, ...optionalParams: any[]) {
        console.debug(this.formatMessage('debug', message, ...optionalParams))
    }
}