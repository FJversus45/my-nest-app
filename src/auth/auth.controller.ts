import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/createuser.dto';
import { MockGuard } from './guards/mock.guard';
import { url } from 'inspector';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('balance/:id/:name')
  getBalance(
    @Req() req: Request,
    @Param('id') id: string,
    @Param('name') name: string,
    @Query('role') role: string,
  ) {
    // console.log(req.header)
    // console.log(req);
    return {
      data: `the id in the url is ${id} and the name is ${name} and his role is ${role}`,
    };
  }

  @Delete('delete')
  deleteUser() {
    return { data: 'Your account has been succesfully deleted' };
  }

  @Post('createuser')
  createUser(@Body() user: CreateUserDto) {
    return this.authService.createUser(user.name, user.email);
  }

  @UseGuards(JwtAuthGuard)
  @Post('uploadvideo')
  uploadVideo(@Req() req) {
    return {
      data: 'Your video has succesfully been uploaded',
      method: req.method,
      url: req.url,
      headers: req.headers,
    };
  }

  @Patch('withdraw')
  withdrawal() {
    return {
      success: true,
      amount: 500,
    };
  }
}
