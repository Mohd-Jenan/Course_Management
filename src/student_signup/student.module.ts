import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Student, StudentSchema } from './student.schema';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { PassportModule } from '@nestjs/passport';
import { AuthModule } from 'src/Guards/auth.module';

@Module({
    imports:[
        MongooseModule.forFeature([{name:Student.name,schema:StudentSchema}]),
        PassportModule.register({defaultStrategy:'jwt'}),
       AuthModule
    ],
    providers: [StudentService],
    controllers: [StudentController],
    exports:[PassportModule,MongooseModule]
})
export class StudentModule {}
