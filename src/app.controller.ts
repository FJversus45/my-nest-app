import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
// it si used to mark this class as a controller,
// so that the compiler knows at runtime that this very class is a contoller
export class AppController { // user class
  constructor(
    // private readonly appService = new AppService(),// gun class
    // here the code is tightly coupled
    private readonly appService: AppService
    // this is dependency injection
    // this is not tightly coupled with appservice
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post()
  postHello(): string {
    return 'this is a post method'
  }
}
