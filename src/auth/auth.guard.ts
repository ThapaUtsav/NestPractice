import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest<Request>();

    const authHeader = request.headers['x-auth-token'];

    let authToken: string | undefined;
    if (Array.isArray(authHeader)) {
      authToken = authHeader[0];
    } else {
      authToken = authHeader;
    }

    if (authToken === 'mysecrettoken') {
      return true;
    }

    return false;
  }
}
