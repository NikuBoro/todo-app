import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";


function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigateTo = useNavigate();

  const handleRegister = async (e)=>{
    e.preventDefault();
    try{
      const {data} = await axios.post("http://localhost:4001/user/login",{
        email,
        password
      },{
        withCredentials: true,
        headers:{
          "Content-Type": "application/json"
        }
      })
      console.log(data);

      toast.success(data.message || "Logged in successfully");
      
      
      navigateTo("/")
      
      localStorage.setItem("jwt", data.token);

      setEmail("")
      setPassword("")


    }catch(error){

      console.log(error);

      toast.error(error.response.data.errors || "Login failed");
    }
  }

  return (

   <div className="flex h-screen items-center justify-center bg-gray-100">

     <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">

      <h2 className="text-2xl font-semibold mb-5 text-center">Login</h2>

      <form onSubmit={handleRegister}>
        
        <div className="mb-4">
          <label className="block mb-2 font-semibold" htmlFor="">Email</label>
          <input className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-semibold" htmlFor="">Password</label>
          <input className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" type="password" placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        </div>

        <button type="submit" className="w-full text-white bg-blue-600 hover:bg-blue-900 duration-300 rounded-xl font-semibold p-3 ">Login</button>

        <p className="mt-4 text-center text-gray-600">New user? <Link className="text-blue-600 hover:underline" to="/signup">Signup</Link> </p>
      </form>
    </div>

   </div>
  )
}
export default Login;