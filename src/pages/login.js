//import './style/login.css'
import { styled, keyframes } from '@mui/system';
import {Box,ListItem,Modal,Avatar,Badge,Stack, Typography,TextField, CircularProgress, Button} from '@mui/material'
import React, { useEffect, useState,useContext } from "react";
import { useNavigate } from 'react-router-dom';
import authAxois from '../requestHandler';
import { toast, ToastContainer } from 'react-toastify';
import { UserContext } from '../context/userContext';
import io from 'socket.io-client'

// key frame from materail ui for animating bingo

if(!localStorage.getItem("themeValue")){
    localStorage.setItem("themeValue","black")
}

const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-30px);
  }
  60% {
    transform: translateY(-15px);
  }
`;

const AnimatedListItem = styled(ListItem)`
  animation: ${bounce} 2s infinite;
  animation-delay: ${props => props.delay || '0s'};
`;

//// code for socket connection
const socket=null

/// style from material ui
const StyledBadge = styled(Badge)(({ theme }) => ({
   '& .MuiBadge-badge': {
     backgroundColor: 'black',
     color: '#44b700',
     boxShadow: `0 0 0 2px #44b700`,
     '&::after': {
       position: 'absolute',
       top: 0,
       left: 0,
       marginLeft:'-154px',
       width: '100%',
       height: '100%',
       borderRadius: '50%',
       animation: 'ripple 1.2s infinite ease-in-out',
       border: '1px solid currentColor',
       content: '""',
     },
   },
   '@keyframes ripple': {
     '0%': {
       transform: 'scale(.8)',
       opacity: 1,
     },
     '100%': {
       transform: 'scale(2.4)',
       opacity: 0,
     },
   },
 }));

 const SmallAvatar = styled(Avatar)(({ theme }) => ({
   width: 8,
   height: 8,
   border: `2px solid #44b700`,
   marginLeft:'-350px'
 }));

