import { Schema } from "mongoose";

const TodoSchema = new Schema({
    id: {
    type: Schema.Types.ObjectId
},
    desc: {
    type: String,
    required: true
    },
    status: {
        enum: ["pending", "completed"],
        type: String,
        default: "pending"
    }
})

export const Todo = mongoose.model("Todo", TodoSchema);