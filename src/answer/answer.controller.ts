import { Body, Controller, Param, Post, Get, UseGuards } from '@nestjs/common';
import { AnswerService } from './answer.service';
import { Roles } from 'src/roles/roles.decorator';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { RoleGuard } from 'src/roles/roles.guard';

@Controller('answers')
export class AnswerController {
  constructor(private readonly answerService: AnswerService) {}

  @UseGuards(JwtAuthGuard,RoleGuard)
  @Roles('student')
  @Post('submit/:assignmentId/:studentId')
  async submitAnswers(
  @Param('assignmentId') assignmentId: string,
  @Param('studentId') studentId: string,
  @Body('submittedAnswers') submittedAnswers: { questionId: number; answer: string }[],
  ) {
    return this.answerService.submitAnswers(assignmentId, studentId, submittedAnswers);
  }

  @UseGuards(JwtAuthGuard,RoleGuard)
  @Roles('teacher')
  @Post('evaluate/:answerId')
  async evaluateSubmission(
  @Param('answerId') answerId: string
  ) {
  return this.answerService.evaluateSubmission(answerId);
  }

}
