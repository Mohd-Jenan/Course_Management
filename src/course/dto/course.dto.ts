import { IsNotEmpty, IsOptional, IsString } from "class-validator";


export class createCourseDto{
    @IsString() @IsNotEmpty()
    title:string

    @IsString() @IsNotEmpty()
    description:string

    @IsOptional()
    duration:string

    @IsOptional()
    students?:string[]
}