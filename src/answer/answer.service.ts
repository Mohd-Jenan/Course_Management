import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Answer, AnswerDocument } from './answer.schema';
import { Assignment } from 'src/assignment/assignment.schema';

@Injectable()
export class AnswerService {
  constructor(
    @InjectModel(Answer.name) private answerModel: Model<AnswerDocument>,
    @InjectModel(Assignment.name) private assignmentModel:Model<Assignment>
  ) {}

  async submitAnswers(assignmentId: string,studentId: string,
    submittedAnswers: { questionId: number; answer: string }[],
  ) {
    const existing = await this.answerModel.findOne({ assignment: assignmentId, student: studentId });
    if (existing) {
      existing.submittedAnswers = submittedAnswers;
      existing.status = 'pending';
      return existing.save();
    }
    const newAnswer = await this.answerModel.create({
      assignmentId: new Types.ObjectId(assignmentId),
      studentId: new Types.ObjectId(studentId),
      submittedAnswers,
      status: 'pending',
    });

    return newAnswer;
  }
  async evaluateSubmission(answerId: string) {
  const submission = await this.answerModel.findById(answerId);
  if (!submission) throw new NotFoundException('Submission not found');

  const assignment = await this.assignmentModel.findById(submission.assignmentId).lean();
  if (!assignment) throw new NotFoundException('Assignment not found');

  let score = 0;

  submission.submittedAnswers.forEach((submitted) => {
    const correctQ = assignment.questions.find(q => q.questionId === submitted.questionId);
    if (correctQ && submitted.answer === correctQ.correctAnswer) {
      score += 1; 
    }
  });

  submission.score = score;
  submission.status = 'evaluated';
  await submission.save();

  return submission;
}


}