const Login=()=>{
  const [phone,setPhone]=useState()
  const [name,setName]=useState();
  const [password,setPassword]=useState();
  const [progress,setProgress]=useState('none'); 
  const {user,updateUser}=useContext(UserContext)

  const navigate=useNavigate()
  
  const handleCasherLogin=()=>{
    const info={
        name:name,
        passwords:password
    }

    console.log(info)
    setProgress('block');
    toast("your login is in progress.....") 
   
    authAxois.post('/auth/casher/login',info).then((response)=>{
     setProgress('block')
      const stt=response.data.statuss;
      console.log(response.data.data[0])
      sessionStorage.setItem('vb',response.data.data[0].casher_name)
      sessionStorage.setItem('sname',response.data.data[0].date)
      
      const newUpdates={...user,wallet:response.data.data[0].wallet}
      sessionStorage.setItem('name',user.name)
      sessionStorage.setItem('wallet',parseInt(response.data.data[0].wallet))
      updateUser(newUpdates)
      
      if(stt==='2xx') {
         sessionStorage.setItem('name',info.name)
         localStorage.setItem('gameNumber',0);
         sessionStorage.setItem('gameNumber',0)
         localStorage.setItem("themeValue","black")
         navigate('/home/gameboard')
      }else{
        document.querySelector('.button').classList.remove('button--loading');
        toast.error('WRONG USERNAME PASSWORD COMBINATION')
        setProgress('none')
      }
    }).catch((e)=>{
       toast.error("Cheack Your Network Connection OR \nContact Your Service Provider")
       setProgress('none')
    })
  }

  const handleAdminLogin=()=>{
    const info={
        phone:phone,
        password:password
    }
    console.log(info)
  }

  return(
    <div style={{ 
      backgroundColor:'rgb(11, 9, 42)', 
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%'
    }}>
      <ToastContainer/>   
      
      {/* Desktop View */}
      <Box sx={{
        display: { md: 'flex', xs: 'none' },
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
          maxWidth: '400px',
          padding: '20px'
        }}>
          <div className="animate"></div>

          <div style={{
            width: '100%',
            marginTop: '-20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
<Typography 
  variant="h1"
  sx={{
    fontSize: { 
      xs: '1.5rem',   // text-2xl (24px)
      sm: '1.875rem'  // sm:text-3xl (30px)
    },
    fontWeight: 'bold',
    fontSynthesis:"10px",
    //marginTop:"-20px",
   // background: 'linear-gradient(180deg,rgb(248, 225, 94),rgb(185, 146, 56))',
   background:'linear-gradient(to bottom, #fff521 35%, #9d9302 75%)', 
   color: 'rgb(31 41 55 / var(--tw-text-opacity))',
   WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    textFillColor: 'transparent',
    display: 'inline-block', // Needed for gradient to work properly
    padding: '0px 15px', // Add some padding for better visual appearance
   top:"-20px",

   
  }}
>
  LIYU BINGO
</Typography><br/>
            <Typography sx={{
              color: '#fff',
              fontSize: '13px',
            //  fontSize: '13px',
              fontWeight:"bold",
              width: '100%',
              textAlign: 'left',
              maxWidth: '300px',
              marginLeft:'-55px',
            }}>
              Username:
            </Typography> 
            <input 
              value={name} 
              onChange={(e)=>{setName(e.target.value)}} 
              placeholder='User Name' 
              style={{
                backgroundColor: "#fff",
                width: "100%",
                maxWidth: "500px",
                borderRadius: "5px",
                color: "black",
                padding: "15px",
                marginTop: "5px",
                border: "none"
              }}
            />
            
            <Typography sx={{
              color: '#fff',
              fontSize: '13px',
              fontWeight:"bold",
              width: '100%',
              textAlign: 'left',
              maxWidth: '300px',
              marginTop: '20px',
              marginLeft:'-55px',
            }}>
              Password:
            </Typography>
            <input 
              type='password' 
              onChange={(e)=>{setPassword(e.target.value)}} 
              placeholder='password' 
              style={{
                backgroundColor: "#fff",
                width: "100%",
                maxWidth: "500px",
                borderRadius: "5px",
                color: "black",
                padding: "15px",
                marginTop: "5px",
                border: "none"
              }}
            />
            
            <div style={{
              width: '100%',
              maxWidth: '500px',
              marginTop: '30px'
            }}>         
              <button 
                onClick={handleCasherLogin} 
                style={{
                  width: "100%",
                  padding: "15px",
                  borderRadius: "5px",
                  border: "none",
                  background: "#1976d2",
                  color: "white",
                  fontWeight: "bold",
                  fontSize:"15px",
                  cursor: "pointer",
                  position: "relative",
                  marginLeft:"-0px"
                }}
              >
                <CircularProgress 
                  style={{
                    display: progress,
                    position: "absolute",
                    marginLeft: "100px",
                    color: "#fff"
                  }}
                  size={20}
                />
                Login
              </button>
            </div>   
          </div>
        </div>
      </Box>

      {/* Mobile View */}
      <Box sx={{
        display: { xs: 'flex', md: 'none' },
        width: '90%',
        maxWidth: '400px',
        margin: 'auto',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Box sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <div class="firefly" style={{ marginTop: '0px' }}>
            <div class="head"></div>
            <div class="wing left"></div>
            <div class="wing right"></div>
            <div class="glow"></div>
            <div class="shadow"></div>
          </div>

          <div style={{
            marginTop: '20px',
            width: '100%',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <Box sx={{
              height: { xs: '200px', md: '200px', xl: '300px' }
            }}>
              <Stack direction="row" sx={{
                fontSize: '40px',
                fontWeight: 'bold',
                color: 'gold',
                marginTop: '20px',
                justifyContent: 'center'
              }}>
                <AnimatedListItem delay="0s">B</AnimatedListItem>
                <AnimatedListItem delay="0.2s">I</AnimatedListItem>
                <AnimatedListItem delay="0.4s">N</AnimatedListItem>
                <AnimatedListItem delay="0.6s">G</AnimatedListItem>
                <AnimatedListItem delay="0.8s">O</AnimatedListItem>
              </Stack>
            </Box>
          </div>

          <div style={{
            backgroundColor: '#f1fafa',
            width: '100%',
            padding: '20px',
            borderRadius: '10px',
            marginTop: '20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <h1 style={{ textAlign: 'center' }}>Bingo Bet</h1>
            <Typography variant='h6' sx={{
              color: 'black',
              textAlign: 'center',
              width: '100%'
            }}>
              Login with
            </Typography>
            <input 
              value={name} 
              onChange={(e)=>{setName(e.target.value)}} 
              placeholder='User Name' 
              style={{
                padding: '10px',
                margin: '10px 0',
                width: '100%',
                maxWidth: '300px',
                borderRadius: '5px',
                border: '1px solid #ccc'
              }}
            />
            <input 
              type='password' 
              onChange={(e)=>{setPassword(e.target.value)}} 
              placeholder='password' 
              style={{
                padding: '10px',
                margin: '10px 0',
                width: '100%',
                maxWidth: '300px',
                borderRadius: '5px',
                border: '1px solid #ccc'
              }}
            />
            <div style={{ width: '100%', maxWidth: '300px', marginTop: '20px' }}>         
              <button 
                onClick={handleCasherLogin} 
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '5px',
                  border: 'none',
                  background: '#1976d2',
                  color: 'white',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  position: 'relative'
                }}
              >
                <CircularProgress 
                  sx={{
                    display: progress,
                    color: 'gold',
                    position: 'absolute',
                    right: '10px'
                  }}
                  size={20}
                />
                Casher Login
              </button>
            </div>   
          </div>
        </Box>
      </Box>
    </div>
  )
}

export default Login;