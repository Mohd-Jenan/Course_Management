import {IsString,IsNotEmpty,IsArray,ValidateNested,MinLength} from 'class-validator';
import { Type } from 'class-transformer';
import { createQuestionDto } from './createQuestion.dto';


export class CreateAssignmentDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  title: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => createQuestionDto)
  questions: createQuestionDto[];
}
