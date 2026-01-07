import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({timestamps:true})
export class Assignment{

    @Prop({required:true})
    title:string
    @Prop({
    type: [
      {
        questionId: { type: Number, required: true }, 
        questionText: { type: String, required: true },
        questionType: {type: String,enum: ['boolean', 'mcq'],required: true},
        options: {type: [String],default: undefined},
        correctAnswer: { type: String, required: true } 
      }
    ],
    })
    questions: {
    questionId: number;
    questionText: string;
    type: 'boolean' | 'mcq';
    options?: string[];
    correctAnswer:string
 }[];
}

export const AssignmentSchema = SchemaFactory.createForClass(Assignment);
