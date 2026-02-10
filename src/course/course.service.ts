import { Model } from 'mongoose';
import { Course } from './course.schema';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { createCourseDto } from './dto/course.dto';
import { Student, StudentDocument } from 'src/student_signup/student.schema';
import { UpdateDto } from './dto/update.dto';

@Injectable()
export class CourseService {
  constructor(
    @InjectModel(Course.name) private courseModel: Model<Course>,
    @InjectModel(Student.name) private studentModel: Model<StudentDocument>,
  ) {}

  async createCourse(dto: createCourseDto) {
    return this.courseModel.create(dto);
  }

  async assignCourseToStudents(courseId: string, studentId: string[]) {
    const results: any[] = [];
    for (const id of studentId) {
      const updatedStudent = await this.studentModel
        .findByIdAndUpdate(
          id,
          {
            $addToSet: {
              courses: { enrolledCourse: courseId, assignedOn: new Date() },
            },
          },
          { new: true },
        )
        .populate({
          path: 'courses.enrolledCourse',
          populate: [
            {
              path: 'teacher',
              select: 'name email role',
            },
            {
              path: 'assignments.assignment',
              select:
                'title questions.questionId questions.questionText questions.questionType questions.options', // HIDE correctAnswer
            },
          ],
        })
        .lean();
      if (updatedStudent) {
        results.push(updatedStudent);
      }
    }
    return {
      message: 'Course assigned to students successfully',
      students: results,
    };
  }

  async getCourse(courseId: string) {
    return this.courseModel.findById(courseId).lean();
  }

  async getAllCourses() {
    return this.courseModel.find().lean();
  }
  async updateCourse(id: string, dto: UpdateDto) {
    const course = await this.courseModel.findByIdAndUpdate(
      id,
      { $set: dto },
      { new: true },
    );
    if (!course) {
      throw new NotFoundException('Course not found!');
    }
    return course;
  }

  async deleteCourse(id: string) {
    const course = await this.courseModel.findById(id);
    if (!course) {
      throw new NotFoundException('Course not found');
    }
    await this.courseModel.findByIdAndDelete(id);
    return { message: 'Course deleted successfully' };
  }

  async getDashboardCount() {
    const [userCount, courseCount] = await Promise.all([
      this.studentModel.aggregate([
        {
          $match: {
            role: { $in: ['student', 'teacher'] },
          },
        },
        {
          $group: {
            _id: null,
            totalStudent: {
              $sum: {
                $cond: [{ $eq: ['$role', 'student'] }, 1, 0],
              },
            },
            totalTeacher: {
              $sum: {
                $cond: [{ $eq: ['$role', 'teacher'] }, 1, 0],
              },
            },
          },
        },
        { $project: { _id: 0 } },
      ]),

      this.courseModel.aggregate([
        {
          $group: {
            _id: null,
            totalCourse: { $sum: 1 },
          },
        },
        { $project: { _id: 0 } },
      ]),
    ]);

    return {
      totalStudent: userCount[0]?.totalStudent || 0,
      totalTeacher: userCount[0]?.totalTeacher || 0,
      totalCourse: courseCount[0]?.totalCourse || 0,
    };
  }

  async mapAssignmentToCourse(courseId: string, assignmentId: string) {
    const updatedCourse = await this.courseModel
      .findByIdAndUpdate(
        courseId,
        { $addToSet: { assignments: { assignment: assignmentId } } },
        { new: true },
      )
      .populate({
        path: 'teacher',
        select: 'name email role',
      })
      .populate('assignments.assignment');
    if (!updatedCourse) {
      throw new NotFoundException('Course not found');
    }
    return {
      message: 'Assignment mapped to course successfully',
      course: updatedCourse,
    };
  }

  async mapTeacherToCourse(courseId: string, teacherId: string) {
    const updateCourse = await this.courseModel
      .findByIdAndUpdate(
        courseId,
        { $set: { teacher: teacherId } },
        { new: true },
      )
      .populate('teacher', 'name email role');

    if (!updateCourse) {
      throw new NotFoundException('Course not found');
    }

    return {
      message: 'Teacher mapped to course successfully',
      course: updateCourse,
    };
  }
}
