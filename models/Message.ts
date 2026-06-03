import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMessage extends Document {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    service: string;
    message: string;
    createdAt: Date;
}

const MessageSchema = new Schema<IMessage>({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: false },
    service: { type: String, required: false },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

// Avoid OverwriteModelError in Next.js hot reload
export const Message: Model<IMessage> = mongoose.models.Message || mongoose.model<IMessage>('Message', MessageSchema);
