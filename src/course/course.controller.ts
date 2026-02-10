import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";
import { CourseService } from "./course.service";
import { createCourseDto } from "./dto/course.dto";
import { Roles } from "src/roles/roles.decorator";
import { JwtAuthGuard } from "src/Guards/jwt-auth.guard";
import { RoleGuard } from "src/roles/roles.guard";
import { UpdateDto } from "./dto/update.dto";


@Controller('course')
export class CourseController{
    constructor(private courseService:CourseService){}

    
    @UseGuards(JwtAuthGuard,RoleGuard)
    @Roles('admin')
    @Post('create')
    async createCourse(@Body() dto:createCourseDto){
    return this.courseService.createCourse(dto)
    }

    @UseGuards(JwtAuthGuard,RoleGuard)
    @Roles('admin')
    @Post('assign/:courseId')
    async assignCourse(@Param('courseId') courseId:string,@Body('studentId') studentId:string[]){
    return this.courseService.assignCourseToStudents(courseId,studentId)
    }

    // @Roles('admin','teacher')
    // @UseGuards(JwtAuthGuard,RoleGuard)
    @Get('get/:courseId')
    async getCourse(@Param('courseId') courseId: string) {
    return this.courseService.getCourse(courseId);
    }

    @Get('all')
    async getAllCourses(){
    return this.courseService.getAllCourses()
    }

    @UseGuards(JwtAuthGuard,RoleGuard)
    @Roles('admin','teacher')
    @Put('update/:id')
    async updateCourse(@Param('id') id:string,@Body() dto:UpdateDto){
    return this.courseService.updateCourse(id,dto)
    }

    @UseGuards(JwtAuthGuard,RoleGuard)
    @Roles('admin')
    @Delete('delete/:id')
    async deleteCourse(@Param('id') id:string){
    return this.courseService.deleteCourse(id)
    }

    @UseGuards(JwtAuthGuard,RoleGuard)
    @Roles('teacher')
    @Post('assign-assignment/:courseId')
    async addAssignmentToCourse(
    @Param('courseId') courseId: string,
    @Body('assignmentId') assignmentId: string
    ) {
    return this.courseService.mapAssignmentToCourse(courseId, assignmentId);
    }

    // @UseGuards(JwtAuthGuard, RoleGuard)
    @Get('counts')
    getCounts() {
    return this.courseService.getDashboardCount();
    }
    
    @UseGuards(JwtAuthGuard,RoleGuard)
    @Roles('admin')
    @Post('assign-teacher/:courseId')
    async addTeacherToCourse(
    @Param('courseId') courseId:string,
    @Body('teacherId') teacherId:string
    ){
    return this.courseService.mapTeacherToCourse(courseId,teacherId)
    }
}