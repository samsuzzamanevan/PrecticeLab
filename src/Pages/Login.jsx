import React, { useEffect, useState } from 'react'
import { FaFacebook } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { Link, useNavigate } from 'react-router-dom'
import { getAuth, signInWithEmailAndPassword, sendPasswordResetEmail,GoogleAuthProvider,signInWithPopup  } from "firebase/auth";
import { toast, ToastContainer } from 'react-toastify';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Typography from '@mui/material/Typography';
import { getDatabase, ref, onValue } from "firebase/database";

function Login() {

    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        border: '2px solid #000',
        boxShadow: 24,
        p: 4,
    };

    const [open, setOpen] = React.useState(false);
    const provider = new GoogleAuthProvider();
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const db = getDatabase();

    let [email, setEmail] = useState('')
    let [password, setPassword] = useState('')
    let [loader, setLoader] = useState(false)
    const auth = getAuth();
    const navigate = useNavigate()



    let login = () => {
        setLoader(true)
        console.log(email, password)
        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                setLoader(false)
                setEmail('')
                setPassword('')
                // ...
                if (user.emailVerified) {

                    navigate("/home")
                } else {
                    toast("verify your Email")
                }
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                toast.error(errorCode)
            });
    }


    let [resetEmail, setResetEmail] = useState('')
    let [resetError, setResetError] = useState('')
    let [arr2, setArr2] = useState([])

    useEffect(() => {
        const starCountRef = ref(db, 'users/');
        onValue(starCountRef, (snapshot) => {
            const data = snapshot
            let arr = []
            data.forEach(item=>{
                arr.push(item.val())
            })
            setArr2(arr)
          
        });

    }, [])


    console.log(arr2)

    let reset = () => {
        if (!resetEmail) {
            setResetError("Enter your Email")
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail)) {
            setResetError("Enter a Valid Email")
        }

        if (resetEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail)) {
          if(arr2.includes(resetEmail)){
            sendPasswordResetEmail(auth, resetEmail)
                .then(() => {
                    // Password reset email sent!
                    // ..
                    toast.success("Check Your Mail")
                    handleClose()
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    toast.error(errorCode)
                    handleClose()
                    // ..
                });
          }
          else{
            toast.error("Your Email is Not found")
          }
        }
    }


    let google = ()=>{
        signInWithPopup(auth, provider)
        .then((result) => {
        
          const credential = GoogleAuthProvider.credentialFromResult(result);
          const token = credential.accessToken;
          
          const user = result.user;
          navigate('/home')
          
          // ...
        }).catch((error) => {
          
          const errorCode = error.code;
          const errorMessage = error.message;
      
          const email = error.customData.email;
          
          const credential = GoogleAuthProvider.credentialFromError(error);
          
        });
    }

    return (
        <>
            <div className='flex flex-col justify-center w-4/10 mx-auto gap-y-3 bg-blue-200 items-center py-14 rounded-xl'>
                <div>
                    <button className='py-1 px-5 bg-yellow-100 text-black flex items-center gap-x-2.5 rounded-md' onClick={google}><FcGoogle /> Continue With Google</button>
                    <button className='py-1 px-5 bg-yellow-100 text-black flex items-center gap-x-2.5 mt-2.5 rounded-md'><FaFacebook className='text-blue-600' /> Continue With Facebook</button>
                </div>
                <div className='h-px w-8/10 bg-[#000000]'>

                </div>

                <h1 className='font-bold text-4xl mb-7'>Login</h1>
                <input type="email" name="" id="" className='w-8/10 py-2 px-3 border border-[#00000009]' placeholder='Email' onChange={(e) => setEmail(e.target.value)} value={email} />
                <input type="password" name="" id="" className='w-8/10 py-2 px-3 border border-[#00000009]' placeholder='Password' onChange={(e) => setPassword(e.target.value)} value={password} />
                <button className='py-1 px-5 bg-blue-500 text-white rounded-md' onClick={login}>Login</button>
                <p className='font-semibold text-base text-center cursor-pointer' onClick={handleOpen}>Reset Password</p>
                <p>I have no account ? <Link to={"/signup"}><span className='text-blue-600 font-[arial] cursor-pointer'>SignUp</span></Link> </p>
            </div>
            <Modal
                aria-labelledby="transition-modal-title"
                aria-describedby="transition-modal-description"
                open={open}
                closeAfterTransition
                slots={{ backdrop: Backdrop }}
                slotProps={{
                    backdrop: {
                        timeout: 500,
                    },
                }}
            >
                <Fade in={open}>
                    <Box sx={style}>
                        <Typography id="transition-modal-title" variant="h6" component="h2">
                            Enter Your Email
                        </Typography>
                        <input type="email" placeholder='Enter Your Email' className={`block w-8/10 my-3.5 px-3 py-1.5 border ${resetError ? 'border-[red]' : 'border-[#00000009]'} `} onChange={(e) => {
                            setResetEmail(e.target.value)
                            setResetError("")
                        }} />
                        {
                            resetError
                                ? <p className='text-center text-red-500'>{resetError}</p>
                                : ''
                        }
                        <button className='py-1 px-5 bg-blue-500 text-white rounded-md me-2' onClick={handleClose}>Cancel</button>
                        <button className='py-1 px-5 bg-blue-500 text-white rounded-md' onClick={reset}>Reset</button>
                    </Box>
                </Fade>
            </Modal>
            <ToastContainer />
        </>
    )
}

export default Login
