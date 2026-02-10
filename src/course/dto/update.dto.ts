import { IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";


export class UpdateDto{
    @IsString() @IsNotEmpty() @MinLength(3)
    title:string
    @IsString() @MinLength(10)
    description:string
    @IsOptional() 
    duration?:string


}