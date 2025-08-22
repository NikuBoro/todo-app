import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({ 
  text:{
    type: String,
    required: true
  },
  completed:{
    type: Boolean,
    required: true
  },
  user:{
    type: mongoose.Schema.Types.ObjectId, //This means the value stored in user will be an ObjectId (a special kind of 12-byte ID that MongoDB uses for documents).
    ref: "User",  //basically telling Mongoose:“Hey, whenever I look up this field, I should fetch the document from the User model.”
    required: true
  }
})

const Todo = mongoose.model("Todo", todoSchema);
export default Todo;