import { IsNotEmpty, IsString, MinLength } from "class-validator";


export class UpdateDto{
    @IsString() @IsNotEmpty() @MinLength(3)
    title:string
}