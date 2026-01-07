import { IsEmail, IsNotEmpty, IsOptional, IsString, IsEnum } from "class-validator";
import * as studentSchema from "../student.schema";
export class CreateStudentDto {
  @IsString() @IsNotEmpty()
  name: string;

  @IsEmail() @IsNotEmpty()
  email: string;

  @IsString() @IsNotEmpty()
  password: string;

  @IsOptional()
  age?: number;

  @IsEnum(['admin', 'teacher', 'student'])
  role:studentSchema.UserRole
}
