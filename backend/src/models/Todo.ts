import mongoose, { Document } from 'mongoose';

interface ITodo extends Document {
  title: string;
  completed: boolean;
}

const TodoSchema = new mongoose.Schema<ITodo>({
  title: {
    type: String,
    required: [true, 'Todo title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  completed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  versionKey: false
});

export default mongoose.model<ITodo>('Todo', TodoSchema);
