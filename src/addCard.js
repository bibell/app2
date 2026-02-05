import React, { useState } from "react";
import { Button, TextField, Grid, Typography, Box,ListItem,Stack,Modal,Slide } from "@mui/material";
import authAxois from "./requestHandler";

import DashboardIcon from "@mui/icons-material/Dashboard";
import CasinoIcon from "@mui/icons-material/Casino";
import AddCardIcon from "@mui/icons-material/AddCard";
import ViewListIcon from "@mui/icons-material/ViewList";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import CloseIcon from "@mui/icons-material/Close";
import ethio from './images/ethio.jpg'
import money2 from './images/money2.png'
import {ToastContainer,toast} from "react-toastify"

import {CircularProgress} from "@mui/material";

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
//import { useNavigate as navigate} from "react-router-dom";
import { withRouter } from "./routers.js";
import { Navigate,Link, useNavigate } from "react-router-dom";


import VisibilityIcon from "@mui/icons-material/Visibility";



const AddCard = () => {
  const [bingoCard, setBingoCard] = useState({
    B: Array(5).fill(""),
    I: Array(5).fill(""),
    N: ["", "", "FREE", "", ""],
    G: Array(5).fill(""),
    O: Array(5).fill("")
  });
  const [cardValue, setCardValue] = useState("");
  const [modernSideBar,setModerSideBar]=useState(false);
  const [progress,setProgress]=useState('none')

  const navigate=useNavigate();
 const handleClose=()=>{
     setModerSideBar(false)
 }

  const handleInputChange = (letter, index, value) => {
    if (letter === "N" && index === 2) return;
    
    const newValue = value.replace(/\D/g, ""); // Only allow numbers
    setBingoCard(prev => ({
      ...prev,
      [letter]: prev[letter].map((item, i) => 
        i === index ? newValue : item
      )
    }));
  };

const handleSubmit = async () => {
    setProgress('block')
    try {
      // Validate all fields are filled (except N3)
      const isValid = Object.entries(bingoCard).every(([letter, letterArray]) => 
        letterArray.every((num, i) => 
          letter === "N" && i === 2 ? true : num !== ""
        )
      );

      if (!isValid) {
        alert("Please fill all numbers in the BINGO card");
        return;
      }

      if (!cardValue) {
        alert("Please enter a Card ID");
        return;
      }

      // Prepare data in the format backend expects
      const cardData = {
        userId: sessionStorage.getItem('name'),
        cardName: `card${cardValue}`,
        b: bingoCard.B.map(Number),
        i: bingoCard.I.map(Number),
        n: bingoCard.N.map(val => val === "FREE" ? "FREE" : Number(val)),
        g: bingoCard.G.map(Number),
        o: bingoCard.O.map(Number)
      };

      const cardDatas=JSON.stringify(cardData)
      console.log(cardData)

     authAxois.post("/api/bingo/cards", cardData).then((res)=>{
       setProgress('none')
       console.log("response is comming from the backend!"); 
       console.log(res)
       toast.success(res.data.message)
      
       setBingoCard({
        B: Array(5).fill(""),
        I: Array(5).fill(""),
        N: ["", "", "FREE", "", ""],
        G: Array(5).fill(""),
        O: Array(5).fill("")
       })

       setCardValue("");
    }).catch((e)=>{
      setProgress('none')
       console.log("unable to send the values")
       toast.error("The Card Already Exist")
       console.log(e)
    });
      
    

    } catch (error) {
      console.error("Error saving card:", error);
      alert("Failed to save BINGO card");
    }
  };

  return (
    <Box sx={{ 
      p: 3, 
      maxWidth: "100%", 
      margin: "0 auto",
      width: "100%",
      height: "100%",
      backgroundColor: "#fff",
      display: "flex",
      justifyContent: "center"
    }}>
<ToastContainer />
<Box sx={{
          position:"absolute",
          width:"60px",
          height:"50px",
          padding:"10px",
          marginLeft:"-1470px",
          marginTop:"-10px",
          cursor:"pointer"
      }} onClick={()=>{
          setModerSideBar(true);
      }}>
          <div style={{background:"black",padding:'3px',margin:"3px"}}></div>
          <div style={{background:"black",padding:'3px',margin:"3px"}}></div>
          <div style={{background:"black",padding:'3px',margin:"3px"}}></div>
      </Box>

      <Paper elevation={1} sx={{ p: 3, width: "80%", maxWidth: "400px", height:"700px" }}>
        <Typography variant="h6" gutterBottom sx={{color:'black',fontWeight:"bold"}}>
          Add Cartela
        </Typography>
        <TextField
          placeholder="Card ID"
          value={cardValue}
          onChange={(e) => setCardValue(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
          inputProps={{ maxLength: 50 }}
        />
        
        <Grid container spacing={2} justifyContent="center">
          {["B", "I", "N", "G", "O"].map((letter) => (
            <Grid item xs={2.4} key={letter} sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Typography
                variant="h6"
                fontWeight="bold"
                align="center"
                sx={{ mb: 2, color: "black", marginTop:"10px", fontSize:"20px" }}
              >
                {letter}
              </Typography>
              
              {bingoCard[letter].map((num, index) => (
                letter === "N" && index === 2 ? (
                  <TextField
                    key="N3"
                    value="FREE"
                    inputProps={{ 
                      style: { 
                        fontSize: "15px",
                        textAlign: "center",
                        backgroundColor: "#f0f0f0",
                        cursor: "not-allowed"
                      } 
                    }}
                    sx={{ 
                      mb: 1, 
                      width: "60px",
                      "& .MuiInputBase-input": {
                        py: 1.0
                      },
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "rgba(0, 0, 0, 0.23)"
                      }
                    }}
                    variant="outlined"
                    size="small"
                    disabled
                  />
                ) : (
                  <TextField
                    key={`${letter}-${index}`}
                    value={num}
                    onChange={(e) => handleInputChange(letter, index, e.target.value)}
                    placeholder={`${letter.toLowerCase()}${index + 1}`}
                    inputProps={{ 
                      maxLength: 2,
                      style: { fontSize: "15px", textAlign: "center" } 
                    }}
                    sx={{ 
                      mb: 1, 
                      width: "60px",
                      "& .MuiInputBase-input": {
                        py: 1.0
                      },
                      "& .MuiInputLabel-root": {
                        display: "none"
                      },
                      "& .MuiInputBase-root::placeholder": {
                        color: "rgba(0, 0, 0, 0.5)",
                        opacity: 1
                      }
                    }}
                    variant="outlined"
                    size="small"
                  />
                )
              ))}
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 4, display: "flex", justifyContent: "center", gap: 2 }}>
          <Button 
            variant="contained" 
            onClick={handleSubmit}
            sx={{ 
              backgroundColor: "rgb(67, 29, 219)",
              fontSize: "15px",
              padding: "10px 20px",
              "&:hover": { backgroundColor: "rgb(56, 24, 180)" }
            }}
          >
            <CircularProgress size={15} sx={{
                 display:progress,
                 color:"white",
                 marginLeft:"-20px"
            }}/> 
            Add Card
          </Button>
        </Box>
      </Paper>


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

export default AddCard;