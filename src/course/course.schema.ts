import { Prop,Schema,SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Types } from "mongoose";

@Schema()
export class Course{
    @Prop({required:true})
    title:string

    @Prop()
    description:string

    @Prop()
    duration:string

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Student' })
    teacher: Types.ObjectId;
    @Prop({
        type: [
        {
          _id:false,
          assignment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment' }, 
        }
        ],
        default: undefined
        })
        assignments: {
        assignment: Types.ObjectId;
      }[];
    
}
export const CourseSchema= SchemaFactory.createForClass(Course)