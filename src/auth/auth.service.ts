import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { IsPhoneNumber } from 'class-validator';
import { PrismaService } from 'src/prisma/prisma.service';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private prismaService: PrismaService,
    private jwtService: JwtService,
  ) {}
  async createUser(userName: string, userEmail: string) {
    const user = await this.prismaService.user.create({
      data: {
        email: userEmail,
        name: userName,
        phoneNumber: '',
      },
    });
    const token = this.generateToken(user);
    return {
      message: `A user with the name ${user.name} has  been created`,
      data: {
        name: user.name,
        email: user.email,
        token: token,
      },
    };
  }
  generateToken(user: any) {
    const payload = {
      id: user.id,
      email: user.email,
    };
    return this.jwtService.sign(payload);
  }
}
