import mongoose from 'mongoose';
import { randomUUID } from 'crypto';

const taskSchema = new mongoose.Schema({
    _id: { type: String, default: () => randomUUID() },
    title: { type: String, required: true },
    description: String,
    status: { type: String, default: 'Pending' }
});

taskSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;
    }
});

export default mongoose.model('Task', taskSchema);