import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Types, Document } from "mongoose";

export type AnswerDocument = Answer & Document;

@Schema({ timestamps: true })
export class Answer {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true })
  assignmentId: Types.ObjectId;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true })
  studentId: Types.ObjectId;

  @Prop({
    type: [
      {
        _id:false,
        questionId: { type: Number, required: true }, 
        answer: { type: String, required: true } 
      }
    ],
    required: true
  })
  submittedAnswers: {
    questionId: number;
    answer: string;
  }[];

  // Auto-evaluation score (optional)
  @Prop({ type: Number, default: 0 })
  score: number;

  // Status: pending, evaluated
  @Prop({ type: String, enum: ['pending', 'evaluated'], default: 'pending' })
  status: string;
}

export const AnswerSchema = SchemaFactory.createForClass(Answer);
