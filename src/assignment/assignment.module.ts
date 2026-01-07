import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Assignment, AssignmentSchema } from './assignment.schema';
import { AssignmentController } from './assignment.controller';
import { AssignmentService } from './assignment.service';

@Module({
    imports:[
        MongooseModule.forFeature([
            {name:Assignment.name,schema:AssignmentSchema}
        ])
    ],
    controllers:[AssignmentController],
    providers:[AssignmentService],
    exports:[MongooseModule]
})
export class AssignmentModule {}
