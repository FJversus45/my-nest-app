import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { timestamp } from 'rxjs';
import { Response } from 'express';
@Catch(HttpException)
// we're decorating this class as a catch decorator
// were telling nestjs that this class catches exception
// the type of exception that this class catches is of type httpexceptions

export class HttpErrorFilter implements ExceptionFilter {

  catch(exception: any, host: ArgumentsHost) {
    // exception contains the exception that was thrown
    // hhost gives us access to the context
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const status = exception.getStatus();
    //we get the status of the thrown exception and assign it to status
    const errorRes = exception.getResponse();
    // we want to get the response of the exception

    // res.status(status) sets the  http status code of the response
    // and then were returning a json
    res.status(status).json({
      statusCode: status,
      message: errorRes['message'] || null,
      timestamp: new Date().toISOString(),
      path: ctx.getRequest().url,
    });
  }
}
