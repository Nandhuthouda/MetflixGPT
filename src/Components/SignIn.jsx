import React, { useState ,useRef} from 'react'
import {validate} from '../assets/validate'
const SignIn = () => {
  const [IsSignIn, setIsSignIn] = useState(true);
  const [errorMessage, seterrorMessage] = useState();
  const email = useRef(null);
  const password = useRef(null);
  

  const HandleAthentication = () =>{
    // console.log(email);
    // console.log(password);
    let msg = validate(email.current.value, password.current.value);
    // console.log(msg);
    seterrorMessage(msg)

  }
  const togglePage = () =>{
    setIsSignIn(!IsSignIn);
  };
  return (
    // <div>Sign in</div>
    // className='absolute justify-center items-center h-screen'
    <div className= 'absolute w-100 h-120 '>
                
          <form onSubmit={(e)=>e.preventDefault()} className='flex flex-col justify-center py-6 opacity-80 bg-black  text-white '>
             <h1 className=' font-stretch-50% font-bold text-2xl px-10 pt-5 pb-5'>{IsSignIn ?"Sign In" : "Sign up"}</h1>
              <div className='opacity-80 w-full flex flex-col items-center mb-5'>
                {/* mail field */}
                {!IsSignIn && <input
                  type="text" 
                  placeholder='Enter Your FullName' 
                  className='mb-5 p-2 w-80 placeholder-white bg-gray-800 border-1 rounded-sm'
                  />
                  
                }
                
                     
                <input ref={email} 
                type="text"
                placeholder='Enter Your Email'
                className=' p-2 w-80 placeholder-white bg-gray-800 border-1 rounded-sm'/>
                
              </div>

              <div className='opacity-80 w-full flex flex-col items-center mb-5'>
                {!IsSignIn &&<input type="password" placeholder='Create a New Password' className='mb-5 p-2 w-80 placeholder-white bg-gray-800  border-1 rounded-sm'/>}
                {IsSignIn &&<input ref={password} type="password" placeholder='Enter Your Password' className=' p-2 w-80 placeholder-white bg-gray-800  border-1 rounded-sm'/>}
                {IsSignIn && <p className='text-red-500 pr-40 '>{errorMessage}</p>}
                {!IsSignIn && <p className='text-red-500 pr-40 '>{errorMessage}</p>}
              </div>

            <div className='flex flex-col justify-center items-center gap-2.5'>
              <button className='w-80 py-2 mx-10 bg-red-700 hover:bg-red-900 text-white font-bold transition duration-300 rounded-sm' onClick={HandleAthentication}>{IsSignIn ? "Sign In" : "Sign Up"}</button>
              <p>OR</p>
              {!IsSignIn && <button className='w-80 p-2.5 placeholder-white bg-gray-700 '>Continue with Google</button>}
              {IsSignIn && <button className='w-80 p-2.5 placeholder-white bg-gray-700 '>Use a sign in-code</button>}
              {IsSignIn &&<u>Forgot Password?</u>}

            </div>
              
            {IsSignIn &&<label className='px-10 py-2.5' ><input type="checkbox"/>Remeber Me</label>}
            <p className='px-10 text-2 py-5' >{IsSignIn ? "New To Netflix? " : "Already registered! "}<span className='font-bold hover:underline cursor-pointer' onClick={togglePage}>{IsSignIn ? "Sign Up Now...." : "Sign In"}</span></p>
            

          </form>
          
    </div>
  )
}

export default SignIn