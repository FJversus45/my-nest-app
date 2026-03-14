import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private jwtService: JwtService) {
    super();
  }
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.header.authorization;
    if (!authHeader) {
      throw new UnauthorizedException('no token provided');
    }
    const [type, token] = authHeader.split(' ');
    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('invalid token');
    }
    try {
      const decoded = this.jwtService.verify(token, {
        secret: 'fola is a good boy',
      });
      request.user = decoded;
      return true;
    } catch {
      return false;
    }
  }
}
