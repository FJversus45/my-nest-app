import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  async createUser(name: string, email: string, phoneNumber: string) {
    const user = await this.prisma.user.create({
      data: {
        email: email,
        name: name,
        phoneNumber: phoneNumber,
      },
    });
    return user;
  }
  async getUser(email: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    return user;
  }
  async updateUser(name: string, email: string, phoneNumber: string) {
    const user = await this.prisma.user.update({
      where: {
        email: email,
      },
      data: {
        name: name,
        phoneNumber: phoneNumber,
      },
    });
    return user;
  }
  async deleteUser(email: string) {
    const user = await this.prisma.user.delete({
      where: {
        email: email,
      },
    });
    return user;
  }
}
