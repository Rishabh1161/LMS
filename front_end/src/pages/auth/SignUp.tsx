
import logo from "../../assets/logo.jpg";
import google from '../../assets/google.jpg'
import { LuEye } from "react-icons/lu";
import { LuEyeClosed } from "react-icons/lu";
import { useState } from "react";

function SignUp() {
  const [show, setShow] = useState(false)
  return (
    <div className="bg-[#dddbdb] w-screen h-screen flex items-center justify-center gap-3">
      <form
        action=""
        className="w-[90%] md:w-200 h-150 bg-[white] shadow-xl rounded-2xl flex"
      >
        {/* left container */}
        <div className="md:w-[50%] w-full h-full flex flex-col items-center justify-center gap-3">
          <div>
            <h1 className="font-semibold text-black text-2xl">
              Let's get started
            </h1>
            <h2 className="text-[#999797] text-[18px]">Create your account</h2>
          </div>
          <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3">
            <label htmlFor="name" className="font-semibold">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Your name"
              className="border w-full h-[35px] border-[#e7e6e6] text-[15px] px-5"
            />
          </div>
          <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3">
            <label htmlFor="email" className="font-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="border w-full h-[35px] border-[#e7e6e6] text-[15px] px-5"
            />
          </div>
          <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3 relative">
            <label htmlFor="password" className="font-semibold">
              Password
            </label>
            <input
              type={show ? "text" : "password"}
              id="password"
              placeholder="Enter your password"
              className="border w-full h-[35px] border-[#e7e6e6] text-[15px] px-5"
            />
            {show ? <LuEye className="absolute w-5 h-5 cursor-pointer right-[5%] bottom-[10%]" onClick={() => setShow(prev => !prev)}/> :
            <LuEyeClosed className="absolute w-5 h-5 cursor-pointer right-[5%] bottom-[10%]" onClick={() => setShow(prev => !prev)}/>}
          </div>
          <div className="flex md:w-[50%] w-[70%] items-center justify-between">
            <span className="px-2.5 py-[5px] border-2 border-[#e7e6e6] rounded-xl cursor-pointer hover:border-black">
              Student
            </span>
            <span className="px-2.5 py-[5px] border-2 border-[#e7e6e6] rounded-xl cursor-pointer hover:border-black">
              Educator
            </span>
          </div>

          <button className="w-[80%] h-10 bg-black text-white cursor-pointer flex items-center justify-center rounded-[5px]">
            SignUp
          </button>

          <div className="w-[80%] flex items-center gap-2">
            <div className="w-[25%] h-[0.5px] bg-[#c4c4c4]"></div>
            <div className="w-[50%] text-[15px] text-[#6f6f6f] flex items-center justify-center">Or continue</div>
            <div className="w-[25%] h-[0.5px] bg-[#c4c4c4]"></div>
          </div>

          <div className="w-[80%] h-10 border border-black rounded-[5px] flex items-center justify-center">
            <img src={google} className="w-[25px]" alt="" />
            <span className="text-[18px] text-gray-500">oogle</span>
          </div>
        </div>

        {/* Right container */}
        <div className="w-[50%] h-full rounded-r-2xl bg-black md:flex items-center justify-center flex-col hidden">
          <img src={logo} alt="logo" className="w-30 shadow-2xl " />
          <span className="text-2xl text-white">B_SCHOOL</span>
        </div>
      </form>
    </div>
  );
}

export default SignUp;
