import React, { useState,useEffect } from "react";
import { Button, Modal, Box, Typography, Grid,ListItem,Slide,Stack} from "@mui/material";
import { styled, useTheme } from "@mui/system";
import cards from "./allcards.js";
import { Link,useNavigate } from "react-router-dom";



import DashboardIcon from "@mui/icons-material/Dashboard";
import CasinoIcon from "@mui/icons-material/Casino";
import AddCardIcon from "@mui/icons-material/AddCard";
import ViewListIcon from "@mui/icons-material/ViewList";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import CloseIcon from "@mui/icons-material/Close";
import ethio from './images/ethio.jpg'
import money2 from './images/money2.png'

import {
    //Modal,
    //Slide,
    //Box,
    //Typography,
    //Stack,
    //ListItem,
    ListItemIcon,
    ListItemText,
    IconButton,
    Card, CardContent,
    Zoom,
    Radio,  FormLabel, RadioGroup, FormControlLabel, Paper, Divider,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
  } from "@mui/material";

import { Visibility, VisibilityOff, AttachMoney, TrendingUp, PieChart, Casino } from "@mui/icons-material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import authAxois from "./requestHandler.js";
import { toast } from "react-toastify";

//const cartelas = cards;

// Styled components for better reusability
const StyledButton = styled(Button)(({ theme }) => ({
  fontWeight: "bold",
  textTransform: "none",
  borderRadius: 2,
  margin:"10px",
  padding: theme.spacing(1, 2),
  transition: "background-color 0.3s ease",
  "&:hover": {
    backgroundColor: theme?.palette?.primary?.dark || "#1565c0", // Provide default fallback color
  },
}));

const StyledModal = styled(Modal)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const ModalContent = styled(Paper)(({ theme }) => ({
  width: 450,
  padding: theme.spacing(4),
  borderRadius: 12,
  textAlign: "center",
  outline: "none",
}));

const BingoCardModal = ({ open, onClose, cartela }) => (
  <StyledModal open={open} onClose={onClose}>
    <ModalContent>
      {cartela ? (
        <>
          <Typography variant="h5" fontWeight="bold" mb={3}>
            Viewing {cartela.cardname}
          </Typography>
          <Grid container spacing={2} justifyContent="center">
            {["B", "I", "N", "G", "O"].map((letter) => (
              <Grid item xs={2} key={letter}>
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  sx={{ textDecoration: "underline", mb: 1 }}
                >
                  {letter}
                </Typography>
                {cartela[letter.toLowerCase()].map((num, i) => (
                  <Box
                    key={i}
                    sx={{
                      width: 40,
                      height: 40,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: num === "FREE" ? "#e0e0e0" : "#f5f5f5",
                      borderRadius: 1,
                      mt: 1,
                      boxShadow: 1,
                    }}
                  >
                    <Typography variant="body2" fontWeight="bold">
                      {num}
                    </Typography>
                  </Box>
                ))}
              </Grid>
            ))}
          </Grid>
          <Box mt={4}>
            <StyledButton variant="contained" color="error" onClick={onClose}>
              Close
            </StyledButton>
          </Box>
        </>
      ) : (
        <Typography variant="h6">No cartela found.</Typography>
      )}
    </ModalContent>
  </StyledModal>
);

