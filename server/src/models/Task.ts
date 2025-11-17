import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ITask extends Document {
  user: Types.ObjectId;
  title: string;
  description?: string;
  category?: string;
  dueDate?: Date;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema = new Schema<ITask>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String },
  dueDate: { type: Date },
  completed: { type: Boolean, default: false },
}, { timestamps: true });

export const Task = mongoose.model<ITask>('Task', TaskSchema);
