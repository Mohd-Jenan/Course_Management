import {BadRequestException,Injectable,NotFoundException,UnauthorizedException} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Student, StudentDocument } from './student.schema';
import { Model } from 'mongoose';
import { CreateStudentDto } from './dto/create.student';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class StudentService {
  constructor(
    @InjectModel(Student.name) private studentModel: Model<StudentDocument>,
    private jwtService: JwtService,
  ) {}

  async signup(dto: CreateStudentDto) {
    const exists = await this.studentModel.findOne({ email: dto.email });
    if (exists) throw new BadRequestException('Email already registered');
    const hashedPassword=await bcrypt.hash(dto.password,10)
    const student = {
    ...dto,
    password: hashedPassword
   }
    return this.studentModel.create(student);
  }
  async getAllStudent(user:any) {
    return this.studentModel.find().lean()
  }

  // async getStudentById(id: string) {
  //   return this.studentModel.findById(id).lean();
  // }
  async getStudentProfile(studentId: string) {
  const student = await this.studentModel
    .findById(studentId)
    .select('-password') // 🔐 hide password
    .populate({
      path: 'courses.enrolledCourse',
      populate: [
        {
          path: 'teacher',
          select: 'name email'
        },
        {
          path: 'assignments.assignment',
          select:
            'title questions.questionId questions.questionText questions.questionType questions.options'
        }
      ]
    })
    .lean();

  if (!student) {
    throw new NotFoundException('Student not found');
  }

  return {
    message: 'Profile fetched successfully',
    profile: student
  };
  }


  async updateStudent(id: string,data: Partial<Student>){
    return this.studentModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async deleteStudent(id: string){
    return this.studentModel.findByIdAndDelete(id).exec();
  }

 async login(email: string, password: string) {
    console.log('Entered email:', email);

  const user = await this.studentModel.findOne({email})
  console.log(await this.studentModel.find());
  
  console.log('User found:', user);
  
  if (!user) {
    throw new UnauthorizedException('Invalid email');
  }
 
  const isMatch=await bcrypt.compare(password,user.password)
  console.log('Password match:', isMatch);
  if(!isMatch){
     throw new UnauthorizedException('Invalid Passwords');
  }
  const token = this.jwtService.sign({id: user._id,email: user.email,role: user.role});
  return { message: 'Login success', token,user };
}
}
