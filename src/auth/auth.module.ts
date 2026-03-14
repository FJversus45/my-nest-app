import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { PrismaModule } from 'src/prisma/prisma.module';

// @module decorator, which marks this class as a nestjs module
@Module({
  controllers: [AuthController],
  providers: [AuthService],
  imports: [UsersModule, PrismaModule],
  exports: [AuthService],
})
export class AuthModule {}
