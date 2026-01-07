import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { StudentModule } from './student_signup/student.module';
import { JwtModule } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { RoleGuard } from './roles/roles.guard';
import { JwtAuthGuard } from './Guards/jwt-auth.guard';
import { JwtStrategy } from './strategy/jwt.strategy';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { AuthModule } from './Guards/auth.module';
import { CourseModule } from './course/course.module';
import { AssignmentModule } from './assignment/assignment.module';
import { AnswerModule } from './answer/answer.module';



@Module({
  imports: [
    ConfigModule.forRoot({isGlobal:true}),
    MongooseModule.forRoot(process.env.MONGO_URI !,{
      connectionFactory:(connection)=>{
        connection.on("connected",()=>{
          console.log("Db connected successfully")
        })
        connection.on('error',(err)=>{
          console.log('db connectection error',err)
        })
        return connection
      }
    }),
    StudentModule,
    AuthModule,
    CourseModule,
    AssignmentModule,
    AnswerModule,
    
   
  ],
  providers: [
  
  ],
  controllers: [AppController],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*')
  }
}


