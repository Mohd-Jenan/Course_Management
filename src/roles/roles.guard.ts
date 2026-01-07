import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';
import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const allowedRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!allowedRoles) return true;

    const req = context.switchToHttp().getRequest();
    console.log('req.user:', req.user);
    const user = req.user; 

    const body = req.body; 
    
    if (!user) throw new ForbiddenException('Invalid token');
    
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      throw new ForbiddenException(
        `Your role (${user.role}) is not allowed. Allowed roles: ${allowedRoles.join(', ')}.`,
      );
    }
    const newUserRole = req.body?.role;
    if (user.role === 'admin') {
      if (newUserRole === 'admin') {
        throw new ForbiddenException('Admin cannot create another admin');
      }
      
    }
    if (user.role === 'teacher') {
      if (newUserRole === 'teacher') {
        throw new ForbiddenException('teacher cannot register any teachers');
      }
      if (newUserRole === 'admin') {
        throw new ForbiddenException('teacher cannot create admin');
      }
     
    }

    if (user.role === 'student') {
      if(newUserRole==='student'){
        throw new ForbiddenException('Student is not allowed to create new Student');
      }
      
    }

   return true;
  }
}
