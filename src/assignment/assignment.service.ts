import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Assignment } from "./assignment.schema";
import { Model } from "mongoose";
import { CreateAssignmentDto } from "./dto/createAssignment.dto";

@Injectable()
export class AssignmentService{
    constructor(
        @InjectModel(Assignment.name)private assignmentModel:Model<Assignment>
    ){}

    async createAssignment(dto:CreateAssignmentDto){
    const assignment=new this.assignmentModel(dto)
        return assignment.save()
    }
    async getAssignments(){
        return this.assignmentModel.find().lean()
    }
   
    async deleteAssignment(id:string){
    const course=await this.assignmentModel.findById(id)
    if(!course){
        throw new NotFoundException('Assignment not found')
    }
    await this.assignmentModel.findByIdAndDelete(id)
    return { message: 'Assignment deleted successfully' };
    }
}