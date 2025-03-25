import './style/login.css'
import { styled, keyframes } from '@mui/system';
import {Box,ListItem,Modal,Avatar,Badge,Stack, Typography,TextField, CircularProgress, Button} from '@mui/material'
import React, { useEffect, useState,useContext } from "react";
import { useNavigate } from 'react-router-dom';
import authAxois from '../requestHandler';
import { toast, ToastContainer } from 'react-toastify';
import { UserContext } from '../context/userContext';
import io from 'socket.io-client'

// key frame from materail ui for animating bingo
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

    toast("your login is in progress.....") 
   
   
    
    authAxois.post('/auth/casher/login',info).then((response)=>{
     //const usrinfo=JSON.parse(response.data.message) 
     //console.log(response.data.statusss)
     setProgress('block')
      const stt=response.data.statuss;
      console.log(response.data.data[0])
      sessionStorage.setItem('vb',response.data.data[0].casher_name)
      sessionStorage.setItem('sname',response.data.data[0].date)
      

      /// now update users context data


      const newUpdates={...user,wallet:response.data.data[0].wallet}
      sessionStorage.setItem('name',user.name)
      sessionStorage.setItem('wallet',parseInt(response.data.data[0].wallet))
      updateUser(newUpdates)
      
     // navigate('/players/board')
     // console.log(usrinfo)
      if(stt==='2xx')
         {
       
         //navigate('/auth/employee/game')
         sessionStorage.setItem('name',info.name)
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

//// handle the auth path


}


    return(<div>

<ToastContainer/>    
<Box sx={{
   display:{md:'block',xs:'none'}
}}>
         <div className='mainBoard'>


<div class="firefly">
  <div class="head"></div>
  <div class="wing left"></div>
  <div class="wing right"></div>
  <div class="glow"></div>
  <div class="shadow"></div>
</div>


          <div className="animate">
  
<Box sx={{
          height:{xs:'200px',md:'200px',xl:'300px',
         
          }}}>
      <Stack direction="row" sx={{
        fontSize: '40px',
        fontWeight: 'bold',
        color: 'gold',
        marginTop: '70px',
        marginLeft:'200px'
      
      }}>
  <AnimatedListItem delay="0s">B</AnimatedListItem>
        <AnimatedListItem delay="0.2s">I</AnimatedListItem>
        <AnimatedListItem delay="0.4s">N</AnimatedListItem>
        <AnimatedListItem delay="0.6s">G</AnimatedListItem>
        <AnimatedListItem delay="0.8s">O</AnimatedListItem>
      
      </Stack>
    </Box>
          </div>

          <div className='animatex' style={{
             margin:'auto',
             marginTop:'-50px'
          }}>
             
                         <Typography sx={{color:'#fff',fontSize:'15px',marginLeft:"40px"}}>Username</Typography> 
                         <input value={name} onChange={(e)=>{setName(e.target.value)}} placeholder='User Name' style={{backgroundColor:"#fff",width:"300px",borderRadius:"5px",color:"black"}}/>
                          <br/>
                         <Typography sx={{color:'#fff',fontSize:'15px',marginLeft:"40px",marginTop:'20px'}}>Password</Typography>
                         <input type='password' onChange={(e)=>{setPassword(e.target.value)}} placeholder='password' style={{backgroundColor:"#fff",width:"300px",borderRadius:"5px",color:"black"}}/>
                         <br/><br/>
                <div className='btnccx'>         
                   <button onClick={handleCasherLogin} style={{
                     width:"65%",
                     marginLeft:"40px"
                   }}><CircularProgress style={{
                    display:progress,
                    backgroundColor:'blue',
                    width:'100%',
                    marginLeft:'100%',
                    color:'#fff'
                   }}/>Login</button>
                  
                </div>   
          </div>

          
         </div>
</Box>

<Box sx={{
   display:{xs:'block',md:'none'},
   width:'90%',
   height:'20%',
   margin:'auto',
   marginTop:'150px'
}}>

<Box sx={{
   width:'300px'
}}>
<div class="firefly" style={{marginTop:'-70px'}}>
  <div class="head"></div>
  <div class="wing left"></div>
  <div class="wing right"></div>
  <div class="glow"></div>
  <div class="shadow"></div>
</div>


          <div className="animatec" style={{
             marginTop:'70px',
             marginLeft:'-20px',
             width:'100px'
          }}>
  
<Box sx={{
          height:{xs:'200px',md:'200px',xl:'300px',
         
          }}}>
      <Stack direction="row" sx={{
        fontSize: '40px',
        fontWeight: 'bold',
        color: 'gold',
        marginTop: '20px',
        marginLeft:'25px'
      
      }}>
  <AnimatedListItem delay="0s">B</AnimatedListItem>
        <AnimatedListItem delay="0.2s">I</AnimatedListItem>
        <AnimatedListItem delay="0.4s">N</AnimatedListItem>
        <AnimatedListItem delay="0.6s">G</AnimatedListItem>
        <AnimatedListItem delay="0.8s">O</AnimatedListItem>
      
      </Stack>
    </Box>
          </div>

          <div className='anima' style={{
              backgroundColor:'#f1fafa',
              width:'95%',
              height:'80%',
              marginLeft:'10px',
              marginTop:'-150px',
              padding:'10px'
          }}>
                <h1 style={{
                   marginLeft:'50px'
                }}>Bingo Bet</h1>
                 <Typography variant='h6' sx={{
                         color:'black',
                         textAlign:'center',
                         width:'100px',
                         marginLeft:'50px'}}>Login with</Typography>
                         <input value={name} onChange={(e)=>{setName(e.target.value)}} placeholder='User Name' style={{
                            padding:'10px',
                            margin:'10px',
                            width:'90%'
                         }}/>
                         <input type='password' onChange={(e)=>{setPassword(e.target.value)}} placeholder='password' style={{
                            padding:'10px',
                            margin:'10px',
                            width:'90%'
                         }}/>
                         <br/><br/>
                <div className='btnc'>         
                   <button onClick={handleCasherLogin} style={{
                     marginLeft:'-50px',
                     width:'200px'
                   }}><CircularProgress sx={{
                    display:progress,
                    color:'gold',
                    width:'50%',
                    marginLeft:'-300px'
                   }}/>Casher Login</button>
                  
                </div>   
          </div>
</Box>


</Box>

    </div>)
}

export default Login;
