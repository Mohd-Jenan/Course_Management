import { IsString, IsNotEmpty, IsEnum, IsNumber, IsArray, IsOptional, MinLength } from 'class-validator';

export enum QuestionType {
  BOOLEAN = 'boolean',
  MCQ = 'mcq',
}

export class createQuestionDto {

  @IsNumber()
  questionId: number;

  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  questionText: string;

  @IsEnum(QuestionType)
  questionType: QuestionType;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  options?: string[];

  @IsString()
  @IsNotEmpty()
  correctAnswer: string;
}
