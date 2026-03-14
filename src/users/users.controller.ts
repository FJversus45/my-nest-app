import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from 'src/auth/dto/createuser.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('createuser')
  async createUser(@Body() dto: CreateUserDto) {
    return await this.usersService.createUser(
      dto.name,
      dto.email,
      dto.phoneNumber,
    );
  }

  @Get('getuser')
  async getUser(@Body('email') email: string) {
    return await this.usersService.getUser(email);
  }

  @Patch('updateUser')
  async updateUser(@Body() dto: UpdateUserDto) {
    return await this.usersService.updateUser(
      dto.name || '',
      dto.email,
      dto.phoneNumber || '',
    );
  }

  @Delete('deleteUser')
  async deleteUser(@Body('email') email: string) {
    return await this.usersService.deleteUser(email);
  }
  // crud = create, read, update, delete
}
