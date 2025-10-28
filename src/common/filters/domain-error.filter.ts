import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { DomainError } from '../domain/domain-error';

@Catch(DomainError)
export class DomainErrorFilter implements ExceptionFilter {
  catch(exception: DomainError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status = this.getHttpStatus(exception);

    response.status(status).json({
      statusCode: status,
      error: exception.name.replace('DomainError', ''),
      message: exception.message,
      timestamp: new Date().toISOString(),
    });
  }

  private getHttpStatus(error: DomainError): HttpStatus {
    const errorName = error.constructor.name;

    if (errorName.includes('NotFound')) {
      return HttpStatus.NOT_FOUND;
    }

    if (errorName.includes('Connection') || errorName.includes('Rpc')) {
      return HttpStatus.BAD_GATEWAY;
    }

    return HttpStatus.BAD_REQUEST;
  }
}
