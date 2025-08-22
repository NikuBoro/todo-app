import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },

  email:{
    type: String,
    required: true,
    unique: true
  },
  password:{ //hashing happens in the controller; hiding from query results happens in the model
    type: String,
    required: true,
    select: false,
  },
  token:{
    type: String
  }

});

const User = mongoose.model("User", userSchema);
export default User;