const ViewCards = () => {
  const theme = useTheme(); // Get theme from MUI
  const [selectedCard, setSelectedCard] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  
  const [modernSideBar,setModerSideBar]=useState(false);
  
  const [cards,setCards]=useState({})
  const [cartelas,setCartela]=useState([])

  const navigate=useNavigate();


  const handleClose=()=>{
     setModerSideBar(false);
  }
  const handleOpenModal = (number) => {
    const cartela = cartelas[number - 1];
    setSelectedCard(cartela);
    setModalOpen(true);
  };

  const fetchData=()=>{
    const userId=sessionStorage.getItem('name')
    authAxois.get(`/api/bingo-cards/${userId}`).then((res)=>{
       console.log(res.data)

  const allResponseCards=[]

   for(let k=0;k<=res.data.length;k++){    
        allResponseCards.push({
            cardname:res.data.cardName,
            b:JSON.parse(res.data.b),
            i:JSON.parse(res.data.i),
            n:JSON.parse(res.data.n),
            g:JSON.parse(res.data.g),
            o:JSON.parse(res.data.o)
           })
        }

      setCartela(allResponseCards)  
      console.log(allResponseCards)
       toast.success('All Bingo Card Retrived')
    }).catch(e=>e)
}

useEffect(()=>{
   fetchData();
},[])

  return (
    <Box
      sx={{
        textAlign: "center",
        padding: 4,
        backgroundColor:"#fff",
        width:"100%",
        //height:"100%",
        minHeight: "105vh",
        marginTop:'-20px',
        
      }}
    >
      <Box sx={{
          position:"absolute",
          width:"60px",
          height:"50px",
          padding:"10px",
          marginLeft:"-30px",
          cursor:"pointer"
      }} onClick={()=>{
        setModerSideBar(true);
      }}>
          <div style={{background:"black",padding:'3px',margin:"3px"}}></div>
          <div style={{background:"black",padding:'3px',margin:"3px"}}></div>
          <div style={{background:"black",padding:'3px',margin:"3px"}}></div>
      </Box>
      <Typography variant="h6" fontWeight="bold" color="black" mb={4} sx={{
         fontSize:"30px",
         marginLeft:"-1080px",
         marginTop:"0px"
      }}>
        Cartela List for {sessionStorage.getItem("name")}
      </Typography>
  <Box style={{
      marginLeft:"-1100px",
      marginTop:"-35px"
  }}>
      <StyledButton 
         variant="contained" 
         color="success" 
         component={Link} 
         to="/home/gameboard"
         style={{ color: "#fff", 
               textDecoration: "none",
               backgroundColor:"#22C55E",
               boarderRadius:"0px",
               fontSize:"15px"
               }}
        >
             New Game
    </StyledButton>

    <StyledButton 
         variant="contained" 
         color="success" 
         component={Link} 
         to="/home/add-cartela"
         style={{ color: "#fff", 
               textDecoration: "none",
               backgroundColor:"#22C55E",
               boarderRadius:"2px",
               fontSize:"15px"
               }}
        >
             Add Cartela
    </StyledButton>

      </Box>


<Box sx={{
  marginTop: "20px",
  width: "100%",
  maxWidth: "100%",
  padding: "0 20px"
}}>
  <Grid container 
    sx={{
      width: '100%',
      marginTop: '0px',
      display: 'flex',
      flexWrap: 'wrap', // This enables wrapping
      gap: '20px', // This replaces the need for mx and mb spacing
    }}>
    {Array.from({ length: cartelas.length }, (_, i) => (
      <Grid item key={i}
        sx={{
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Button
          variant="contained"
          onClick={() => handleOpenModal(i)}
          sx={{
            minWidth: '70px',
            width: '60px',
            height: '40px',
            fontSize: '1.2rem',
            fontWeight: 'semibold',
            backgroundColor: '#3b82f6',
            color: 'white',
            borderRadius: '2px',
            px: 2,
            py: 1,
            transition: 'all 0.3s',
            transform: 'scale(1)',
            '&:hover': {
              backgroundColor: '#2563eb',
              transform: 'scale(1.05)'
            }
          }}
        >
          {i + 1}
        </Button>
      </Grid>
    ))}
  </Grid>
</Box>
      
      <BingoCardModal open={isModalOpen} onClose={() => setModalOpen(false)} cartela={selectedCard} />



      <Modal open={modernSideBar} onClose={handleClose}  BackdropProps={{
    invisible: true
  }}>
  <Slide in={modernSideBar} direction="right">
    <Box
      sx={{
        backgroundColor: "#000300",
        width: "250px",
        height: "100vh",
        padding: "8px",
        color: "white",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        borderRight: "1px solid #1a1a1a"
      }}
    >
      {/* Header with Close Button */}
      <Box sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "8px 16px",
        marginBottom: "8px"
      }}>
        {/*
        <Typography sx={{
          fontSize: "1.2rem",
          fontWeight: "bold",
          color: "#00df9a",
          margin: "3px"
        }}>
          {sessionStorage.getItem("name")} BINGO
        </Typography>
        */}

<Typography sx={{
          fontSize: "1.1rem",
          fontWeight: "bold",
          color: "#00df9a",
          margin: "3px"
        }}>
          LIYU BINGO
        </Typography>
        <IconButton
          onClick={() =>{
            setModerSideBar(false)
          }}
          sx={{
            color: "white",
            fontSize:"10px",
            marginLeft:"20px",
            "&:hover": {
              border: "1px solid white",
              borderRadius: "4px"
            }
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Menu Items */}
      <Stack direction="column" spacing={1} sx={{ marginTop: "8px" }}>
        <ListItem 
          button 
          sx={{
            padding: "2px 10px",
            borderRadius: "12px",
            margin: "4px 0",
            borderBottom: "1px solid #555",
            cursor:"pointer",
            "&:hover": {
              backgroundColor: "#00df9a",
              color: "black",
              transition: "all 0.3s ease"
            }
          }}
          onClick={() => {
            navigate('/home/gameboard')
          }}
        >
          <ListItemIcon sx={{ color: "inherit", minWidth: "30px" }}>
            <DashboardIcon sx={{fontSize:"20px"}} />
          </ListItemIcon>
          <ListItemText 
            primary="DASHBOARD" 
            primaryTypographyProps={{ 
              fontWeight: "bold",
              fontSize: "0.775rem"
            }} 
          />
        </ListItem>

        <ListItem 
          button 
          sx={{
            padding: "2px 10px",
            borderRadius: "12px",
            margin: "4px 0",
            borderBottom: "1px solid #555",
            backgroundColor: "#00df9a",
            color: "black",
            cursor:"pointer",
            "&:hover": {
              backgroundColor: "#00df9a",
              color: "black",
              transition: "all 0.3s ease"
            }
          }}
          onClick={() => {
            navigate('/home/gameboard')
          }}
        >
          <ListItemIcon sx={{ color: "inherit", minWidth: "30px" }}>
            <CasinoIcon sx={{fontSize:"20px"}} />
          </ListItemIcon>
          <ListItemText 
            primary="PLAY BINGO!" 
            primaryTypographyProps={{ 
              fontWeight: "bold",
              fontSize: "0.775rem"
            }} 
          />
        </ListItem>

        <Link to="/home/add-cartela" style={{ textDecoration: 'none', color: 'inherit' }}>
          <ListItem 
            button 
            sx={{
              padding: "2px 10px",
              borderRadius: "12px",
              margin: "4px 0",
              borderBottom: "1px solid #555",
              "&:hover": {
                backgroundColor: "#00df9a",
                color: "black",
                transition: "all 0.3s ease"
              }
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: "36px" }}>
              <VisibilityIcon sx={{fontSize:"20px"}} />
            </ListItemIcon>
            <ListItemText 
              primary="ADD CARD" 
              primaryTypographyProps={{ 
                fontWeight: "bold",
                fontSize: "0.775rem"
              }} 
            />
          </ListItem>
        </Link>

        <Link to="/home/view-cartelas" style={{ textDecoration: 'none', color: 'inherit' }}>
          <ListItem 
            button 
            sx={{
              padding: "2px 10px",
              borderRadius: "12px",
              margin: "4px 0",
              borderBottom: "1px solid #555",
              "&:hover": {
                backgroundColor: "#00df9a",
                color: "black",
                transition: "all 0.3s ease"
              }
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: "30px" }}>
              <ViewListIcon sx={{fontSize:"20px"}} />
            </ListItemIcon>
            <ListItemText 
              primary="CARD LIST" 
              primaryTypographyProps={{ 
                fontWeight: "bold",
                fontSize: "0.775rem"
              }} 
            />
          </ListItem>
        </Link>

        <ListItem 
          button 
          sx={{
            padding: "2px 10px",
            borderRadius: "12px",
            margin: "4px 0",
            borderBottom: "1px solid #555",
            cursor:"pointer",
            "&:hover": {
              backgroundColor: "#00df9a",
              color: "black",
              transition: "all 0.3s ease"
            }
          }}
          onClick={() => {
            this.setState({
              setting: true,
              modernSideBar: false
            })
          }}
        >
          <ListItemIcon sx={{ color: "inherit", minWidth: "36px" }}>
            <SettingsIcon sx={{
                fontSize:"20px"
            }} />
          </ListItemIcon>
          <ListItemText 
            primary="SETTING" 
            primaryTypographyProps={{ 
              fontWeight: "bold",
              fontSize: "0.775rem"
            }} 
          />
        </ListItem>

        <ListItem 
          button 
          sx={{
            padding: "2px 10px",
            borderRadius: "12px",
            margin: "4px 0",
            cursor:"pointer",
            borderBottom: "1px solid #555",
            "&:hover": {
              backgroundColor: "#00df9a",
              color: "black",
              transition: "all 0.3s ease"
            }
          }}
          onClick={() => {
            window.location = '/'
          }}
        >
          <ListItemIcon sx={{ color: "#fff", minWidth: "30px" }}>
            <LogoutIcon sx={{fontSize:"20px",color:"#fff"}} />
          </ListItemIcon>
          <ListItemText 
            primary="LOG OUT" 
            primaryTypographyProps={{ 
              fontWeight: "bold",
              fontSize: "0.775rem",
              color: "#fff"
            }} 
          />
        </ListItem>
      </Stack>
    </Box>
  </Slide>
</Modal>


    </Box>
  );
};

export default ViewCards;
