import { Body, Controller,Delete,Get,Param,Post, Put, UseGuards } from "@nestjs/common";
import { AssignmentService } from "./assignment.service";
import { Roles } from "src/roles/roles.decorator";
import { JwtAuthGuard } from "src/Guards/jwt-auth.guard";
import { RoleGuard } from "src/roles/roles.guard";
import { CreateAssignmentDto } from "./dto/createAssignment.dto";

@Controller('assignments')
export class AssignmentController{
    constructor(private assignmentService:AssignmentService){}
    
    @UseGuards(JwtAuthGuard,RoleGuard)
    @Roles('teacher')
    @Post('create/assignment')
    async createAssignment(@Body() dto:CreateAssignmentDto){
    return this.assignmentService.createAssignment(dto)
    }
    
    @UseGuards(JwtAuthGuard,RoleGuard)
    @Roles('teacher','admin')
    @Get('get/all')
    async getAssignments(){
    return this.assignmentService.getAssignments()
    }

    @UseGuards(JwtAuthGuard,RoleGuard)
    @Roles('admin','teacher')
    @Delete('delete/:id')
    async deleteCourse(@Param('id') id:string){
    return this.assignmentService.deleteAssignment(id)
    }
}