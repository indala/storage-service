import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { timingSafeEqual } from 'crypto';
import { FastifyRequest } from 'fastify';

function constantTimeEquals(a: string, b: string): boolean {
  const aBuf = Buffer.from(a, 'utf8');
  const bBuf = Buffer.from(b, 'utf8');
  if (aBuf.length !== bBuf.length) {
    return false;
  }
  return timingSafeEqual(aBuf, bBuf);
}

@Injectable()
export class ApiKeyGuard implements CanActivate {
  private readonly secret: string;

  constructor(private readonly configService: ConfigService) {
    const configuredSecret = this.configService.get<string>(
      'STORAGE_SERVICE_SECRET',
    );
    if (!configuredSecret) {
      throw new Error(
        'STORAGE_SERVICE_SECRET is not configured in the storage service environment.',
      );
    }
    this.secret = configuredSecret;
  }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<FastifyRequest>();
    const authHeader = request.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing authorization header.');
    }

    const token = authHeader.slice('Bearer '.length).trim();
    if (!constantTimeEquals(token, this.secret)) {
      throw new UnauthorizedException('Invalid API secret key.');
    }

    return true;
  }
}
