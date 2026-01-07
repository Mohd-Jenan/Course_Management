import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class UppercaseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data)=>{
        if(Array.isArray(data)){
          return data.map(item=>({
            ...item,
            name:item?.name?.toUpperCase()
          }))
        }
        if(data && typeof data==='object'){
          return {
            ...data,
            name:data?.name?.toUpperCase()
          }
        }
        return data
      })
    )
  }
}
