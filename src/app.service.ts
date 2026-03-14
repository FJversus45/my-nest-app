import { Injectable } from '@nestjs/common';

@Injectable()
// marks this class that it can injected into other classes
export class AppService {
  getHello(): string {
    return 'Hello World';
  }
}
