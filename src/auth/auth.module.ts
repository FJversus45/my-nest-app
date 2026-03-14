import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

// @module decorator, which marks this class as a nestjs module
@Module({
  controllers: [AuthController],
  providers: [AuthService],
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: 'fola is a good boy',
      signOptions: { expiresIn: '7d' },
    }),
    UsersModule,
    PrismaModule,
  ],
  exports: [AuthService],
})
export class AuthModule {}
