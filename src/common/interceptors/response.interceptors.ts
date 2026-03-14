import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
// this allows the class to be injected into to other classes
export class ResponseInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    // constext contains information about the current request( request object, response)

    next: CallHandler<any>,
    // next is the nextstep in the execution process
  ): Observable<any> {
    // come back to this
    const request = context.switchToHttp().getRequest();
    // converts the context to http,
    // get the request object
    const start = Date.now();
    // were assigning the current time to the start variable

    // next.handle calls the route controller method
    // .pipe allows us to chain calls together
    return next.handle().pipe(
      map((data) => {
        // return 'this is a post method';
        const executionTime = Date.now() - start;
        // were assigning execution to the currenttime - the time we called
        // this route, to determine the time it took for it to finish.
        console.log(`Request to ${request.url} took ${executionTime}ms`);

        const { success, message, ...rest } = data || {};

        // we're taking away success, message from the data and putting the remaining
        // valuse in a new map
        // if the dat is null then lets have an empty map, if not lets use data

        return {
          success: true,
          message: ' Api Call Successful',
          data: rest,
        };
      }),
    );
  }
}

// const user = {
//   name: 'Fola',
//   age: 12,
//   password: 'Password',
//   email: 'fola@gmail.com',
// };

// const { password, ...safeUser } = user;

// (console.log(password), console.log(safeUser));
// console.log(user);
// const myArray = [1, 2, 3, 4, 5];
// const copy = [...myArray];
// const newArray = [6, 7, 8, 9, 10];

// const combined = [...myArray, ...newArray];

// const beginning = [0, ...myArray];
// const end = [...myArray, 20];
// const complex = [0, ...myArray, 20, 30, ...newArray, 11, 12];

// console.log(complex);
// console.log(end);
// console.log(copy);
// console.log(beginning);
// console.log(combined);
// console.log(myArray);
