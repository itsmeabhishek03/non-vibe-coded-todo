import mongoose, { Schema } from "mongoose";

const TodoSchema = new Schema({
    id: {
        type: Schema.Types.ObjectId
    },
    desc: {
        type: String,
        required: true
    },
    status: {
        enum: ["pending", "in progress", "completed"],
        type: String,
        default: "pending"
    }
});

// create or reuse model to avoid recompilation issues in Next.js hot reload
export const Todo = mongoose.models.Todo || mongoose.model("Todo", TodoSchema);