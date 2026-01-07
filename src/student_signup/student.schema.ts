import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";

export type StudentDocument = Student & Document;

export type UserRole = 'admin' | 'teacher' | 'student';

@Schema({ timestamps: true })
export class Student {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop()
  age?: number;

  @Prop({ required: true, enum: ['admin', 'teacher', 'student'], default: 'student' })
  role: UserRole;
  @Prop({
    type: [
    {
      _id:false,
      enrolledCourse: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
      assignedOn: { type: Date, default: Date.now } 
    }
    ],
    default: undefined
    })
    courses: {
    enrolledCourse: Types.ObjectId;
    assignedOn: Date;
  }[];
}

export const StudentSchema = SchemaFactory.createForClass(Student);
