import { Body, Controller, Param, Post } from '@nestjs/common';
import { PostService } from './post.service';
import { MakePost } from './dto/post.dto';

@Controller('post')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post('createPost')
  async createPost(@Body() dto: MakePost) {
    return await this.postService.createPost(dto.title, dto.username, dto.body);
  }
}
