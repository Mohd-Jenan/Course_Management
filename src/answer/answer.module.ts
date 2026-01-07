import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Answer, AnswerSchema } from './answer.schema';
import { StudentModule } from 'src/student_signup/student.module';
import { AssignmentModule } from 'src/assignment/assignment.module';
import { AnswerController } from './answer.controller';
import { AnswerService } from './answer.service';
import { Assignment, AssignmentSchema } from 'src/assignment/assignment.schema';

@Module({
     imports:[
        MongooseModule.forFeature([{name:Answer.name,schema:AnswerSchema},{ name: Assignment.name, schema: AssignmentSchema }]),
        StudentModule,
        AssignmentModule
        ],
        controllers:[AnswerController],
        providers:[AnswerService]
})
export class AnswerModule {}
