import { Injectable } from '@nestjs/common';
import { MakePost } from './dto/post.dto';
import { title } from 'process';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}
  // async createUser(name: string, email: string, phoneNumber: string) {
  //     const user = await this.prisma.user.create({
  //       data: {
  //         email: email,
  //         name: name,
  //         phoneNumber: phoneNumber,
  //       },
  //     });
  //     return user;
  //   }
  async createPost(title: string, username: string, body: string) {
    const post = await this.prisma.betterPost.create({
      data: {
        title: title,
        username: username,
        body: body,
      },
    });
    return post;
  }
}
