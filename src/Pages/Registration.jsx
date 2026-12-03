import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAuth, createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { getDatabase, ref, set } from "firebase/database";
import { CircularProgress } from 'react-loader-spinner';
import { toast, ToastContainer } from 'react-toastify';

function Registration() {


    const auth = getAuth();
    const db = getDatabase();
    let [name, setName] = useState('')
    let [email, setEmail] = useState('')
    let [password, setPassword] = useState('')
    let [cpassword, setCpassword] = useState('')
    const navigate = useNavigate()
    let [loader, setLoader] = useState(false)


    let [nameError,setNameError] = useState('')
    let [emailError,setEmailError] = useState('')
    let [passwordError,setPasswordError] = useState('')
    let [cPasswordError,setCPasswordError] = useState('')





    let signup = () => {
        
        if(!name){
            setNameError("Enter your Name")
        }
     
        if(!email){
            setEmailError("Enter your Email")
        }
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
            setEmailError("Enter a valid Email")
        }
        if(!password){
            setPasswordError("Enter your Password")
        }
        else if(!/^(?=.*[a-z])/.test(password)){
            setPasswordError("Write a small letter")
        }
        else if(!/^(?=.*[A-Z])/.test(password)){
            setPasswordError("Write a capital letter")
        }
        else if(!/(?=.*\d)/.test(password)){
            setPasswordError("Write a digit")
        }
        if(!cpassword){
            setCPasswordError("coufirm your password")
        }
        else if(cpassword !== password){
            setCPasswordError("confirm password is matched main password")
        }
        


        if(name && email && password && cpassword && /^(?=.*[a-z])/.test(password) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && /^(?=.*[A-Z])/.test(password) && /(?=.*\d)/.test(password) && cpassword === password){
               setLoader(true)

        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                // ...
                toast.success("Registration Success")
                setName('')
                setEmail('')
                setPassword('')
                setCpassword('')
                setLoader(false)
                setTimeout(() => {
                    
                    navigate("/")
                }, 1000);
                sendEmailVerification(auth.currentUser)
                set(ref(db, 'users/'), {
                    email: email,
                });
            }
            )
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                // ..
                setName('')
                setEmail('')
                setPassword('')
                setCpassword('')
                setLoader(false)
                if(errorCode.includes('already')){

                    toast.error("Email Already In use")
                }
            });
        }

     


    }




    return (
        <>
            <div className='flex flex-col justify-center w-4/10 mx-auto gap-y-3 bg-blue-200 items-center py-14 rounded-xl'>
                <h1 className='font-bold text-4xl mb-7'>Sign Up</h1>
                <input type="text" name="" id="" className={`w-8/10 py-2 px-3 border ${nameError?'border-[red]':'border-[#00000009]'}`} placeholder='Name' onChange={(e) => {
                    setName(e.target.value)
                    setNameError('')
                }}
                    value={name}
                />
                {
                    nameError
                    ?<p className='text-red-600 text-center'>{nameError}</p>
                    :''
                }
                <input type="email" name="" id="" className={`w-8/10 py-2 px-3 border ${emailError?'border-[red]':'border-[#00000009]'}`} placeholder='Email' onChange={(e) => {
                    setEmail(e.target.value)
                    setEmailError('')
                }}
                    value={email}
                />
                {
                    emailError
                    ?<p className='text-red-600 text-center'>{emailError}</p>
                    :''
                }
                <input type="password" name="" id="" className={`w-8/10 py-2 px-3 border ${passwordError?'border-[red]':'border-[#00000009]'}`} placeholder='Password' onChange={(e) => {
                    setPassword(e.target.value)
                    setPasswordError('')
                }}
                    value={password}
                />
                {
                    passwordError
                    ?<p className='text-red-600 text-center'>{passwordError}</p>
                    :''
                }
                <input type="password" name="" id="" className={`w-8/10 py-2 px-3 border ${cPasswordError?'border-[red]':'border-[#00000009]'}`} placeholder='Confirm Password' onChange={(e) => {
                    setCpassword(e.target.value)
                    setCPasswordError('')
                }}
                    value={cpassword}
                />
                {
                    cPasswordError
                    ?<p className='text-red-600 text-center'>{cPasswordError}</p>
                    :''
                }
                 {
                loader
                    ?
                    <div className='text-center'><CircularProgress
                        height="30"
                        width="30"
                        color="black"
                        ariaLabel="circular-progress-loading"
                        wrapperStyle={{}}
                        wrapperClass="wrapper-class"
                        visible={true}
                        strokeWidth={2}
                        animationDuration={1}
                    /></div>

                    : ''
            }
                <button className='py-1 px-5 bg-blue-500 text-white rounded-md' onClick={signup}>Sign Up</button>
                <p>I have already account . <Link to={"/"}><span className='text-blue-600 font-[arial] cursor-pointer'>Login</span></Link> </p>
            </div>
           
            <ToastContainer/>
        </>
    )
}

export default Registration
