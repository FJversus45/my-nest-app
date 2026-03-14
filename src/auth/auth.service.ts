import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private prismaService: PrismaService,
  ) {}
  async createUser(userName: string, userEmail: string) {
    const user = await this.prismaService.user.create({
      data: {
        email: userEmail,
        name: userName,
        phoneNumber: '',
      },
    });
    return {
      message: `A user with the name ${user.name} has  been created`,
      data: {
        name: user.name,
        email: user.email,
      },
    };
  }
}
