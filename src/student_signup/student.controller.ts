import { Body, Controller, Delete, Get, Param, Post, Put, Req, UseGuards, UseInterceptors, UsePipes } from '@nestjs/common';
import { StudentService } from './student.service';
import { Student} from './student.schema';
import { CreateStudentDto } from './dto/create.student';
import { Roles } from 'src/roles/roles.decorator';
import { RoleGuard } from 'src/roles/roles.guard';
import { Public } from 'src/roles/public.decorator';
import { UppercaseInterceptor } from 'src/common/interceptor/uppercase/uppercase.interceptor';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';


@Controller('student')

export class StudentController {
    constructor(private studentService:StudentService){}

    @UseGuards(JwtAuthGuard, RoleGuard)
    @Roles('admin')
    @Post('create-user')
    async createUser(@Body() dto:CreateStudentDto){
    return (await this.studentService.signup(dto))
    }
    
    @UseGuards(JwtAuthGuard, RoleGuard)
    @Roles('admin','teacher')
    @UseInterceptors(UppercaseInterceptor)
    @Get('all')
    async getAllStudent(@Req() req:any){
    return this.studentService.getAllStudent(req.user)
    }
    
    @UseGuards(JwtAuthGuard,RoleGuard)
    @Roles('student','teacher')
    @Get('profile')
    async getProfile(@Req() req) {
    return this.studentService.getStudentProfile(req.user.id);
    }

    @UseGuards(JwtAuthGuard, RoleGuard)
    @Roles('admin')
    @Put(':id')
    async updateStudent(
    @Param('id') id:string ,
    @Body() data:Partial<Student>){
    return this.studentService.updateStudent(id,data)
    }

    @UseGuards(JwtAuthGuard, RoleGuard)
    @Roles('admin')
    @Delete(':id')
    async deleteStudent(@Param('id') id:string){
    return this.studentService.deleteStudent(id)
    }
    @Public()
    @Post('login')
    async studentLogin(@Body() dto:{email:string,password:string}){
    return this.studentService.login(dto.email,dto.password)
    }
    

  
    
}
