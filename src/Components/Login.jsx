import React from 'react'
import Header from './Header'
import SignIn from './SignIn'
import NetBg from '../assets/NetBg.jpg'
const Login = () => {
  return (
    <>
    <div className='w-dvw flex justify-center'>    
      
        
        <div>
          <Header/>
        </div>
        <div className='absolute w-screen h-screen flex justify-center items-center '>
          <SignIn/>
        </div>
        <div >
          <img src={NetBg} alt=""/>
        </div>

    
    
    </div>
    </>
  );
}

export default Login