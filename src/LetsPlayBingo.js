/*
 * Let's Play Bingo
 * App written by Karol Brennan
 * https://karol.dev
 * http://github.com/karolbrennan
 */
import React, { Component,createRef  } from "react";
import _ from "underscore";
import Select from "react-select";
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import { SvgIcon } from '@mui/material';

// Styles and Images
//import logo from "./logo.svg";
//import venmo from "./images/venmo.jpeg";
//import paypal from "./images/paypalme.jpeg";
//import buyacoffee from "./images/buyacoffee.png";
//import "react-select/dist/react-select.css";
// Components
import BingoBoard from "./components/BingoBoard.js";
import Pattern from "./components/Pattern.js";
import BallDisplay from "./components/BallDisplay.js";
// Helpers
import { getLanguageText } from "./helpers.js";
//import allcards from './allcards.js'
import { useState } from "react";
import CustomizedDialogs from './dialog';
import './style/styleCard.css'
import './main.css';
import { format } from 'date-fns';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

/// now import and begin socket io connection
import io from 'socket.io-client'


///// actual bingo numbers......
import b1 from './audio1/b1.mp3';
import b2 from './audio1/b2.mp3';
import b3 from './audio1/b3.mp3';
import b4 from './audio1/b4.mp3';
import b5 from './audio1/b5.mp3';
import b6 from './audio1/b6.mp3';
import b7 from './audio1/b7.mp3';
import b8 from './audio1/b8.mp3';
import b9 from './audio1/b9.mp3';
import b10 from './audio1/b10.mp3';
import b11 from './audio1/b11.mp3';
import b12 from './audio1/b12.mp3';
import b13 from './audio1/b13.mp3';
import b14 from './audio1/b14.mp3';
import b15 from './audio1/b15.mp3';
import b16 from './audio1/b16.mp3';
import b17 from './audio1/b17.mp3';
import b18 from './audio1/b18.mp3';
import b19 from './audio1/b19.mp3';
import b20 from './audio1/b20.mp3';
import b21 from './audio1/b21.mp3';
import b22 from './audio1/b22.mp3';
import b23 from './audio1/b23.mp3';
import b24 from './audio1/b24.mp3';
import b25 from './audio1/b25.mp3';
import b26 from './audio1/b26.mp3';
import b27 from './audio1/b27.mp3';
import b28 from './audio1/b28.mp3';
import b29 from './audio1/b29.mp3';
import b30 from './audio1/b30.mp3';
import b31 from './audio1/b31.mp3';
import b32 from './audio1/b32.mp3';
import b33 from './audio1/b33.mp3';
import b34 from './audio1/b34.mp3';
import b35 from './audio1/b35.mp3';
import b36 from './audio1/b36.mp3';
import b37 from './audio1/b37.mp3';
import b38 from './audio1/b38.mp3';
import b39 from './audio1/b39.mp3';
import b40 from './audio1/b40.mp3';
import b41 from './audio1/b41.mp3';
import b42 from './audio1/b42.mp3';
import b43 from './audio1/b43.mp3';
import b44 from './audio1/b44.mp3';
import b45 from './audio1/b45.mp3';
import b46 from './audio1/b46.mp3';
import b47 from './audio1/b47.mp3';
import b48 from './audio1/b48.mp3';
import b49 from './audio1/b49.mp3';
import b50 from './audio1/b50.mp3';
import b51 from './audio1/b51.mp3';
import b52 from './audio1/b52.mp3';
import b53 from './audio1/b53.mp3';
import b54 from './audio1/b54.mp3';
import b55 from './audio1/b55.mp3';
import b56 from './audio1/b56.mp3';
import b57 from './audio1/b57.mp3';
import b58 from './audio1/b58.mp3';
import b59 from './audio1/b59.mp3';
import b60 from './audio1/b60.mp3';
import b61 from './audio1/b61.mp3';
import b62 from './audio1/b62.mp3';
import b63 from './audio1/b63.mp3';
import b64 from './audio1/b64.mp3';
import b65 from './audio1/b65.mp3';
import b66 from './audio1/b66.mp3';
import b67 from './audio1/b67.mp3';
import b68 from './audio1/b68.mp3';
import b69 from './audio1/b69.mp3';
import b70 from './audio1/b70.mp3';
import b71 from './audio1/b71.mp3';
import b72 from './audio1/b72.mp3';
import b73 from './audio1/b73.mp3';
import b74 from './audio1/b74.mp3';
import b75 from './audio1/b75.mp3';


/// import sound two for woman call
import w1 from './audio2/w1.mp3';
import w2 from './audio2/w2.mp3';
import w3 from './audio2/w3.mp3';
import w4 from './audio2/w4.mp3';
import w5 from './audio2/w5.mp3';
import w6 from './audio2/w6.mp3';
import w7 from './audio2/w7.mp3';
import w8 from './audio2/w8.mp3';
import w9 from './audio2/w9.mp3';
import w10 from './audio2/w10.mp3';
import w11 from './audio2/w11.mp3';
import w12 from './audio2/w12.mp3';
import w13 from './audio2/w13.mp3';
import w14 from './audio2/w14.mp3';
import w15 from './audio2/w15.mp3';
import w16 from './audio2/w16.mp3';
import w17 from './audio2/w17.mp3';
import w18 from './audio2/w18.mp3';
import w19 from './audio2/w19.mp3';
import w20 from './audio2/w20.mp3';
import w21 from './audio2/w21.mp3';
import w22 from './audio2/w22.mp3';
import w23 from './audio2/w23.mp3';
import w24 from './audio2/w24.mp3';
import w25 from './audio2/w25.mp3';
import w26 from './audio2/w26.mp3';
import w27 from './audio2/w27.mp3';
import w28 from './audio2/w28.mp3';
import w29 from './audio2/w29.mp3';
import w30 from './audio2/w30.mp3';
import w31 from './audio2/w31.mp3';
import w32 from './audio2/w32.mp3';
import w33 from './audio2/w33.mp3';
import w34 from './audio2/w34.mp3';
import w35 from './audio2/w35.mp3';
import w36 from './audio2/w36.mp3';
import w37 from './audio2/w37.mp3';
import w38 from './audio2/w38.mp3';
import w39 from './audio2/w39.mp3';
import w40 from './audio2/w40.mp3';
import w41 from './audio2/w41.mp3';
import w42 from './audio2/w42.mp3';
import w43 from './audio2/w43.mp3';
import w44 from './audio2/w44.mp3';
import w45 from './audio2/w45.mp3';
import w46 from './audio2/w46.mp3';
import w47 from './audio2/w47.mp3';
import w48 from './audio2/w48.mp3';
import w49 from './audio2/w49.mp3';
import w50 from './audio2/w50.mp3';
import w51 from './audio2/w51.mp3';
import w52 from './audio2/w52.mp3';
import w53 from './audio2/w53.mp3';
import w54 from './audio2/w54.mp3';
import w55 from './audio2/w55.mp3';

import w56 from './audio2/w56.mp3';
import w57 from './audio2/w57.mp3';
import w58 from './audio2/w58.mp3';
import w59 from './audio2/w59.mp3';
import w60 from './audio2/w60.mp3';
import w61 from './audio2/w61.mp3';
import w62 from './audio2/w62.mp3';
import w63 from './audio2/w63.mp3';
import w64 from './audio2/w64.mp3';
import w65 from './audio2/w65.mp3';
import w66 from './audio2/w66.mp3';
import w67 from './audio2/w67.mp3';
import w68 from './audio2/w68.mp3';
import w69 from './audio2/w69.mp3';
import w70 from './audio2/w70.mp3';
import w71 from './audio2/w71.mp3';
import w72 from './audio2/w72.mp3';
import w73 from './audio2/w73.mp3';
import w74 from './audio2/w74.mp3';
import w75 from './audio2/w75.mp3';


//// import amharic arada call
import mr1 from './audio4/mr1.mp3';
import mr2 from './audio4/mr2.mp3';
import mr3 from './audio4/mr3.mp3';
import mr4 from './audio4/mr4.mp3';
import mr5 from './audio4/mr5.mp3';
import mr6 from './audio4/mr6.mp3';
import mr7 from './audio4/mr7.mp3';
import mr8 from './audio4/mr8.mp3';
import mr9 from './audio4/mr9.mp3';
import mr10 from './audio4/mr10.mp3';
import mr11 from './audio4/mr11.mp3';
import mr12 from './audio4/mr12.mp3';
import mr13 from './audio4/mr13.mp3';
import mr14 from './audio4/mr14.mp3';
import mr15 from './audio4/mr15.mp3';
import mr16 from './audio4/mr16.mp3';
import mr17 from './audio4/mr17.mp3';
import mr18 from './audio4/mr18.mp3';
import mr19 from './audio4/mr19.mp3';
import mr20 from './audio4/mr20.mp3';
import mr21 from './audio4/mr21.mp3';
import mr22 from './audio4/mr22.mp3';
import mr23 from './audio4/mr23.mp3';
import mr24 from './audio4/mr24.mp3';
import mr25 from './audio4/mr25.mp3';
import mr26 from './audio4/mr26.mp3';
import mr27 from './audio4/mr27.mp3';
import mr28 from './audio4/mr28.mp3';
import mr29 from './audio4/mr29.mp3';
import mr30 from './audio4/mr30.mp3';
import mr31 from './audio4/mr31.mp3';
import mr32 from './audio4/mr32.mp3';
import mr33 from './audio4/mr33.mp3';
import mr34 from './audio4/mr34.mp3';
import mr35 from './audio4/mr35.mp3';
import mr36 from './audio4/mr36.mp3';
import mr37 from './audio4/mr37.mp3';
import mr38 from './audio4/mr38.mp3';
import mr39 from './audio4/mr39.mp3';
import mr40 from './audio4/mr40.mp3';
import mr41 from './audio4/mr41.mp3';
import mr42 from './audio4/mr42.mp3';
import mr43 from './audio4/mr43.mp3';
import mr44 from './audio4/mr44.mp3';
import mr45 from './audio4/mr45.mp3';
import mr46 from './audio4/mr46.mp3';
import mr47 from './audio4/mr47.mp3';
import mr48 from './audio4/mr48.mp3';

import mr49 from './audio4/mr49.mp3';
import mr50 from './audio4/mr50.mp3';
import mr51 from './audio4/mr51.mp3';
import mr52 from './audio4/mr52.mp3';
import mr53 from './audio4/mr53.mp3';
import mr54 from './audio4/mr54.mp3';
import mr55 from './audio4/mr55.mp3';
import mr56 from './audio4/mr56.mp3';
import mr57 from './audio4/mr57.mp3';
import mr58 from './audio4/mr58.mp3';
import mr59 from './audio4/mr59.mp3';
import mr60 from './audio4/mr60.mp3';
import mr61 from './audio4/mr61.mp3';
import mr62 from './audio4/mr62.mp3';
import mr63 from './audio4/mr63.mp3';
import mr64 from './audio4/mr64.mp3';
import mr65 from './audio4/mr65.mp3';
import mr66 from './audio4/mr66.mp3';
import mr67 from './audio4/mr67.mp3';
import mr68 from './audio4/mr68.mp3';
import mr69 from './audio4/mr69.mp3';
import mr70 from './audio4/mr70.mp3';
import mr71 from './audio4/mr71.mp3';
import mr72 from './audio4/mr72.mp3';
import mr73 from './audio4/mr73.mp3';
import mr74 from './audio4/mr74.mp3';
import mr75 from './audio4/mr75.mp3';


///// man 2 voice displaying 
import m1 from './audio3/m1.mp3';
import m2 from './audio3/m2.mp3';
import m3 from './audio3/m3.mp3';
import m4 from './audio3/m4.mp3';
import m5 from './audio3/m5.mp3';
import m6 from './audio3/m6.mp3';
import m7 from './audio3/m7.mp3';
import m8 from './audio3/m8.mp3';
import m9 from './audio3/m9.mp3';
import m10 from './audio3/m10.mp3';
import m11 from './audio3/m11.mp3';
import m12 from './audio3/m12.mp3';
import m13 from './audio3/m13.mp3';
import m14 from './audio3/m14.mp3';
//import m14 from './audio3/m15.mp3';
import m15 from './audio3/m15.mp3';
import m16 from './audio3/m16.mp3';
import m17 from './audio3/m17.mp3';
import m18 from './audio3/m18.mp3';
import m19 from './audio3/m19.mp3';
import m20 from './audio3/m20.mp3';
import m21 from './audio3/m21.mp3';
import m22 from './audio3/m22.mp3';
import m23 from './audio3/m23.mp3';
import m24 from './audio3/m24.mp3';
import m25 from './audio3/m25.mp3';
import m26 from './audio3/m26.mp3';
import m27 from './audio3/m27.mp3';
import m28 from './audio3/m28.mp3';
import m29 from './audio3/m29.mp3';
import m30 from './audio3/m30.mp3';
import m31 from './audio3/m31.mp3';
import m32 from './audio3/m32.mp3';
import m33 from './audio3/m33.mp3';
import m34 from './audio3/m34.mp3';
import m35 from './audio3/m35.mp3';
import m36 from './audio3/m36.mp3';
import m37 from './audio3/m37.mp3';
import m38 from './audio3/m38.mp3';
import m39 from './audio3/m39.mp3';
import m40 from './audio3/m40.mp3';
import m41 from './audio3/m41.mp3';

import m42 from './audio3/m42.mp3';
import m43 from './audio3/m43.mp3';
import m44 from './audio3/m44.mp3';
import m45 from './audio3/m45.mp3';
import m46 from './audio3/m46.mp3';
import m47 from './audio3/m47.mp3';
import m48 from './audio3/m48.mp3';
import m49 from './audio3/m49.mp3';
import m50 from './audio3/m50.mp3';
import m51 from './audio3/m51.mp3';
import m52 from './audio3/m52.mp3';
import m53 from './audio3/m53.mp3';
import m54 from './audio3/m54.mp3';
import m55 from './audio3/m55.mp3';
import m56 from './audio3/m56.mp3';
import m57 from './audio3/m57.mp3';
import m58 from './audio3/m58.mp3';
import m59 from './audio3/m59.mp3';
import m60 from './audio3/m60.mp3';
import m61 from './audio3/m61.mp3';
import m62 from './audio3/m62.mp3';
import m63 from './audio3/m63.mp3';
import m64 from './audio3/m64.mp3';
import m65 from './audio3/m65.mp3';

import m66 from './audio3/m66.mp3';
import m67 from './audio3/m67.mp3';
import m68 from './audio3/m68.mp3';
import m69 from './audio3/m69.mp3';
import m70 from './audio3/m70.mp3';
import m71 from './audio3/m71.mp3';
import m72 from './audio3/m72.mp3';
import m73 from './audio3/m73.mp3';
import m74 from './audio3/m74.mp3';
import m75 from './audio3/m75.mp3';


//// shuffle sound!
import boch from './audio1/boch.mp3'

import gameStarted from "./audio1/gameStarted.mp3";


import bingo from './audio1/bingo.mp3'
import stop from './audio1/stop.mp3'
import { toast, ToastContainer } from "react-toastify";
import authAxois from "./requestHandler.js";
import {Box,Button,ListItem,Modal,Slide,Stack,TextField,Typography} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid';
import {MenuItem, FormControl, InputLabel } from '@mui/material';
//import { Select, MenuItem, InputLabel, FormControl, Box } from '@mui/material';
import { UserContext } from "./context/userContext.js";
// or
import cartela from './images/cartela.jpg'
import pause from './images/pause.jpg'
import play from './images/play.jpg'
import BingoGame from "./newGame.js";


import DashboardIcon from "@mui/icons-material/Dashboard";
import CasinoIcon from "@mui/icons-material/Casino";
import AddCardIcon from "@mui/icons-material/AddCard";
import ViewListIcon from "@mui/icons-material/ViewList";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import CloseIcon from "@mui/icons-material/Close";
import ethio from './images/ethio.jpg'
import money2 from './images/money2.png'


import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';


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
import { Navigate,Link } from "react-router-dom";


import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

import { Fullscreen, FullscreenExit, Brightness4, Brightness7 } from "@mui/icons-material";
//import CloseIcon from "@mui/icons-material/Close";

//let takencards=[];

let  number_of_players=0;
let sounc=''
let magicSound=[]


const newGameState = {
	balls: {
		1: { letter: "B", number: 1, called: false, active: false },
		2: { letter: "B", number: 2, called: false, active: false },
		3: { letter: "B", number: 3, called: false, active: false },
		4: { letter: "B", number: 4, called: false, active: false },
		5: { letter: "B", number: 5, called: false, active: false },
		6: { letter: "B", number: 6, called: false, active: false },
		7: { letter: "B", number: 7, called: false, active: false },
		8: { letter: "B", number: 8, called: false, active: false },
		9: { letter: "B", number: 9, called: false, active: false },
		10: { letter: "B", number: 10, called: false, active: false },
		11: { letter: "B", number: 11, called: false, active: false },
		12: { letter: "B", number: 12, called: false, active: false },
		13: { letter: "B", number: 13, called: false, active: false },
		14: { letter: "B", number: 14, called: false, active: false },
		15: { letter: "B", number: 15, called: false, active: false },
		16: { letter: "I", number: 16, called: false, active: false },
		17: { letter: "I", number: 17, called: false, active: false },
		18: { letter: "I", number: 18, called: false, active: false },
		19: { letter: "I", number: 19, called: false, active: false },
		20: { letter: "I", number: 20, called: false, active: false },
		21: { letter: "I", number: 21, called: false, active: false },
		22: { letter: "I", number: 22, called: false, active: false },
		23: { letter: "I", number: 23, called: false, active: false },
		24: { letter: "I", number: 24, called: false, active: false },
		25: { letter: "I", number: 25, called: false, active: false },
		26: { letter: "I", number: 26, called: false, active: false },
		27: { letter: "I", number: 27, called: false, active: false },
		28: { letter: "I", number: 28, called: false, active: false },
		29: { letter: "I", number: 29, called: false, active: false },
		30: { letter: "I", number: 30, called: false, active: false },
		31: { letter: "N", number: 31, called: false, active: false },
		32: { letter: "N", number: 32, called: false, active: false },
		33: { letter: "N", number: 33, called: false, active: false },
		34: { letter: "N", number: 34, called: false, active: false },
		35: { letter: "N", number: 35, called: false, active: false },
		36: { letter: "N", number: 36, called: false, active: false },
		37: { letter: "N", number: 37, called: false, active: false },
		38: { letter: "N", number: 38, called: false, active: false },
		39: { letter: "N", number: 39, called: false, active: false },
		40: { letter: "N", number: 40, called: false, active: false },
		41: { letter: "N", number: 41, called: false, active: false },
		42: { letter: "N", number: 42, called: false, active: false },
		43: { letter: "N", number: 43, called: false, active: false },
		44: { letter: "N", number: 44, called: false, active: false },
		45: { letter: "N", number: 45, called: false, active: false },
		46: { letter: "G", number: 46, called: false, active: false },
		47: { letter: "G", number: 47, called: false, active: false },
		48: { letter: "G", number: 48, called: false, active: false },
		49: { letter: "G", number: 49, called: false, active: false },
		50: { letter: "G", number: 50, called: false, active: false },
		51: { letter: "G", number: 51, called: false, active: false },
		52: { letter: "G", number: 52, called: false, active: false },
		53: { letter: "G", number: 53, called: false, active: false },
		54: { letter: "G", number: 54, called: false, active: false },
		55: { letter: "G", number: 55, called: false, active: false },
		56: { letter: "G", number: 56, called: false, active: false },
		57: { letter: "G", number: 57, called: false, active: false },
		58: { letter: "G", number: 58, called: false, active: false },
		59: { letter: "G", number: 59, called: false, active: false },
		60: { letter: "G", number: 60, called: false, active: false },
		61: { letter: "O", number: 61, called: false, active: false },
		62: { letter: "O", number: 62, called: false, active: false },
		63: { letter: "O", number: 63, called: false, active: false },
		64: { letter: "O", number: 64, called: false, active: false },
		65: { letter: "O", number: 65, called: false, active: false },
		66: { letter: "O", number: 66, called: false, active: false },
		67: { letter: "O", number: 67, called: false, active: false },
		68: { letter: "O", number: 68, called: false, active: false },
		69: { letter: "O", number: 69, called: false, active: false },
		70: { letter: "O", number: 70, called: false, active: false },
		71: { letter: "O", number: 71, called: false, active: false },
		72: { letter: "O", number: 72, called: false, active: false },
		73: { letter: "O", number: 73, called: false, active: false },
		74: { letter: "O", number: 74, called: false, active: false },
		75: { letter: "O", number: 75, called: false, active: false },
	},
	newGame: true,
	running: false,
};
const fetcheData=()=>{}



let handleButtonClick;

let allcards=[];


const fetchDataCard = () => {
  const userId = sessionStorage.getItem('name');
  authAxois.get(`/api/bingo-cards/${userId}`)
    .then((res) => {
      console.log(res.data)
      if (res.data.data && Array.isArray(res.data.data)) {
        const formattedCards = res.data.data.map(card => ({
          cardname: card.cardName,
          b: JSON.parse(card.b),
          i: JSON.parse(card.i),
          n: JSON.parse(card.n),
          g: JSON.parse(card.g),
          o: JSON.parse(card.o)
        }));
       // setCartela(formattedCards);
        console.log(formattedCards)
        //cartelas=formattedCards;
        //setCartelas(formattedCards)
        allcards=formattedCards
        if(allcards.length>0){
          //setIsLoading(false);
        }
        
        toast.success('All Bingo Cards Retrieved');
      } else {
        toast.warning('No cards found');
      //  setCartela([]);
      }
    })
    .catch(error => {
      console.error("Error fetching cards:", error);
     // toast.error('Failed to fetch cards');
    });
};




fetchDataCard();



 /* 
const handleButtonClick = (buttonNumber) => {
       

	if (clickedButtons.includes(buttonNumber)) {
	   //console.log('these is the clicked number')
	   //console.log(buttonNumber)
	 const rmk=`card${buttonNumber}`    
	 
   
	   

	   this.state.clickedButtons(clickedButtons.filter((num) => num !== buttonNumber));
	   const newCard = `card${buttonNumber}`;
		
	   takencards.splice(takencards.indexOf('card' + buttonNumber), 1);
	   newArray=takencards 
	number_of_players--;
	if(number_of_players<0){
	   number_of_players=0;
	   document.querySelector('.betmony').innerHTML='0 PLAYERS'
	}else{
	document.querySelector('.betmony').innerHTML=`${parseInt(number_of_players*parseInt(document.querySelector('.betamount').innerHTML)*(1-perc))}`
	//now the percentage must be calculated
		percentagewallet=parseInt(number_of_players*parseInt(document.querySelector('.betamount').innerHTML))
	  console.log(percentagewallet)

	}
 //}
//      document.querySelector('.betmony').innerHTML=`${number_of_players*parseInt(document.querySelector('.betamount').innerHTML)*0.8} BIRR`

	 } else {
	   takencards.push( `card${buttonNumber}`)
	   // Button was not clicked before, add it to the clickedButtons array
	   //this.state.clickedButtons([...clickedButtons, buttonNumber]);
	   number_of_players++;
	   if(number_of_players<0){
		  document.querySelector('.betmony').innerHTML='0 PLAYERS'
	   }else{
	   document.querySelector('.betmony').innerHTML=`${number_of_players*parseInt(document.querySelector('.betamount').innerHTML)*(1-perc)}`
		percentagewallet=parseInt(number_of_players*parseInt(document.querySelector('.betamount').innerHTML)*perc)
	    console.log(percentagewallet)
	  
	   }
	}

   // setCards([...cards, `card${buttonNumber}`]);
   
	
 }
*/
 let cardsx=allcards
let cards=[]
for(let a=1;a<=75;a++){
	cards.push(a)
}


  





class LetsPlayBingo extends Component {


	static contextType = UserContext;
	/*
	 * Constructor
	 * State Variables
	 * balls: balls object, holds letter, number, called and active statues
	 * running: determines if the game is presently running
	 * interval & delay: how often the balls are generated
	 */

	
	constructor(props) {
		super(props);
		this.usersBoxRef = React.createRef();

		this.state = {
			rows:[],
      inputNumber:0,
			isLoading:true,
			betamount:10,
			level:0,
			percentage:0.2,
			expandedUser: null,
			columen:[ 
				{ field: 'date', headerName: 'DATE', width: 150 },
			    { field: 'time', headerName: 'TIME', width: 120 },
			    { field: 'numberOfPlayers', headerName: 'NUMBER OF PLAYERS', width: 200 },
			    { field: 'betAmount', headerName: 'BET AMOUNT', width: 150 },
			    { field: 'revenue', headerName: 'REVENUE', width: 150 },
		           ],			
			displayTable:'none',
			open:false,
			menuOpen: false,
			displayCard:'block',
			amountValue:10,
			showAlert: false,
			showBackdrop: false,
      fastCard:false,
      buttonInput:0,
      selectedSoundOption:1,
      shuffle:false,
    
			balls: {
				1: { letter: "B", number: 1, called: false, active: false },
				2: { letter: "B", number: 2, called: false, active: false },
				3: { letter: "B", number: 3, called: false, active: false },
				4: { letter: "B", number: 4, called: false, active: false },
				5: { letter: "B", number: 5, called: false, active: false },
				6: { letter: "B", number: 6, called: false, active: false },
				7: { letter: "B", number: 7, called: false, active: false },
				8: { letter: "B", number: 8, called: false, active: false },
				9: { letter: "B", number: 9, called: false, active: false },
				10: { letter: "B", number: 10, called: false, active: false },
				11: { letter: "B", number: 11, called: false, active: false },
				12: { letter: "B", number: 12, called: false, active: false },
				13: { letter: "B", number: 13, called: false, active: false },
				14: { letter: "B", number: 14, called: false, active: false },
				15: { letter: "B", number: 15, called: false, active: false },
				16: { letter: "I", number: 16, called: false, active: false },
				17: { letter: "I", number: 17, called: false, active: false },
				18: { letter: "I", number: 18, called: false, active: false },
				19: { letter: "I", number: 19, called: false, active: false },
				20: { letter: "I", number: 20, called: false, active: false },
				21: { letter: "I", number: 21, called: false, active: false },
				22: { letter: "I", number: 22, called: false, active: false },
				23: { letter: "I", number: 23, called: false, active: false },
				24: { letter: "I", number: 24, called: false, active: false },
				25: { letter: "I", number: 25, called: false, active: false },
				26: { letter: "I", number: 26, called: false, active: false },
				27: { letter: "I", number: 27, called: false, active: false },
				28: { letter: "I", number: 28, called: false, active: false },
				29: { letter: "I", number: 29, called: false, active: false },
				30: { letter: "I", number: 30, called: false, active: false },
				31: { letter: "N", number: 31, called: false, active: false },
				32: { letter: "N", number: 32, called: false, active: false },
				33: { letter: "N", number: 33, called: false, active: false },
				34: { letter: "N", number: 34, called: false, active: false },
				35: { letter: "N", number: 35, called: false, active: false },
				36: { letter: "N", number: 36, called: false, active: false },
				37: { letter: "N", number: 37, called: false, active: false },
				38: { letter: "N", number: 38, called: false, active: false },
				39: { letter: "N", number: 39, called: false, active: false },
				40: { letter: "N", number: 40, called: false, active: false },
				41: { letter: "N", number: 41, called: false, active: false },
				42: { letter: "N", number: 42, called: false, active: false },
				43: { letter: "N", number: 43, called: false, active: false },
				44: { letter: "N", number: 44, called: false, active: false },
				45: { letter: "N", number: 45, called: false, active: false },
				46: { letter: "G", number: 46, called: false, active: false },
				47: { letter: "G", number: 47, called: false, active: false },
				48: { letter: "G", number: 48, called: false, active: false },
				49: { letter: "G", number: 49, called: false, active: false },
				50: { letter: "G", number: 50, called: false, active: false },
				51: { letter: "G", number: 51, called: false, active: false },
				52: { letter: "G", number: 52, called: false, active: false },
				53: { letter: "G", number: 53, called: false, active: false },
				54: { letter: "G", number: 54, called: false, active: false },
				55: { letter: "G", number: 55, called: false, active: false },
				56: { letter: "G", number: 56, called: false, active: false },
				57: { letter: "G", number: 57, called: false, active: false },
				58: { letter: "G", number: 58, called: false, active: false },
				59: { letter: "G", number: 59, called: false, active: false },
				60: { letter: "G", number: 60, called: false, active: false },
				61: { letter: "O", number: 61, called: false, active: false },
				62: { letter: "O", number: 62, called: false, active: false },
				63: { letter: "O", number: 63, called: false, active: false },
				64: { letter: "O", number: 64, called: false, active: false },
				65: { letter: "O", number: 65, called: false, active: false },
				66: { letter: "O", number: 66, called: false, active: false },
				67: { letter: "O", number: 67, called: false, active: false },
				68: { letter: "O", number: 68, called: false, active: false },
				69: { letter: "O", number: 69, called: false, active: false },
				70: { letter: "O", number: 70, called: false, active: false },
				71: { letter: "O", number: 71, called: false, active: false },
				72: { letter: "O", number: 72, called: false, active: false },
				73: { letter: "O", number: 73, called: false, active: false },
				74: { letter: "O", number: 74, called: false, active: false },
				75: { letter: "O", number: 75, called: false, active: false },
			},
			selectedValue:'',
			colors:'black',
			colors2:'',
			newGame: true,
			running: false,
			interval: 0,
			delay: 2100,
			    selectedDate: null,
			selectedCaller: null,
			speechEnabled: window.hasOwnProperty("speechSynthesis"),
			synth: window.speechSynthesis,
			voices: [],
			clickedButtons:[],
			amountx:0,
			takencards:[],
			newArray:[],
			gstate:false,
      gstate0:false,
      gstate1:false,
			bng:false,
			rst:false,
			winnersGet:0,
            totalRevenue:0,			
 			isGameStarted:false,
			wallet:parseInt(sessionStorage.getItem('wallet')),
			cartelaOpen:false,
			pressedButtons: {}, // Track which buttons are pressed
			userCards:[],
			connection:false,
            modernSideBar:false,
            houseName:'',
            visibleItems: {}, // Store visibility state for each item
            setting:false,
            winnAmount:'block',
            pattern:"1 pattern",
            theme:'black',
            colors:"#B71C1C",
			todayJackPot:0,
			jackPot:0,
			jackpotModal:false,
			isVisible:false,
			houseJackpot:0,
			playerJackpot:0,
            isFullscreen:false,
            cardIdToRemove: '', // For removing cards
            gameNumber:0,
            gameNumber1:0,
            bonusAmount:0,
            bonus:0,
            showFinishingNumber:false,
            showBonus:false,
            //showFinishingNumber,
			audioMap:{1: b1,
			2: b2,
			3: b3,
			4: b4,
			5: b5,
			6: b6,
			7: b7,
			8: b8,
			9: b9,
			10: b10,11:b11,12:b12,13:b13,14:b14,15:b15,16:b16,17:b17,18:b18,19:b19,20:b20,21:b21,22:b22,23:b23,24:b24,25:b25,26:b26,27:b27,28:b28,29:b29,30:b30,31:b31,32:b32,33:b33,34:b34,35:b35,36:b36,37:b37,38:b38,39:b39,40:b40,
			41:b41,42:b42,43:b43,44:b44,45:b45,46:b46,47:b47,48:b48,49:b49,50:b50,51:b51,52:b52,53:b53,54:b54,55:b55,56:b56,57:b57,58:b58,59:b59,60:b60,61:b61,62:b62,63:b63,64:b64,65:b65,66:b66,67:b67,68:b68,69:b69,70:b70,71:b71,72:b72,73:b73,74:b74,
			//... continue mapping up to 75
			75: b75,
		    socket:null},

			audioMap2:{1: w1,
				2: w2,
				3: w3,
				4: w4,
				5: w5,
				6: w6,
				7: w7,
				8: w8,
				9: w9,
				10: w10,11:w11,12:w12,13:w13,14:w14,15:w15,16:w16,17:w17,18:w18,19:w19,20:w20,21:w21,22:w22,23:w23,24:w24,25:w25,26:w26,27:w27,28:w28,29:w29,30:w30,31:w31,32:w32,33:w33,34:w34,35:w35,36:w36,37:w37,38:w38,39:w39,40:w40,
				41:w41,42:w42,43:w43,44:w44,45:w45,46:w46,47:w47,48:w48,49:w49,50:w50,51:w51,52:w52,53:w53,54:w54,55:w55,56:w56,57:w57,58:w58,59:w59,60:w60,61:w61,62:w62,63:w63,64:w64,65:w65,66:w66,67:w67,68:w68,69:w69,70:w70,71:w71,72:w72,73:w73,74:w74,
				//... continue mapping up to 75
				75: w75,socket:null},


		    audioMap3:{1: m1,
					2: m2,
					3: m3,
					4: m4,
					5: m5,
					6: m6,
					7: m7,
					8: m8,
					9: m9,
					10: m10,11:m11,12:m12,13:m13,14:m14,15:m15,16:m16,17:m17,18:m18,19:m19,20:m20,21:m21,22:m22,23:m23,24:m24,25:m25,26:m26,27:m27,28:m28,29:m29,30:m30,31:m31,32:m32,33:m33,34:m34,35:m35,36:m36,37:m37,38:m38,39:m39,40:m40,
					41:m41,42:m42,43:m43,44:m44,45:m45,46:m46,47:m47,48:m48,49:m49,50:m50,51:m51,52:m52,53:m53,54:m54,55:m55,56:m56,57:m57,58:m58,59:m59,60:m60,61:m61,62:m62,63:m63,64:m64,65:m65,66:m66,67:m67,68:m68,69:m69,70:m70,71:m71,72:m72,73:m73,74:m74,
					//... continue mapping up to 75
					75: b75},	
					
			audioMap4:{1: mr1,
						2: mr2,
						3: mr3,
						4: mr4,
						5: mr5,
						6: mr6,
						7: mr7,
						8: mr8,
						9: mr9,
						10: mr10,11:mr11,12:mr12,13:mr13,14:mr14,15:mr15,16:mr16,17:mr17,18:mr18,19:mr19,20:mr20,21:mr21,22:mr22,23:mr23,24:mr24,25:mr25,26:mr26,27:mr27,28:mr28,29:mr29,30:mr30,31:mr31,32:mr32,33:mr33,34:mr34,35:mr35,36:mr36,37:mr37,38:mr38,39:mr39,40:mr40,
						41:mr41,42:mr42,43:mr43,44:mr44,45:mr45,46:mr46,47:mr47,48:mr48,49:mr49,50:mr50,51:mr51,52:mr52,53:mr53,54:mr54,55:mr55,56:mr56,57:mr57,58:mr58,59:mr59,60:mr60,61:mr61,62:mr62,63:mr63,64:mr64,65:mr65,66:mr66,67:mr67,68:mr68,69:mr69,70:mr70,71:mr71,72:mr72,73:mr73,74:mr74,
						//... continue mapping up to 75
						75: mr75},

			calledNumbers:{
				b:[],
				i:[],
				n:["free"],
				g:[],
				o:[]
			  },
      rememberSelection: false, // Add this new state property
      socketUsers:[],
		};
    this.timer=null;
		this.audioMap={1: b1,
			2: b2,
			3: b3,
			4: b4,
			5: b5,
			6: b6,
			7: b7,
			8: b8,
			9: b9,
			10: b10,11:b11,12:b12,13:b13,14:b14,15:b15,16:b16,17:b17,18:b18,19:b19,20:b20,21:b21,22:b22,23:b23,24:b24,25:b25,26:b26,27:b27,28:b28,29:b29,30:b30,31:b31,32:b32,33:b33,34:b34,35:b35,36:b36,37:b37,38:b38,39:b39,40:b40,
			41:b41,42:b42,43:b43,44:b44,45:b45,46:b46,47:b47,48:b48,49:b49,50:b50,51:b51,52:b52,53:b53,54:b54,55:b55,56:b56,57:b57,58:b58,59:b59,60:b60,61:b61,62:b62,63:b63,64:b64,65:b65,66:b66,67:b67,68:b68,69:b69,70:b70,71:b71,72:b72,73:b73,74:b74,
			//... continue mapping up to 75
			75: b75}

        /// woman sound langue
      this.audioMap2={1: w1,
				2: w2,
				3: w3,
				4: w4,
				5: w5,
				6: w6,
				7: w7,
				8: w8,
				9: w9,
				10: w10,11:w11,12:w12,13:w13,14:w14,15:w15,16:w16,17:w17,18:w18,19:w19,20:w20,21:w21,22:w22,23:w23,24:w24,25:w25,26:w26,27:w27,28:w28,29:w29,30:w30,31:w31,32:w32,33:w33,34:w34,35:w35,36:w36,37:w37,38:w38,39:w39,40:w40,
				41:w41,42:w42,43:w43,44:w44,45:w45,46:w46,47:w47,48:w48,49:w49,50:w50,51:w51,52:w52,53:w53,54:w54,55:w55,56:w56,57:w57,58:w58,59:w59,60:w60,61:w61,62:w62,63:w63,64:w64,65:w65,66:w66,67:w67,68:w68,69:w69,70:w70,71:w71,72:w72,73:w73,74:w74,
				//... continue mapping up to 75
				75: w75}
			
		  /// tgregna langue
      this.audioMap3={1: m1,
        2: m2,
        3: m3,
        4: m4,
        5: m5,
        6: m6,
        7: m7,
        8: m8,
        9: m9,
        10: m10,11:m11,12:m12,13:m13,14:m14,15:m15,16:m16,17:m17,18:m18,19:m19,20:m20,21:m21,22:m22,23:m23,24:m24,25:m25,26:m26,27:m27,28:m28,29:m29,30:m30,31:m31,32:m32,33:m33,34:m34,35:m35,36:m36,37:m37,38:m38,39:m39,40:m40,
        41:m41,42:m42,43:m43,44:m44,45:m45,46:m46,47:m47,48:m48,49:m49,50:m50,51:m51,52:m52,53:m53,54:m54,55:m55,56:m56,57:m57,58:m58,59:m59,60:m60,61:m61,62:m62,63:m63,64:m64,65:m65,66:m66,67:m67,68:m68,69:m69,70:m70,71:m71,72:m72,73:m73,74:m74,
        //... continue mapping up to 75
        75: b75}
			
		  /// tgregna langue
		  this.audioMap4={1: mr1,
        2: mr2,
        3: mr3,
        4: mr4,
        5: mr5,
        6: mr6,
        7: mr7,
        8: mr8,
        9: mr9,
        10: mr10,11:mr11,12:mr12,13:mr13,14:mr14,15:mr15,16:mr16,17:mr17,18:mr18,19:mr19,20:mr20,21:mr21,22:mr22,23:mr23,24:mr24,25:mr25,26:mr26,27:mr27,28:mr28,29:mr29,30:mr30,31:mr31,32:mr32,33:mr33,34:mr34,35:mr35,36:mr36,37:mr37,38:mr38,39:mr39,40:mr40,
        41:mr41,42:mr42,43:mr43,44:mr44,45:mr45,46:mr46,47:mr47,48:mr48,49:mr49,50:mr50,51:mr51,52:mr52,53:mr53,54:mr54,55:mr55,56:mr56,57:mr57,58:mr58,59:mr59,60:mr60,61:mr61,62:mr62,63:mr63,64:mr64,65:mr65,66:mr66,67:mr67,68:mr68,69:mr69,70:mr70,71:mr71,72:mr72,73:mr73,74:mr74,
        //... continue mapping up to 75
        75: mr75}
		//const [clickedButtons, setClickedButtons] = useState([]);
//fetch Data

//// adding card numners


this.containerRef = createRef();
this.toggleMenu=this.toggleMenu.bind(this)
this.handleButtonClick = this.handleButtonClick.bind(this);
this.handleChange=this.handleChange.bind(this)
  // Set the contextType to the UserContext

this.toggleVisibility=this.toggleVisibility.bind(this)
this.toggleHouseVisibility=this.toggleHouseVisibility.bind(this)
 this.togglePlayerVisibility=this.togglePlayerVisibility.bind(this)


 this.handleNavigation=this.handleNavigation.bind(this)

 this.handleAddCard = this.handleAddCard.bind(this);
 this.handleRemoveCard = this.handleRemoveCard.bind(this);
///websocket connection for class based connection

//// handle amount change bind
//this.handleAmountChange=this.handleAmountChange.bind(this);
 

this.socket = io("https://cardselection.onrender.com", {
  transports: ['websocket'],
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000
});



/******** 
this.socket=io("http://localhost:5000",{
   transports: ['websocket'],
   reconnection: true,
   reconnectionAttempts: 5,
   reconnectionDelay: 1000
})
***************/

// Handle connection events
this.socket.on("connect", (data) => {
 // console.log("Connected to server");
  
});

this.socket.on("connect_error", (error) => {
  //console.error("Connection error:", error);
  //toast.error("Connection error");
});

this.socket.on("disconnect", (reason) => {
  //console.log("Disconnected from server:", reason);
  //toast.warning("Disconnected from server");
});

// Handle incoming data
this.socket.on("mobile-card", (data) => {
  //console.log("Received card data:", data);
  // Update pressed buttons state
  if(data.name === sessionStorage.getItem('name')) {
  this.setState(prevState => ({
    pressedButtons: {
      ...prevState.pressedButtons,
      [data.number]: true
    }
  }));

                }
});

this.socket.on("game-update", (data) => {
  //console.log("Game update received:", data);
  // Handle game updates
  if(data.name === sessionStorage.getItem('name')) {  
  if (data.type === "newNumber") {
    this.setState({
      balls: [...this.state.balls, data.number]
    });
  }

    }
});

/**** *
this.socket.on("casherSelectedCard", (data) => {
  console.log("Card selection received:", data);
  
  // Update socketUsers state with the new registration
  this.setState(prevState => {
      const newUsers = [...prevState.socketUsers, data];
      return { socketUsers: newUsers };
  }, () => {
      // Scroll to top after state is updated
      if (this.usersBoxRef.current) {
          this.usersBoxRef.current.scrollTop = 0;
      }
  });

  if(data.name === sessionStorage.getItem('name')) {
      // Extract just the number part from cardName (handles "card1" to "card1000")
      const cardNumber = data.cardName.startsWith('card') 
          ? data.cardName.substring(4) 
          : data.cardName;
      
      // Check if card already exists in takencards
      const cardExists = this.state.takencards.some(card => {
          const existingCardNumber = card.startsWith('card') 
              ? card.substring(4) 
              : card;
          return existingCardNumber === cardNumber;
      });
      
      if (cardExists) {
          // Card already taken
          toast.error(`Card ${data.cardName} is already taken!`);
          return;
      }

      // Check if card exists in allcards
      const allCardExists = allcards.some(card => {
          const allCardNumber = card.cardname.startsWith('card') 
              ? card.cardname.substring(4) 
              : card.cardname;
          return allCardNumber === cardNumber;
      });

      if (!allCardExists) {
          toast.error('Card not found');
          return;
      }

      // Check if card is already selected
      if (this.state.pressedButtons[data.cardName]) {
          toast.warning('Card is already selected');
          return;
      }

      // Get the index for color selection
      const cardIndex = allcards.findIndex(card => {
          const allCardNumber = card.cardname.startsWith('card') 
              ? card.cardname.substring(4) 
              : card.cardname;
          return allCardNumber === cardNumber;
      });

      const outerColors = [
          "red",
          "yellow",
          "blue",
          "green",
          "purple",
          "orange",
          "gray",
          "pink",
      ];
      const outerColor = outerColors[cardIndex % outerColors.length];

      // Add card to takencards and update pressedButtons
      this.setState(prevState => ({
          takencards: [...prevState.takencards, data.cardName],
          pressedButtons: {
              ...prevState.pressedButtons,
              [data.cardName]: true
          },
          cardIdInput: '', // Clear input
          fastCard: false // Close modal
      }));

      // Update the button appearance
      const button = document.querySelector(`button[data-card-number="${cardNumber}"]`);
      if (button) {
          button.style.backgroundColor = outerColor;
          button.style.color = '#fff';
          button.style.width = "55px";
          button.style.height = "55px";
          button.style.border = "2px solid white";
          button.style.borderRadius = "50%";
          button.style.position = "relative";
          button.style.cursor = "pointer";
          button.style.boxShadow = "0px 4px 6px rgba(0, 0, 0, 0.5)";
          button.style.margin = "0";
      }
  }
});
****/

/******** *
this.socket.on("casherRemoveCard", (data) => {
  console.log("Card selection received:", data);
  
  // Update socketUsers state
  this.setState(prevState => ({
      socketUsers: [...prevState.socketUsers, data]
  }), () => {
      if (this.usersBoxRef.current) {
          this.usersBoxRef.current.scrollTop = 0;
      }
  });

  if(data.name === sessionStorage.getItem('name')) {
      // Check if card already exists in takencards
      const cardExists = this.state.takencards.includes(data.cardName);
      
      if (cardExists) {
          toast.error(`Card ${data.cardName} is already taken!`);
          return;
      }

      // Check if card exists in allcards
      const allCardExists = allcards.some(card => card.cardname === data.cardName);
      if (!allCardExists) {
          toast.error('Card not found');
          return;
      }

      // Check if card is already selected
      if (this.state.pressedButtons[data.cardName]) {
          toast.warning('Card is already selected');
          return;
      }

      // Get the index for color selection
      const cardIndex = allcards.findIndex(card => card.cardname === data.cardName);
      const outerColors = [
          "red", "yellow", "blue", "green",
          "purple", "orange", "gray", "pink",
      ];
      const outerColor = outerColors[cardIndex % outerColors.length];

      // Add card to takencards and update pressedButtons
      this.setState(prevState => ({
          takencards: [...prevState.takencards, data.cardName],
          pressedButtons: {
              ...prevState.pressedButtons,
              [data.cardName]: true
          },
          cardIdInput: '',
          fastCard: false
      }));

      // Update the button appearance
      const cardNumber = data.cardName.startsWith('card') 
          ? data.cardName.substring(4) 
          : data.cardName;
      const button = document.querySelector(`button[data-card-number="${cardNumber}"]`);
      if (button) {
          button.style.backgroundColor = outerColor;
          button.style.color = '#fff';
          button.style.width = "55px";
          button.style.height = "55px";
          button.style.border = "2px solid white";
          button.style.borderRadius = "50%";
          button.style.position = "relative";
          button.style.cursor = "pointer";
          button.style.boxShadow = "0px 4px 6px rgba(0, 0, 0, 0.5)";
          button.style.margin = "0";
      }
  }
});
********/

 
this.socket.on("casherSelectedCard", (data) => {
  console.log("Card selection received:", data);
  
  // First check if card is already taken (for all users)
  const cardExists = this.state.takencards.includes(data.cardName);
  
  if (cardExists) {
   // toast.error(`Card ${data.cardName} is already taken!`);
    return; // Exit early if card is taken
  }

  // Only add to socketUsers if card isn't taken
  if(data.name === sessionStorage.getItem('name')) {
  this.setState(prevState => ({
    socketUsers: [...prevState.socketUsers, data]
  }), () => {
    if (this.usersBoxRef.current) {
      this.usersBoxRef.current.scrollTop = 0;
    }
  });

  }


  if(data.name === sessionStorage.getItem('name')) {
    // Check if card exists in allcards
    const allCardExists = allcards.some(card => card.cardname === data.cardName);
    if (!allCardExists) {
      toast.error('Card not found');
      return;
    }

    // Check if card is already selected (redundant check since we checked takencards)
    if (this.state.pressedButtons[data.cardName]) {
      toast.warning('Card is already selected');
      return;
    }

    // Get the index for color selection
    const cardIndex = allcards.findIndex(card => card.cardname === data.cardName);
    const outerColors = [
      "red", "yellow", "blue", "green",
      "purple", "orange", "gray", "pink",
    ];
    const outerColor = outerColors[cardIndex % outerColors.length];

    // Add card to takencards and update pressedButtons
    this.setState(prevState => ({
      takencards: [...prevState.takencards, data.cardName],
      pressedButtons: {
        ...prevState.pressedButtons,
        [data.cardName]: true
      },
      cardIdInput: '',
      fastCard: false
    }));

    // Update the button appearance
    const cardNumber = data.cardName.startsWith('card') 
      ? data.cardName.substring(4) 
      : data.cardName;
    const button = document.querySelector(`button[data-card-number="${cardNumber}"]`);
    if (button) {
      button.style.backgroundColor = outerColor;
      button.style.color = '#fff';
      button.style.width = "55px";
      button.style.height = "55px";
      button.style.border = "2px solid white";
      button.style.borderRadius = "50%";
      button.style.position = "relative";
      button.style.cursor = "pointer";
      button.style.boxShadow = "0px 4px 6px rgba(0, 0, 0, 0.5)";
      button.style.margin = "0";
    }
  }
});

/****** *
this.socket.on("casherSelectedCard", (data) => {
  console.log("Card selection received:", data);
  
  // First check if card is already taken (for all users)
  const cardExists = this.state.takencards.includes(data.cardName);
  
  if (cardExists) {
    toast.error(`Card ${data.cardName} is already taken!`);
    return; // Exit early if card is taken
  }

  // Add the card to takencards immediately (for all users)
  this.setState(prevState => ({
    takencards: [...prevState.takencards, data.cardName],
    socketUsers: [...prevState.socketUsers, data]
  }), () => {
    if (this.usersBoxRef.current) {
      this.usersBoxRef.current.scrollTop = 0;
    }
  });

  if(data.name === sessionStorage.getItem('name')) {
    // Check if card exists in allcards
    const allCardExists = allcards.some(card => card.cardname === data.cardName);
    if (!allCardExists) {
      toast.error('Card not found');
      return;
    }

    // Check if card is already selected (redundant check since we checked takencards)
    if (this.state.pressedButtons[data.cardName]) {
      toast.warning('Card is already selected');
      return;
    }

    // Get the index for color selection
    const cardIndex = allcards.findIndex(card => card.cardname === data.cardName);
    const outerColors = [
      "red", "yellow", "blue", "green",
      "purple", "orange", "gray", "pink",
    ];
    const outerColor = outerColors[cardIndex % outerColors.length];

    // Update pressedButtons for the current user
    this.setState(prevState => ({
      pressedButtons: {
        ...prevState.pressedButtons,
        [data.cardName]: true
      },
      cardIdInput: '',
      fastCard: false
    }));
    
    // Update the button appearance
    const cardNumber = data.cardName.startsWith('card') 
      ? data.cardName.substring(4) 
      : data.cardName;
    const button = document.querySelector(`button[data-card-number="${cardNumber}"]`);
    if (button) {
      button.style.backgroundColor = outerColor;
      button.style.color = '#fff';
      button.style.width = "55px";
      button.style.height = "55px";
      button.style.border = "2px solid white";
      button.style.borderRadius = "50%";
      button.style.position = "relative";
      button.style.cursor = "pointer";
      button.style.boxShadow = "0px 4px 6px rgba(0, 0, 0, 0.5)";
      button.style.margin = "0";
    }
  }
});
******/


this.socket.on("casherRemoveCard", (data) => {
  console.log("Card removal received:", data);
  
  // Remove card from takencards array
  if(data.name === sessionStorage.getItem('name')) {
         this.setState(prevState => ({
    takencards: prevState.takencards.filter(card => card !== data.cardName),
    pressedButtons: {
      ...prevState.pressedButtons,
      [data.cardName]: false // Mark as unpressed
    },
    // Also remove from socketUsers if needed
    socketUsers: prevState.socketUsers.filter(user => 
      !(user.name === data.name && user.cardName === data.cardName)
    )
  }), () => {
    // After state updates, reset the button appearance
    const cardNumber = data.cardName.startsWith('card') 
      ? data.cardName.substring(4) 
      : data.cardName;
    
    const button = document.querySelector(`button[data-card-number="${cardNumber}"]`);
    
    if (button) {
      // Reset to normal styles
      button.style.backgroundColor = "rgb(237, 232, 232)";
      button.style.color = "black";
      button.style.width = "50px";
      button.style.height = "30px";
      button.style.border = "none";
      button.style.borderRadius = "5px";
      button.style.margin = "5px";
      button.style.position = "";
      button.style.boxShadow = "";
      button.style.cursor = "pointer";
      
      // If you're using the Typography component for pressed state,
      // you might need to manually remove it or let React handle it
      // through the isPressed state change
    }
    
    // Optional: Show notification
    if (data.name === sessionStorage.getItem('name')) {
      toast.success(`Card ${data.cardName} removed successfully!`);
    }
              });

       }
});




const fetcheData=()=>{}

	}


  handleAmountChange = (e) => {
    const value = e.target.value;
    this.setState({
       amount:value,
       showFinishingNumber:!!value.trim()
    })
    //setAmount(value);
    // Show finishing number field only if amount has a value
    //setShowFinishingNumber(!!value.trim());
  };

  componentDidMount() {
    // Set up the socket listener once when component mounts
    this.setupSocketListeners();
  }

  componentWillUnmount() {
    this.socket.off("casherSelectedCard");
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }

handleRemoveCard = () => {
        const { cardIdToRemove, pressedButtons, takencards } = this.state;
      
        if (cardIdToRemove && pressedButtons[cardIdToRemove]) {
          const buttonNumber = parseInt(cardIdToRemove);
      
          // Update pressedButtons state
          this.setState((prevState) => ({
            pressedButtons: {
              ...prevState.pressedButtons,
              [buttonNumber]: false, // Reset the pressed state
            },
            takencards: prevState.takencards.filter((card) => card !== `card${buttonNumber}`), // Remove from takencards
            cardIdToRemove: '', // Clear the input field
          }));
      
          // Optionally, call a method to update the selected number
          this.handleButtonClick(buttonNumber, null);
        } else {
          alert("Invalid card ID or card not selected!");
        }
      };

    handleAddCard = () => {
        const cardId = this.state.cardIdInput;
        if (!cardId) {
          toast.error('Please enter a card ID');
          return;
        }

        const cardNumber = parseInt(cardId);
        if (isNaN(cardNumber)) {
          toast.error('Please enter a valid number');
          return;
        }

        // Check if card exists in allcards
        const cardExists = allcards.some(card => card.cardname === `card${cardNumber}`);
        if (!cardExists) {
          toast.error('Card not found');
          return;
        }

        // Check if card is already selected
        if (this.state.pressedButtons[cardNumber]) {
          toast.warning('Card is already selected');
          return;
        }

        // Get the index for color selection
        const cardIndex = allcards.findIndex(card => card.cardname === `card${cardNumber}`);
        const outerColors = [
          "red",
          "yellow",
          "blue",
          "green",
          "purple",
          "orange",
          "gray",
          "pink",
        ];
        const outerColor = outerColors[cardIndex % outerColors.length];

        // Add card to takencards and update pressedButtons
        this.setState(prevState => ({
          takencards: [...prevState.takencards, cardNumber],
          pressedButtons: {
            ...prevState.pressedButtons,
            [cardNumber]: true
          },
          cardIdInput: '', // Clear input
          fastCard: false // Close modal
        }));

        // Update the button appearance
        const button = document.querySelector(`button[data-card-number="${cardNumber}"]`);
        if (button) {
          button.style.backgroundColor = outerColor;
          button.style.color = 'black';
          button.style.width = "55px";
          button.style.height = "55px";
          button.style.border = "2px solid white";
          button.style.borderRadius = "50%";
          button.style.position = "relative";
          button.style.cursor = "pointer";
          button.style.boxShadow = "0px 4px 6px rgba(0, 0, 0, 0.5)";
          button.style.margin = "0";
        }

       // toast.success('Card added successfully');
      };

 // Handle voice selection
 chooseCaller = (e) => {
    if (e === null) {
        this.setState({ selectedCaller: this.state.voices[0] });
    } else {
        let voice = this.state.voices[e.value];
        voice.value = e.value;
        this.setState({ selectedCaller: voice });
    }
};



      // Toggle fullscreen
  toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      this.containerRef.current.requestFullscreen();
      this.setState({ isFullscreen: true });
    } else {
      document.exitFullscreen();
      this.setState({ isFullscreen: false });
    }
  };

  // Toggle theme
  toggleTheme = () => {
    this.setState((prevState) => ({
      theme: prevState.theme === "light" ? "dark" : "light",
    }));
  };


	handleNavigation=()=>{
		this.props.navigate('/home/view-cartelas')
	}


toggleVisibility = (id) => {
        this.setState((prevState) => ({
          visibleItems: {
            ...prevState.visibleItems,
            [id]: !prevState.visibleItems[id],
          },
        }));
      };


	  handleClose = () => {
		this.setState({ jackpotModal: false });
		//this.props.handleClose();
	  };
	
	  toggleHouseVisibility = () => {
		this.setState((prevState) => ({
		  isHouseVisible: !prevState.isHouseVisible,
		}));
	  };
	
	  togglePlayerVisibility = () => {
		this.setState((prevState) => ({
		  isPlayerVisible: !prevState.isPlayerVisible,
		}));
	  };
 handleChange = (event) => {
	this.setState({
		 percentage:event.target.value
	})
		//setPercentage(event.target.value);
	  };

cancelSpeech = () => {
	if (window.speechSynthesis.speaking) {
		window.speechSynthesis.cancel();
	}
};


toggleMenu() {
    /*
    this.setState(prevState => ({
      menuOpen: !prevState.menuOpen
    }));
    **/
   this.setState({
     modernSideBar:true
   })
  }



 /***  
  fetchData = async () => {
	try {
	  const info = {
		name: sessionStorage.getItem('name'),
	  };
  
	  const response = await authAxois.post('/casher/players/info', info);
	  console.log('Fetched Data:', response.data.data);
  
	  // Map through the data and calculate the total revenue
	  const rows = response.data.data.map((row, index) => ({
		id: index + 1,
		date: row.Date_of_play,
		time: row.time_of_play,
		numberOfPlayers: row.number_of_player,
		betAmount: `${row.betamount} ETB`,
		revenue: parseFloat(row.revenue), // Parse to float for summing
	  }));
  
	  // Calculate the total revenue
	  const totalRevenue = rows.reduce((sum, row) => sum + row.revenue, 0);
  
	  // Set the rows and total revenue in state
	  this.setState({
		rows,
		totalRevenue, // Add the total revenue to state
	  });
	} catch (error) {
	  console.log(`Error fetching data: ${error}`);
	}
  };
  **/

/*  
  fetchData = async () => {
	try {
	  const info = {
		name: sessionStorage.getItem('name'),
	  };
  
	  const response = await authAxois.post('/casher/players/info', info);
	  console.log('Fetched Data:', response.data.data);
  
	  // Use a Map to filter out duplicate rows based on 'date' and 'time'
	  const uniqueRowsMap = new Map();
  
	  response.data.data.forEach((row, index) => {
		const key = `${row.Date_of_play}-${row.time_of_play}`;
		if (!uniqueRowsMap.has(key)) {
		  uniqueRowsMap.set(key, {
			id: index + 1,
			date: row.Date_of_play,
			time: row.time_of_play,
			numberOfPlayers: row.number_of_player,
			betAmount: `${row.betamount} ETB`,
			revenue: parseFloat(row.revenue), // Parse to float for summing
		  });
		}
	  });
  
	  // Convert Map values to an array of unique rows
	  const rows = Array.from(uniqueRowsMap.values());
  
	  // Calculate the total revenue
	  const totalRevenue = rows.reduce((sum, row) => sum + row.revenue, 0);
  
	  // Set the rows and total revenue in state
	  this.setState({
		rows,
		totalRevenue, // Add the total revenue to state
	  });
	} catch (error) {
		this.setState({connection:true})
	    //console.log(`Error fetching data: ${error}`);
	    //this.state.connection=true;
	}
  };
*/

fetchData = async () => {
    try {
      const info = {
        name: sessionStorage.getItem('name'),
      };
  
      const response = await authAxois.post('/casher/players/info', info);
  
      // Use a Map to filter out duplicate rows based on 'date' and 'time'
      const uniqueRowsMap = new Map();
  
      response.data.data.forEach((row, index) => {
        const key = `${row.Date_of_play}-${row.time_of_play}`;
        if (!uniqueRowsMap.has(key)) {
          uniqueRowsMap.set(key, {
            id: index + 1,
            date: row.Date_of_play,
            time: row.time_of_play,
            numberOfPlayers: row.number_of_player,
            betAmount: `${row.betamount} ETB`,
            revenue: parseFloat(row.revenue),
          });
        }
      });
  
      // Convert Map values to an array of unique rows
      const rows = Array.from(uniqueRowsMap.values());
  
      // Calculate the total revenue
      const totalRevenue = rows.reduce((sum, row) => sum + row.revenue, 0);
  
      // Get today's date in the format "YYYY-MM-DD"
      const today = new Date();
      const todayDateString = today.toISOString().split('T')[0];
  
      // Filter rows to only include today's playing history
      const todayRows = rows.filter((row) => {
        // Parse the fetched date into a Date object
        const fetchedDate = new Date(row.date);
        
        // Format the fetched date to "YYYY-MM-DD"
        const fetchedDateString = fetchedDate.toISOString().split('T')[0];
        
        // Compare the formatted dates
        return fetchedDateString === todayDateString;
      });
  
      // Set the rows, total revenue, and gameNumber in state
      this.setState({
        rows,
        totalRevenue,
        gameNumber1: todayRows.length || 0, // Ensure we have a number even if no games today
      }, () => {
        // Log the values to verify they're being set correctly
        console.log('Today\'s rows:', todayRows);
        console.log('Game number:', todayRows.length);
      });
    } catch (error) {
      this.setState({ 
        connection: true,
        gameNumber: 0 // Reset game number on error
      });
      console.error(`Error fetching data: ${error}`);
    }
  };

  fetchDataWallet(){
	const info={
		name:sessionStorage.getItem('name')
	}

    authAxois.post('/casher/cheak/wallet',info).then((res)=>{
  		this.state.wallet=res.data.data[0].wallet
		sessionStorage.setItem('wallet',this.state.wallet)
        
        
  	}).then(e=>e)

  }

 /*************** 
  handleBeforeUnload = (event) => {
    event.preventDefault();
   // console.log('user try to refresh the page')
   //this.resetGame(); 

   const info={
    sname:sessionStorage.getItem('sname'),
    name:sessionStorage.getItem('vb'),
    wallet:parseInt(this.state.wallet)-parseInt(this.state.betamount*this.state.takencards.length*this.state.percentage)
  }
  this.state.wallet=info.wallet
  authAxois.post('/casher/edit/wallet/info',info).then((r)=>{
    console.log(r.data)
    
 }).catch((e)=>{
    console.log(e)
 })

   //event.returnValue = ''; // Show a confirmation dialog
  };

  componentDidMount() {
	//const { user, updateUser } = this.props;
	const { user, updateUser } = this.context;
    window.addEventListener('beforeunload', this.handleBeforeUnload);
  
	this.fetchData();
	this.fetchDataWallet();
    this.resetGame();
  }
**********/


handleBeforeUnload = (event) => {
    // Prevent default behavior (optional; mainly for confirmation dialogs)
    event.preventDefault();
    const info={
        sname:sessionStorage.getItem('sname'),
        name:sessionStorage.getItem('vb'),
        wallet:parseInt(this.state.wallet)-parseInt(this.state.betamount*this.state.takencards.length)*this.state.percentage
      }
    
    
    
      authAxois.post('/casher/edit/wallet/info',info).then((r)=>{
        console.log('updated wallet is comming from the server side')
        console.log(r)
        
     }).catch((e)=>{
        console.log(e)
     })
  
    // Optional: Uncomment to show a confirmation dialog
    // event.returnValue = '';
  };
  


  handleOnline() {
    this.setState({ connection: false });
	//this.setState({connection:true})
  }

  handleOffline() {
    //this.setState({ connection: true });
  }

  componentDidMount() {
    const { user, updateUser } = this.context;
    
    // Add the beforeunload event listener
    //window.addEventListener("beforeunload", this.handleBeforeUnload);
  
//// cheack onlin and offine status
window.addEventListener('online', this.handleOnline);
window.addEventListener('offline', this.handleOffline);


    this.fetchData();
    this.fetchDataWallet();
    


	 /// emiting data to the listener
// Create a new Socket.IO connection
/// this.state.socket = null  // Socket.IO server URL (adjust as needed)



/******* 

// Listen for specific events from the server



this.state.socket.on(`${sessionStorage.getItem('name')}`, (info) => {
  //console.log('Data coming from server:', info);
  this.handleButtonClick(info,null)
  // You can update the state based on the received data
  //this.setState({ messages: [...this.state.messages, info] });
});


// Handle connection errors
this.state.socket.on('connect_error', (error) => {
  console.error('Socket.IO connection error:', error);
});

// Handle disconnection
this.state.socket.on('disconnect', (reason) => {
  console.log('Socket.IO disconnected:', reason);
});
	 
*************/
  }
  
  componentWillUnmount() {
    window.removeEventListener('online', this.handleOnline);
    window.removeEventListener('offline', this.handleOffline);
  }



  handleDateChange = (date) => {
	const formattedDate = format(date, 'yyyy-MM-dd'); // Format date as ISO string or any comparable format
	console.log('Formatted Date:', formattedDate); // Debugging line
  
	const filteredRows = this.state.rows.filter(row => {
	  const rowDate = format(new Date(row.date), 'yyyy-MM-dd'); // Format row date as ISO string
	  console.log('Row Date:', rowDate); // Debugging line
	  return rowDate === formattedDate;
	});
  
	const totalRevenueByDay = filteredRows.reduce((sum, row) => {
	  console.log('Row Revenue:', row.revenue); // Debugging line
	  return sum + row.revenue;
	}, 0);
  
	console.log('Total Revenue:', totalRevenueByDay); // Debugging line
  
	this.setState({
	  selectedDate: date,
	  filteredRows,
	  totalRevenueByDay,
	});
  };



   // Handle button click to toggle color
 /** *  
   handleButtonClick(buttonNumber, event) {
    const button = event.target; // Access the clicked button
    // Check the current background color and toggle it
    if (button.style.backgroundColor === 'rgb(29, 121, 29)') {
      button.style.backgroundColor = 'red'; // Change to red
      this.state.takencards.push(`card${buttonNumber}`); // Add card to takencards
	  console.log(this.state.takencards)
	  for(let k=0;k<allcards.length;k++){
		  if(`card${buttonNumber}`===allcards[k].cardname){
			 newArray.push(allcards[k])
			 break;
		  }
	  }

    } else {
      button.style.backgroundColor = 'rgb(29, 121, 29)'; // Change back to green
      // Remove the card from takencards
      this.state.takencards = this.state.takencards.filter(card => card !== buttonNumber);
    }
  }
  **/

  /**** *
  handleButtonClick(buttonNumber, event) {
	const button = event.target; // Access the clicked button
  
	// Check if the button is red or green
	//backgroundColor: 'rgb(34, 39, 41)', // Set initial background color to green
	//color: 'red', // Ensure text is visible

	if (button.style.backgroundColor === 'rgb(34, 39, 41)') {
	  // If the button is green, change it to red and add the card
	  button.style.backgroundColor = '#127df8'; // Change to red
	  this.setState((prevState) => ({
		takencards: [...prevState.takencards, `card${buttonNumber}`], // Add card to takencards
		newArray: [
		  ...prevState.newArray,
		  allcards.find(card => card.cardname === `card${buttonNumber}`) // Add the matched card to newArray
		]
	  }));
	} else {
	  // If the button is red, change it back to green and remove the card
	  button.style.backgroundColor = 'rgb(34, 39, 41)'; // Change back to green
  
	  // Remove the card from takencards and newArray
	  this.setState((prevState) => ({
		takencards: prevState.takencards.filter(card => card !== `card${buttonNumber}`), // Remove from takencards
		newArray: prevState.newArray.filter(card => card.cardname !== `card${buttonNumber}`) // Remove from newArray
	  }));
	}
  }
  **/


  handleButtonClick = (buttonNumber, event=null) => {
    if (event) {
      event.preventDefault();
    }
    
    const isPressed = this.state.pressedButtons[buttonNumber];
    
    if (isPressed) {
      // Remove the card from takencards array
      const updatedTakencards = this.state.takencards.filter(card => card !== buttonNumber);
      
      // Update pressedButtons to remove the pressed state
      const updatedPressedButtons = { ...this.state.pressedButtons };
      delete updatedPressedButtons[buttonNumber];
      
      this.setState({
        takencards: updatedTakencards,
        pressedButtons: updatedPressedButtons
      });
    } else {
      // Add the card to takencards array
      const updatedTakencards = [...this.state.takencards, buttonNumber];
      
      // Update pressedButtons to add the pressed state
      const updatedPressedButtons = {
        ...this.state.pressedButtons,
        [buttonNumber]: true
      };
      
      this.setState({
        takencards: updatedTakencards,
        pressedButtons: updatedPressedButtons
      });
    }
  };


say = (number) => {
   console.log(this.state.selectedSoundOption)
  if(parseInt(this.state.selectedSoundOption)===1){
	  let audio = new Audio(this.audioMap[number]);
	  audio.play();
   }
 if(parseInt(this.state.selectedSoundOption)===2){
  /*** 
  this.setState({
    delay:4000
  })
   *****/ 
    let audio = new Audio(this.audioMap2[number]);
	  audio.play();
   } 
   if(parseInt(this.state.selectedSoundOption)===3){
    /**** 
    this.setState({
      delay:5000
    })
    ****/  
    let audio = new Audio(this.audioMap3[number]);
	  audio.play();
   }

   if(parseInt(this.state.selectedSoundOption)===4){
    /*****  
    this.setState({
       delay:6500
     })
     *****/
    let audio = new Audio(this.audioMap4[number]);
	  audio.play();
   } 


};




	/*
	 *  Reset Game Function
	 *  Map out the original balls array and update
	 *  active and called statuses to false
	 */
	resetGame = () => {
		//this.takencards=[];
		//this.newArray=[];
		const info={
			sname:sessionStorage.getItem('sname'),
			name:sessionStorage.getItem('vb'),
			wallet:parseInt(this.state.wallet)-parseInt(this.state.betamount*this.state.takencards.length*this.state.percentage)
		  }
		
	
		  	
		const now = new Date();
		const hours = now.getHours();
		const minutes = now.getMinutes();
		const seconds = now.getSeconds();
		
		const isAM = hours < 12;
		const period = isAM ? 'AM' : 'PM';
		
		// Convert to 12-hour format
		const hours12 = hours % 12 || 12;	
	
		
		  authAxois.post('/casher/edit/wallet/info',info).then((r)=>{
			console.log(r.data)
			
		 }).catch((e)=>{
			//console.log(e)
			this.setState({connection:true})
		 })
	



		this.state.calledNumbers={
			b:[],
			i:[],
			n:[],
			g:[],
			o:[]
		}
		this.state.gstate=false
    this.setState({
       gstate0:false,
       gstate1:false,
       takencards:[],
       socketUsers:[],
    })
    //this.fetchDataCard();
     // Reset all button styles in the DOM
 
  // Get all bingo buttons
  const buttons = document.querySelectorAll('button[data-card-number]');
  
  // Reset each button's style to normal (unpressed) state
  buttons.forEach(button => {
    button.style.backgroundColor = "rgb(237, 232, 232)";
    button.style.color = "black";
    button.style.width = "50px";
    button.style.height = "30px";
    button.style.border = "none";
    button.style.borderRadius = "5px";
    button.style.margin = "5px";
    button.style.position = ""; // Reset position
    button.style.cursor = "pointer";
    button.style.boxShadow = ""; // Remove shadow
    // Remove any other pressed-state styles
  });

		this.cancelSpeech();
		if (this.state.running === true) {
			clearInterval(this.state.interval);
		}
		let resetBalls = this.state.balls;
		_.map(resetBalls, (ball, index) => {
			resetBalls[index].active = false;
			resetBalls[index].called = false;
		});
		if (this.state.showAlert === true) {
			this.closeAlert();
		}
		this.setState({ balls: resetBalls, newGame: true, running: false });
	};

	startGame = () => {
		if (this.state.newGame) {
			this.say("Bingo Bet!");
			toast.success(`Game Started Successfully ${this.state.wallet}`)
			this.setState({
				gstate:true
			})
			

		}
		setTimeout(this.toggleGame, 1500);
	};

	/*
	 *  Toggle Game Function
	 *  Check the opposite of the current running state, this will determine our new state
	 *  If the game is now running, call a number right away then set a new interval
	 *  Otherwise, clear the interval
	 *  Set the current running state
	 */
	toggleGame = () => {
		if (!this.state.running === true) {
			this.callNumber();
			this.setState({ interval: setInterval(this.callNumber, this.state.delay) });
		} else {
			clearInterval(this.state.interval);
		}
		this.setState({ newGame: false, running: !this.state.running });
	};

	/*
	 *  Set Delay Function
	 *  Fires when the user uses the delay slider
	 *  If the game is running it'll clear the existing interval and set a new one
	 *  Otherwise it will just update the delay
	 */
	setDelay = (e) => {
		if (this.state.running) {
			clearInterval(this.state.interval);
			this.setState({ delay: e.target.value, interval: setInterval(this.callNumber, e.target.value) });
		} else {
			this.setState({ delay: e.target.value });
		}
	};

	/*
	 *  Choose Caller Function
	 */
	chooseCaller = (e) => {
		if (e === null) {
			// default
			this.setState({ selectedCaller: this.state.voices[0] });
		} else {
			let voice = this.state.voices[e.value];
			voice.value = e.value;
			this.setState({ selectedCaller: voice });
		}
	};

	/*
	 *  Call Number Function
	 *  Will get all of the balls, find the active one and reset it
	 *  Grabs uncalled balls and determines if there are still uncalled balls
	 *  Otherwise, it'll generate a random ball, set it to called and active
	 */
	callNumber = () => {
		// get all balls
		let balls = this.state.balls;
		// get active bll and reset
		let active = _.where(balls, { active: true });
		active.forEach((ball) => {
			ball.active = false;
		});
		// get all uncalled balls
		let uncalled = _.where(balls, { called: false });
		if (uncalled.length === 0) {
			this.openAlert();
		} else {
			// choose a random ball
			let randomball = uncalled[Math.floor(Math.random() * uncalled.length)];
			let newBall = balls[randomball.number];
			// set status of ball as called and active
			console.log(newBall)
	    if(newBall.letter==='B'){
			this.state.calledNumbers.b.push(newBall.number)
			console.log(this.state.calledNumbers.b)
		}
		if(newBall.letter==='I'){
			this.state.calledNumbers.i.push(newBall.number)
		}
		if(newBall.letter==='N'){
			this.state.calledNumbers.n.push(newBall.number)
		}
		if(newBall.letter==='G'){
			this.state.calledNumbers.g.push(newBall.number)
		}
		if(newBall.letter==='O'){
			this.state.calledNumbers.o.push(newBall.number)
		}

		//	this.state.calledNumbers.push(newBall.number)
			newBall.called = true;
			newBall.active = true;
			// call the new ball, first call it all together, then call each character individually
			let ballstring = newBall.number.toString();
			this.say([
				newBall.letter,
				newBall.number,
				" ",
				" ",
				newBall.letter,
				" ",
				ballstring.length === 2 ? [ballstring.charAt(0), " ", ballstring.charAt(1)] : newBall.number,
			]);

			// update the state to re-render the board
			this.setState({ balls: balls });
			//this.say(buttonNumber);
			this.say(newBall.number)
		}
	};

	openAlert = () => {
		window.scrollTo(0, 0);
		document.body.classList.add("backdrop-visible");
		this.setState({ showAlert: true, showBackdrop: true });
	};

	closeAlert = () => {
		document.body.classList.remove("backdrop-visible");
		this.setState({ showAlert: false, showBackdrop: false });
	};

	get backdropClasses() {
		return this.state.showBackdrop ? "show" : "hide";
	}
	get alertClasses() {
		return this.state.showBackdrop ? "show text-center" : "hide";
	}

	get year() {
		return new Date().getFullYear();
	}


	/*
	 *  Render Method
	 *  Displays the bingo page
	 */
	  // Set the contextType to the UserContext
	static contextType = UserContext;
	render() {
		const { menuOpen } = this.state;
           // Set the contextType to the UserContext
		   const { user, updateUser } = this.context;

           const { speechEnabled, chooseCaller, selectedCaller } = this.props;
           const { theme, isFullscreen } = this.state;

           this.timer = setTimeout(() => {
            this.setState({ isLoading: false });
          }, 3000); // 30 seconds delay


           // Button Style
const buttonStyle = {
   
    background: "linear-gradient(to bottom, #fff521 35%, #9d9302 75%)",
    //background: "rgb(234 179 8)",
    color: "black",
    width:'auto',
    marginLeft:"-40px",
    marginTop:"20px",
    border:'1px solid yellow',
    height:'40px',
    fontWeight: "bold",
    fontSize: "15px",
    padding: "8px 10px",
    borderRadius: "5px",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.3)",
    textTransform: "none",
  };
  


  const buttonStyle2 = {
    background: "rgb(185 28 28)",
    color: "#fff",
    width:'130px',
    borderRadius:"5px",
    height:'40px',
    fontWeight: "bold",
    fontSize: "10px",
    padding: "8px 10px",
    borderRadius: "5px",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.3)",
    textTransform: "none",
  };


  const buttonStyle3 = {
    background: "rgb(29 78 216)",
    color: "#fff",
    width:'130px',
    borderRadius:"5px",
    height:'40px',
    fontWeight: "bold",
    fontSize: "10px",
    padding: "8px 10px",
    borderRadius: "5px",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.3)",
    textTransform: "none",
  };


  const buttonStyle4 = {
    background:"rgb(55 65 81)",
    color: "#fff",
    width:'130px',
    borderRadius:"5px",
    height:'40px',
    fontWeight: "bold",
    fontSize: "10px",
    padding: "8px 10px",
    borderRadius: "5px",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.3)",
    textTransform: "none",
  };

  const buttonStyle5 = {
    background:"rgb(34 197 94)",
    color: "#fff",
    width:'130px',
    borderRadius:"5px",
    height:'40px',
    fontWeight: "bold",
    fontSize: "10px",
    padding: "8px 10px",
    borderRadius: "5px",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.3)",
    textTransform: "none",
  };



           const dataItems = [
            { id: 1, label: "Daily Profit", icon: <AttachMoney sx={{ fontSize: 30, color: "red" }} />,value:this.state.totalRevenueByDay },
            { id: 2, label: "Current Wallet", icon: <TrendingUp sx={{ fontSize: 30, color: "red" }} />,value:this.state.wallet },
            { id: 3, label: "Total Revenue", icon: <PieChart sx={{ fontSize: 30, color: "red" }} />,value:this.state.totalRevenue },
           
           
            { id: 6, label: "Today House Jackpot", icon: <Casino sx={{ fontSize: 30, color: "red" }} />,value:this.state.todayJackPot },
            { id: 7, label: "Today Players Jackpot", icon: <Casino sx={{ fontSize: 30, color: "red" }} />,value:this.state.todayJackPot},
          ];

          const dataVoice=[
            { id: 1, val: ethio,latter:`Boy Call` },
            { id: 2, val: ethio,latter:"Girl Call" },
            { id: 3, val: ethio,latter:"Yordy" }, 
            { id: 4, val: ethio,latter:"Bereket" },  
          ]

		return (
        <div ref={this.containerRef} style={{height:"100%"}}>   
	      <>		
		  

{
this.state.isLoading ? (
<>
<Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: 'background.default',
      }}
    >
      {/* Container for the bouncing balls */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-end',
          height: '80px',
          gap: 1,
        }}
      >
        {/* First ball */}
        <Box
          sx={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            backgroundColor: 'red',
            animation: 'bounce 0.8s infinite ease-in-out',
          }}
        />
        
        {/* Second ball with delay */}
        <Box
          sx={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            backgroundColor: 'red',
            animation: 'bounce 0.8s infinite ease-in-out 0.2s',
          }}
        />
        
        {/* Third ball with longer delay */}
        <Box
          sx={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            backgroundColor: 'red',
            animation: 'bounce 0.8s infinite ease-in-out 0.4s',
          }}
        />
      </Box>
      
     

      {/* CSS animation */}
      <style>
        {`
          @keyframes bounce {
            0%, 100% { 
              transform: translateY(0);
            }
            50% { 
              transform: translateY(-30px);
            }
          }
        `}
      </style>
    </Box>
</>
  ) : (<Box>


<Box sx={{display:{md:'block',
            xl:'block',
            xs:'none',
           //backgroundColor:this.state.theme,
           backgroundColor:localStorage.getItem('themeValue'),
           height:"100%"}}}  >	
			 <div className="" 
       style={{
        //backgroundColor:this.state.theme
        backgroundColor:localStorage.getItem('themeValue')
        }}>	
				<div id="backdrop" className={this.backdropClasses}></div>
				<div id="disclaimer" className={this.alertClasses}>
					<h4 className="no-margin">Bingo! Game</h4>
					<p className="small-text">All of the bingo balls have been called!</p>
					<p>
						<button onClick={this.resetGame}>New Game</button> | <button onClick={this.closeAlert}>Close</button>
					</p>
				</div>

				<header>
					<div className="row" style={{
            //backgroundColor:this.state.theme
            backgroundColor:localStorage.getItem("themeValue")
            }} >
						<div className="col c50">
							<div className="logo-block">
								   {/* Hamburger Button */}
								   <button className="hamburger" onClick={this.toggleMenu} 
                        disabled={this.state.gstate} 
                        style={{
                                 position:"absolute",
                                 backgroundColor:"black",
                                 color:'#fff',
                                // fontSize:"150px",
                                 fontWeight:"bold",
                                 marginLeft:"-130px"}}>
                                          &#9776; {/* Hamburger Icon */}
                                     </button>
								
    <Box sx={{ //backgroundColor: theme.bgcolor, 
               backgroundColor:localStorage.getItem('themeValue'),
               position:"absolute",
               padding: "10px",
              width:"100%",
                display: "flex", 
                alignItems: "center",
                marginTop:"130px",
                marginLeft:"10px", }}>

                {/*  <Typography sx={{
                       position:"absolute",
                       marginLeft:"400px",
                       marginTop:"-120px",
                       color:this.state.theme==="White" ? "rgb(6, 148, 6)" :"gold",
                       fontWeight:"bold",
                       fontSize:"30px"
                     }}>{sessionStorage.getItem('name').toUpperCase()} BINGO</Typography> */} 
                    
 <Typography 
                    variant="h1"
  sx={{
    position: "absolute",
    marginLeft: "350px",
    marginTop: "-100px",
    fontWeight: "bold",
    //fontFamily:"eurosilebold",
    fontSize: "3.15rem",
    lineHeight:"60px",
    //background: 'linear-gradient(to bottom, #fff521 35%, #9d9302 75%)',
    background : localStorage.getItem("themeValue")==="White" ? "rgb(6, 148, 6)" : "linear-gradient(to bottom, #fff521 35%, #9d9302 75%)",
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    textFillColor: 'transparent',
    display: 'inline-block'
  }}
>
  Guramayle Bingo
  
</Typography>

<Stack direction="row" spacing={1} alignItems="center" style={{fontFamily:"eurosilebold",marginTop:"30px"}}>
          {/* GAME 18 Title */}
          <Typography
  component="span" // Add this to ensure proper inline behavior
  sx={{
    fontSize: "50px",
    fontWeight: "bold",
    //background: "linear-gradient(to bottom, #fff521 35%, #9d9302 75%)",
    background:localStorage.getItem("themeValue")==="White" ? "black" : "linear-gradient(to bottom, #fff521 35%, #9d9302 75%)",
    width: '250px', 
    paddingLeft: "40px",
    filter: 'drop-shadow(0 25px 25px rgba(0, 0, 0, 0.15))',
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textTransform: "uppercase",
    backgroundClip: 'text',
    display: 'inline-block',
    marginLeft: "80px"
  }}
>
  GAME{' '}
  <span style={{ 
    //color: theme==="White" ? "black" : '#fff', 
    color:localStorage.getItem('themeValue')==="White" ? "black" : "#fff",
    display: 'inline',
    WebkitTextFillColor: 'initial', // Override the transparent fill
    background:'none', // Remove any background
    fontSize:parseInt(localStorage.getItem("value")) < 10 ? "45px" : "25px",
    
  }}>
   {localStorage.getItem('value') ? localStorage.getItem("value") : 0 }
  </span>
</Typography>

          {/* Buttons */}
          {/*
          <Typography sx={buttonStyle}>GAME STARTED</Typography>
          <Typography sx={this.state.theme ==="White"? buttonStyle2 : buttonStyle}>BET MONEY {this.state.betamount} BIRR</Typography>
          <Typography sx={this.state.theme==="White"? buttonStyle3 : buttonStyle}>WIN MONEY { this.state.takencards.length*this.state.amountValue-parseInt(this.state.takencards.length*this.state.amountValue*this.state.percentage)} BIRR</Typography>
          <Typography sx={this.state.theme==="White"? buttonStyle4 : buttonStyle}>{this.state.takencards.length} CARTELA SELECTED</Typography>
          <Typography sx={this.state.theme==="White"? buttonStyle5 : buttonStyle}>{this.state.pattern} CLOSE</Typography>
          */}

          <Typography sx={buttonStyle}>GAME STARTED</Typography>
          <Typography sx={localStorage.getItem("themeValue") ==="White"? buttonStyle2 : buttonStyle}>BET MONEY {this.state.betamount} BIRR</Typography>
          <Typography sx={localStorage.getItem("themeValue")==="White"? buttonStyle3 : buttonStyle}>WIN MONEY { this.state.takencards.length*this.state.amountValue-parseInt(this.state.takencards.length*this.state.amountValue*this.state.percentage)} BIRR</Typography>
          <Typography sx={localStorage.getItem("themeValue")==="White"? buttonStyle4 : buttonStyle}>{this.state.takencards.length} CARTELA SELECTED</Typography>
          <Typography sx={localStorage.getItem("themeValue")==="White"? buttonStyle5 : buttonStyle}>{this.state.pattern} CLOSE</Typography>
      


</Stack>
      </Box>


								 
<span className="logo-title" style={{color:'gold',marginLeft:'100px'}}>{this.state.houseName}</span>

                               
<div
  className="caller-sel"
  style={{
    position: "absolute",
    marginTop: "1px",
    marginLeft: "1010px",
  }}
>
  {this.state.speechEnabled ? (
    <>
      <Stack
        direction="row"
        sx={{
          color: "#fff",
          alignItems: "center",
          gap: "10px",
          width: "200px",
        }}
      >
       
       <SvgIcon
      viewBox="0 0 24 24"
      sx={{
        position:"absolute",
        stroke: 'currentColor',
        fill: 'none',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        fontSize: '1.25rem', // text-lg equivalent
        cursor: 'pointer',
        backgroundColor: 'rgb(34 197 94)', // bg-green-500 equivalent
        color: 'white',
        borderRadius: '4px', // rounded equivalent
        padding: '4px', // p-1 equivalent
        marginRight: '2px', // mr-2 equivalent
        width: '1.75rem', // w-9 equivalent
        height: '1.75rem', // h-9 equivalent
        marginTop:"0px",
        marginLeft:"30px",
        '&:hover': {
          backgroundColor: 'success.dark', // optional hover effect
        }
      }}
     
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M7 9l-3 -3l3 -3" />
      <path d="M15.997 17.918a6.002 6.002 0 0 0 -.997 -11.918h-11" />
      <path d="M6 14v6" />
      <path d="M9 15.5v3a1.5 1.5 0 0 0 3 0v-3a1.5 1.5 0 0 0 -3 0z" />
    </SvgIcon>
        
       {/* Voice Selection Dropdown */}
<div
  className="caller-selection"
  style={{ marginTop: "0px", textAlign: "center", padding: '10px', marginLeft: '25px' }}
>
  {this.state.speechEnabled ? (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: '20px', height: "100px", marginLeft: "20px" }}>
        {/* Image Preview for Selected Voice - Now shows correct image */}
        {this.state.selectedSoundOption && (
          <img
            src={
              dataVoice.find(item => item.id === this.state.selectedSoundOption)?.val || 
              dataVoice[0].val
            }
            alt="Selected Voice"
            style={{
              position: "absolute",
              width: "20px",
              height: "20px",
              borderRadius: "30%",
              border: "1px solid #ccc",
              marginLeft: "5px"
            }}
          />
        )}

        {/* Dropdown with value bound to state */}
        <select
          value={this.state.selectedSoundOption || dataVoice[0].id} // Default to first item if none selected
          style={{
            width: "140px",
            height: "40px",
            borderRadius: "5px",
            paddingLeft: "35px"
          }}
          onChange={(e) => {
            this.setState({ 
              selectedSoundOption: e.target.value 
            }, () => {
              console.log("Selected voice:", this.state.selectedSoundOption); // Debugging
            });
          if(parseInt(e.target.value)===2){
            this.setState((prevState) => ({
              ...prevState,
              delay: 4000
            }));
          }

          if(parseInt(e.target.value)===3){
            this.setState((prevState) => ({
              ...prevState,
              delay: 5000
            }));
          }

          if(parseInt(e.target.value)===4){
            this.setState((prevState) => ({
              ...prevState,
              delay: 6500
            }));
          }

          }}
        >
          {dataVoice.map((item) => (
            <option key={item.id} value={item.id}>
              {item.latter} &#x1F3A7;
            </option>
          ))}
        </select>
      </div>
    </>
  ) : (
    <span className="small-text single-line-height">
      Sorry, your browser doesn't support our vocal caller! Try Chrome!
    </span>
  )}
</div>
        {/* Fullscreen Toggle Button */}
           {/* Fullscreen Toggle Button */}
          {
          //this.state.theme==='black' 
          localStorage.getItem("themeValue")==="black"
          ? (<>
            <ListItem>
           <SvgIcon
      viewBox="0 0 512 512"
      sx={{
        color: 'rgb(234 179 8)', // equivalent to text-yellow-500
        fontSize: '1.55rem', // equivalent to text-3xl (approx)
        display: 'inline-block',
        marginLeft:'-40px',
        verticalAlign: 'middle',
        cursor:'pointer',
      }}
      onClick={()=>{
         this.setState({
           theme:'red'
         })
         localStorage.setItem("themeValue","red")
      }}
    >
      <path d="M256 160c-52.9 0-96 43.1-96 96s43.1 96 96 96 96-43.1 96-96-43.1-96-96-96zm246.4 80.5l-94.7-47.3 33.5-100.4c4.5-13.6-8.4-26.5-21.9-21.9l-100.4 33.5-47.4-94.8c-6.4-12.8-24.6-12.8-31 0l-47.3 94.7L92.7 70.8c-13.6-4.5-26.5 8.4-21.9 21.9l33.5 100.4-94.7 47.4c-12.8 6.4-12.8 24.6 0 31l94.7 47.3-33.5 100.5c-4.5 13.6 8.4 26.5 21.9 21.9l100.4-33.5 47.3 94.7c6.4 12.8 24.6 12.8 31 0l47.3-94.7 100.4 33.5c13.6 4.5 26.5-8.4 21.9-21.9l-33.5-100.4 94.7-47.3c13-6.5 13-24.7.2-31.1zm-155.9 106c-49.9 49.9-131.1 49.9-181 0-49.9-49.9-49.9-131.1 0-181 49.9-49.9 131.1-49.9 181 0 49.9 49.9 49.9 131.1 0 181z" />
    </SvgIcon>
           </ListItem>
             
          </>) : (<>
            <ListItem sx={{
              fontSize:"30px",
               marginLeft:"-40px",
               color:"#102030",
               cursor:"pointer"
            }} 
            onClick={()=>{
               this.setState({
                 theme:'black'
               })
               localStorage.setItem("themeValue","black")
            }}>
            <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 256 256" class="inline-block text-gray-700 text-3xl" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M240,96a8,8,0,0,1-8,8H216v16a8,8,0,0,1-16,0V104H184a8,8,0,0,1,0-16h16V72a8,8,0,0,1,16,0V88h16A8,8,0,0,1,240,96ZM144,56h8v8a8,8,0,0,0,16,0V56h8a8,8,0,0,0,0-16h-8V32a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16Zm65.14,94.33A88.07,88.07,0,0,1,105.67,46.86a8,8,0,0,0-10.6-9.06A96,96,0,1,0,218.2,160.93a8,8,0,0,0-9.06-10.6Z"></path></svg>
            </ListItem>
          
          </>)}
           

           <ListItem sx={{cursor: 'pointer',marginLeft:'-30px',width:"70px",marginTop:"5px",padding:'10px',borderRadius:'5px' }}>
                    {isFullscreen ? (
                        <FullscreenExit onClick={this.toggleFullscreen} sx={{backgroundColor:'#102030',color: '#fff' }} />
                    ) : (
                        <Fullscreen onClick={this.toggleFullscreen} sx={{backgroundColor:'#204060',color: 'rgb(205, 197, 197)'}} />
                    )}
                </ListItem> 


      </Stack>
    </>
  ) : (
    <span className="small-text single-line-height">
      Sorry, your browser doesn't support our vocal caller! Try Chrome!
    </span>
  )}
</div>



							</div>
						</div>
 {/* Conditionally Render Content with animation class */}
 <div className={`menu-content ${menuOpen ? 'open' : 'closed'}`}>
 <div className='select_bord_card'>
            <ul>
            

             
            </ul>

            <div className='board_card_area'>
              <div className='main_bord_card'>
                <ul>

				<li>
                
                
              </li>

              <li>
               
  <div className="playersBoardArea" style={{ //backgroundColor: this.state.theme,
                                             backgroundColor:"#fff",
                                             marginLeft:"-50px" }}>
    <div className='addis' style={{backgroundColor:"#fff"}}>
      <div className='increamentss' style={{
        position: 'absolute',
        marginLeft: '-1050px',
      }}>

<Stack direction="row" sx={{ width: "400px", mt: "-60px", ml: "-400px" }}>
  <ListItem sx={{ fontSize: "20px", fontWeight: "semibold", display: "flex", alignItems: "center", gap: 1, color: "rgb(44, 41, 41)" }}>
    Games Played : {this.state.gameNumber}
  </ListItem>
  <ListItem sx={{ fontSize: "20px", fontWeight: "semibold", display: "flex", alignItems: "center", color: "black",marginLeft:"-60px" }}>
    Bonus Played : 0
  </ListItem>
</Stack>


<Stack direction='rows' sx={{
          backgroundColor:"#fff",
          width: '500px',
          height:"100px",
          position:"absolute",
          marginLeft: '-370px',
          marginTop:"-20px"
        }}>
      
          <ListItem sx={{
            
          }}>
         <p style={{position:"absolute",marginLeft:"-40px",color:"black",fontSize:"15px",marginTop:"-20px"}}>Bet Birr</p>
            <button style={{backgroundColor:'rgb(242, 237, 237)',
                            color:'red',
                            border:"none",
                            fontSize:"20px",
                            fontWeight:"bold",
                            height:"30px",
                            textAlign:"center",
                            marginTop:"-10px",
                            marginLeft:"20px" }} onClick={() => {
              let amount = document.querySelector('.betamount').innerHTML;
              let finalamount = parseInt(amount);

              if (finalamount <= 10) {
                document.querySelector('.betamount').innerHTML = 10;
              } else if (finalamount >= 10) {
                finalamount = finalamount - 5;
                const newUpdates = { ...user, betamount: finalamount };
                this.state.betamount = finalamount;
                updateUser(newUpdates);

                this.setState({ amountValue: finalamount });
                document.querySelector('.betamount').innerHTML = finalamount;
              }
            }}>-</button>

          </ListItem>
          <ListItem>
            <p className='betamount' style={{ marginLeft: '-110px', color: 'black',fontSize:"20px",marginTop:"-12px" }}>{this.state.betamount}</p>
           
          </ListItem>
          <ListItem >
            <button style={{
               backgroundColor:'rgb(242, 237, 237)',
               color:'green',
               border:"none",
               fontSize:"20px",
               fontWeight:"bold",
               height:"30px",
               marginTop:"-10px",
               marginLeft:"-240px" ,
               textAlign:"center"
            }} onClick={() => {
              let amount = document.querySelector('.betamount').innerHTML;
              let finalamount = parseInt(amount);
              finalamount = finalamount + 5;

              const newUpdates = { ...user, betamount: finalamount };
              updateUser(newUpdates);
              this.state.betamount = finalamount;

              this.setState({ amountValue: finalamount });
              document.querySelector('.betamount').innerHTML = finalamount;
            }}>+</button>
             <p style={{position:"absolute",marginLeft:"-200px",color:"black",fontSize:"15px",marginTop:"-20px"}}>Win Birr :<button style={{
               backgroundColor:'rgb(242, 237, 237)',
               color:"black"
             }}>{this.state.takencards.length*this.state.amountValue-parseInt(this.state.takencards.length*this.state.amountValue*this.state.percentage)}</button></p> 

<p style={{position:"absolute", marginLeft:"-70px", color:"black", fontSize:"15px", marginTop:"-20px"}}>
  House :
   
   
{this.state.showPercentageSelect && (
  <select 
    
    value={this.state.percentage} 
    onChange={(event) => {
      this.setState({
        percentage: parseFloat(event.target.value)
      })
    }} 
    style={{
      position:"relative",
      width: '70px',
      height:'40px',
      borderRadius:"5px",
      padding: '10px',
      margin: '10px',
      marginLeft:"-10px",
      marginTop:"-2px"
    }}
  >
    <option value={0.1}>10%</option> 
    <option value={0.15}>15%</option>
    <option value={0.2}>20%</option>
    <option value={0.3}>30%</option>
    <option value={0.4}>40%</option>
    <option value={0.5}>50%</option>
  </select>
)}
   
  <span 
    onClick={() => this.setState({showPercentageSelect: !this.state.showPercentageSelect})}
    style={{cursor: "pointer", marginLeft: "5px"}}
  >
    {this.state.showPercentageSelect ? "👁️" : "👁️‍🗨️"}
  </span>
</p>



          </ListItem>





        </Stack>

          

      </div>
      <Typography sx={{position:"absolute",
                //backgroundColor:"#fff",
                color:"black",marginTop:"-2px",
                marginLeft:"180px"}}>Win Birr</Typography>
<Typography sx={{color:"black"}}>House</Typography>




<Box sx={{position:"absolute", marginLeft:"-1400px",fontSize:"15px",color:"black",marginTop:"20px",height:"30px",display:"block",overlay:'none'}}>

 { this.state.showBonus ? ( 
<Box sx={{
     position:"absolute",
     marginTop:"60px",
     marginLeft:"-10px",
     color:"black",
     width:"900px"
    
  }}>
     <Typography style={{color:"black",fontSize:"15px",marginLeft:"-135px"}}>$Bonus Amount :<input value={this.state.bonusAmount} placeholder="optional" onChange={(e)=>{
       this.setState({
         showFinishingNumber:true,
         bonusAmount:e.target.value
       })
      
     }} style={{
       width:"55px",
       height:"25px"
     }}/></Typography>
   {this.state.showFinishingNumber ? (  
    <Box>
  <Typography style={{
      marginTop:"-35px",
      color:"black",
      marginLeft:"50px",
      fontSize:"15px"
  }}>Finishing Number #:<input placeholder="1-75" value={this.state.bonus} style={{color:"black",fontSize:"15px",width:"90px"}} onChange={(e)=>{
      this.setState({
         bonus:e.target.value
      })
  }}/>
   <Button style={{
    //  backgroundColor:"b",
     // color:"#fff",
      height:"20px",
      fontSize:"10px"
  }} onClick={()=>{
      localStorage.setItem("bonus",this.state.bonusAmount);
      localStorage.setItem("bonus_number",this.state.bonus);
      toast.success("Bonus is being Set")
  }}>set</Button>
  <Button style={{
     backgroundColor:"red",
     color:"#fff",
     height:"20px",
     fontSize:"10px"
  }} onClick={()=>{
     localStorage.removeItem("bonus");
     localStorage.removeItem("bonus_number");
     toast.success('Bonuse has been removed')
     localStorage.setItem("showBonus",false)
     this.setState({
       showBonus:false
     })
  }}>Clear</Button>
  </Typography>
  
   </Box>) : (<></>)  

}
</Box>
 ) : (<></>)
}  
  
  <Typography style={{ marginTop: "90px", marginLeft:"-150px",color: 'black',fontWeight:"bold" }}>Selected Cards {`(${this.state.takencards.length})`}</Typography>
  
 

  <Box sx={{ display: 'box',marginTop:"-35px",marginLeft:"30px" }}>
    <input type="checkbox" style={{marginLeft:"50px",fontSize:"15px"}}/>
    <Typography style={{ color: 'black', ml: 1,fontSize:"15px",marginLeft:"70px",marginTop:"-30px" }}>
      Remember Selection
    </Typography>
  </Box>

 


</Box>



      <Button style={{
         backgroundColor:'rgb(59, 32, 212)',
         color:'#fff',
         borderRadius:"5px",
         fontSize:"15px"
      }} onClick={()=>{
         this.setState({
             takencards:[],
             pressedButtons:[],
         })
      }}>Random Call</Button>

      {/* Enter Id Button */}
      <Button style={{
          backgroundColor:"rgb(32, 116, 212)",
          color:"#fff"
      }} onClick={() => this.setState({ fastCard: true, cardIdInput: '' })}>Enter Id (fast)</Button>

      {/* Goto Game Button */}
      <Button style={{
         backgroundColor:"rgb(9, 147, 69)",
         color:"#fff"
      }} onClick={() => {
      // localStorage.setItem('gameNuber',parseInt(localStorage.getItem('gameNumber')+1)) 
        this.setState({
          menuOpen: false,
          open: false,
          isLoading:true,
          selectedCaller
        });
  
        //const startAudio = new Audio(bingo);
        //startAudio.play(); 

        setTimeout(() => {
          this.setState(prevState => ({
            ...prevState,        // Spread all previous state
            isLoading: false     // Only update isLoading
          }));
        }, 17000);
      }} sx={{ backgroundColor: 'gold' }}>Start Game!</Button>

      {/* Percentage Selector */}
      <Button sx={{
          backgroundColor:"rgb(9, 147, 69)",
         color:"#fff"
      }} onClick={()=>{
          fetchDataCard();
      }}>Load Cards</Button>
     
    </div>



    {/* Selected Cards */}
    <div className="selectedcardsx" style={{width: '150%', color: '#fff' }}>
      {/* Modal for Quick Card Selection */}
      <Modal open={this.state.fastCard} onClose={() => this.setState({ fastCard: false })}>
        <Box sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 400,
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 4,
          borderRadius: '8px',
          textAlign: 'center',
        }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
            QUICK CARD SELECTION
          </Typography>
          <IconButton
            sx={{ position: 'absolute', top: 8, right: 8 }}
            onClick={() => this.setState({ fastCard: false })}
          >
            <CloseIcon />
          </IconButton>
          <Stack direction="column" spacing={2}>
            <TextField
              fullWidth
              type="number"
              placeholder="Enter Cartela ID"
              value={this.state.cardIdInput}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) { // Only allow numbers
                  this.setState({ cardIdInput: value });
                }
              }}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  this.handleAddCard();
                 
                }
              }}
              sx={{ mb: 2 }}
            />
            <Button
              fullWidth
              variant="contained"
              onClick={this.handleAddCard}
              sx={{ backgroundColor: 'gold', color: 'black' }}
            >
              Add Card
            </Button>

 {/* Remove Card Section */}
 <TextField
        fullWidth
        type="number"
        placeholder="Enter Cartela ID to Remove"
        value={this.state.cardIdToRemove}
        onChange={(e) => {
          const value = e.target.value;
          if (/^\d*$/.test(value)) { // Only allow numbers
            this.setState({ cardIdToRemove: value });
          }
        }}
        onKeyPress={(e) => {
          if (e.key === 'Enter') {
            this.handleRemoveCard();
          }
        }}
        sx={{ mb: 2 }}
      />
      <Button
        fullWidth
        variant="contained"
        onClick={this.handleRemoveCard}
        sx={{ backgroundColor: 'red', color: 'white' }}
      >
        Remove Card
      </Button>


          </Stack>
        </Box>
      </Modal>

      {/* Create 400 buttons */}
<Box
  sx={{
    backgroundColor: "#fff",
    height: "100%",
    width: "1100px",
    textAlign: 'center',
    padding: "10px",
    display: "block",
    gridTemplateColumns: "repeat(10, 1fr)",
    gap: "2px",
    marginTop: '-150px'
  }}
>
  {allcards.length === 0 ? (
    <div style={{ 
      textAlign: 'center', 
      padding: '20px', 
      fontSize: '18px', 
      color: 'gray' 
    }}>
      No Cartela Available
    </div>
  ) : (
    allcards.map((val, index) => {
      // Extract just the number part (works for "card1" to "card1000")
      const cardNumber = val.cardname.startsWith('card') 
        ? val.cardname.substring(4) 
        : val.cardname;
      
      const isPressed = this.state.pressedButtons[val.cardname]; // Use full cardname as key
      const outerColors = [
        "red", "yellow", "blue", "green",
        "purple", "orange", "gray", "pink",
      ];
      const outerColor = outerColors[index % outerColors.length];

      return (
        <button
          key={val.cardname} // Use full cardname as key
          data-card-number={cardNumber} // Store just the number in data attribute
          onClick={(event) => this.handleButtonClick(val.cardname, event)} // Pass full cardname
          style={
            isPressed
              ? {
                  backgroundColor: outerColor,
                  color: 'black',
                  width: "55px",
                  height: "55px",
                  border: "2px solid white",
                  borderRadius: "50%",
                  position: "relative",
                  cursor: "pointer",
                  boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.5)",
                  margin: "0"
                }
              : {
                  backgroundColor: "rgb(237, 232, 232)",
                  color: "black",
                  width: "50px",
                  height: "30px",
                  margin: "5px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  textAlign: "center"
                }
          }
        >
          {isPressed ? (
            <Typography
              sx={{
                backgroundColor: "black",
                color: "white", // Changed to white for visibility
                width: "30px",
                height: "38px",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontWeight: "bold",
                fontSize: "14px",
                position: "absolute",
                top: "50%",
                left: "10%",
                transform: "translate(-50%, -50%)",
                boxShadow: "inset 0px 2px 4px rgba(0, 0, 0, 0.3)",
              }}
            >
              {cardNumber} {/* Display just the number */}
            </Typography>
          ) : (
            cardNumber // Display just the number
          )}
        </button>
      );
    })
  )}
</Box>


<Box style={{
    position: "absolute",
    width: "300px",
    height: "600px",
    border: "1px solid gray",
    borderRadius: "10px",
    left: "1150px",
    top: "20px",
    padding: "20px",
    backgroundColor: "white",
    overflowY: "auto",
    zIndex: 1000 // Ensure it's above other elements
}}>
    <Typography style={{
        color: "black",
        marginBottom: "20px",
        fontWeight: "bold"
    }}>
        Registered Users ({this.state.socketUsers.length})
    </Typography>
    <Stack spacing={2}>
        {Object.entries(
            this.state.socketUsers.reduce((acc, item) => {
                if (!acc[item.registerName]) {
                    acc[item.registerName] = {
                        count: 0,
                        cards: []
                    };
                }
                acc[item.registerName].count++;
                acc[item.registerName].cards.push(item.cardName);
                return acc;
            }, {})
        ).map(([registerName, data], key) => (
            <Box key={key}>
                <ListItem 
                    onClick={() => this.setState(prevState => ({
                        expandedUser: prevState.expandedUser === registerName ? null : registerName
                    }))}
                    style={{
                        width: '250px',
                        height: '50px',
                        backgroundColor: '#102030',
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderRadius: "5px",
                        padding: "0 15px",
                        cursor: "pointer",
                        transition: "background-color 0.2s"
                    }}
                >
                    <Typography>{registerName}</Typography>
                    <Box style={{ display: "flex", gap: "10px" }}>
                        <Typography style={{ 
                            backgroundColor: '#204060',
                            color: 'white',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '0.5em'
                        }}>
                            {data.count} {data.count === 1 ? 'card' : 'cards'}
                        </Typography>
                        <Typography style={{ 
                            backgroundColor: '#204060',
                            color: 'white',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '0.5em'
                        }}>
                            {data.count * this.state.amountValue} ETB
                        </Typography>
                    </Box>
                </ListItem>
                {this.state.expandedUser === registerName && (
                    <Box style={{
                        marginTop: "5px",
                        marginLeft: "10px",
                        backgroundColor: "#f5f5f5",
                        borderRadius: "5px",
                        padding: "10px",
                        maxHeight: "200px",
                        overflowY: "auto"
                    }}>
                        <Typography style={{ 
                            color: "#204060",
                            marginBottom: "8px",
                            fontWeight: "bold"
                        }}>
                            Cards:
                        </Typography>
                        <Stack spacing={1}>
                            {data.cards.map((cardName, index) => (
                                <Typography 
                                    key={index}
                                    style={{
                                        color: "#102030",
                                        fontSize: "0.9em",
                                        padding: "4px 8px",
                                        backgroundColor: "white",
                                        borderRadius: "4px"
                                    }}
                                >
                                    {cardName}
                                </Typography>
                            ))}
                        </Stack>
                    </Box>
                )}
            </Box>
        ))}
    </Stack>
</Box>




    </div>
 </div>


</li>


                </ul>
              </div>
            </div>
          </div>
</div>






						<div className="col c50 text-right">
							<div id="google_translate_element"></div>
						</div>
					</div>
				</header>

     <Box sx={{
         "@media (max-width:1000px)":{
            marginTop:"50px"
         },

         "@media (max-width:1500px)":{
             marginTop:"100px"
         }
     
     }}>
				<section id="board"  >
					<div className="row flex">
						<div className="col c85" style={{
                               // backgroundColor:this.state.theme,
                               backgroundColor:localStorage.getItem("themeValue"),
                                marginLeft:'150px',
                                width:'1200px',
                                marginTop:'-75px'   
                                }}>
							<BingoBoard currentCalledBall={this.state.balls} balls={this.state.balls} 
              bgcolors={
                    //this.state.theme
                    localStorage.getItem("themeValue")
                  } 
              shuffle={this.state.shuffle} />
						</div>
                     
						
						<div style={{display:this.state.gstate1 ? "block" : "none"}}>
							<BallDisplay balls={this.state.balls} bgcolors={
                 //this.state.theme
                 localStorage.getItem("themeValue")
                 }/>
						</div>
                       </div> 

				
				</section>
     </Box>   

<Box sx={{
     width:"500px",
    
     //backgroundColor:this.state.theme, 
      backgroundColor:localStorage.getItem("themeValue"),
   "@media (max-width:1500px)":{
       marginTop:"50px",
         marginLeft:"-150px"
   },
   "@media (max-width:1700px)":{
      marginTop:"50px",
      marginLeft:"-250px"
}
}}>
  <div className='allcardsxx' style={{
                position:'absolute',
                marginLeft:'1450px',
                marginTop:'-270px',
                width:"335px",      
                //backgroundColor:this.state.theme,  
                backgroundColor:localStorage.getItem("themeValue"), 
                display:this.state.winnAmount
                   }}>
                 
           <h2 className="betmony" style={{
              //color: this.state.theme === "black" ? "white" : "black"
              color:localStorage.getItem("themeValue") === "White" ? "rgb(34 197 94)" : "#fff"
           }}>
           <Typography sx={{fontSize:'25px',fontFamily:'eroupian',fontWeight:'bold'}}>Win Money</Typography>  
			  {this.state.takencards.length*this.state.amountValue-parseInt(this.state.takencards.length*this.state.amountValue*this.state.percentage)} Birr
		   </h2>
	       <img src={money2} style={{width:'150px',height:'130px',marginTop:'-140px',marginLeft:'120px'}}/>
	</div>

</Box>



<Box sx={{
     "@media (max-width:1000px)":{
      marginTop:"-20px"
   },

   "@media (max-width:1500px)":{
       marginTop:"150px"
   }
}}>      	
<section
  id="buttons"
  style={{
     
    //backgroundColor: this.state.theme,
    backgroundColor:localStorage.getItem("themeValue"),
    width: "100%",
    height: "100%",
    //border: "3px solid gold",
    marginTop: "-250px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginLeft:'-250px'
  }}
>
<div className="button-container" style={{ 
  position: "relative", 
  flexWrap: "wrap", 
  gap: "0px",
  marginTop: "10px",
  justifyContent: "center",
  //backgroundColor: this.state.theme,
  backgroundColor:localStorage.getItem("themeValue"),
  marginLeft: '-120px', 
  height: '100%' 
}}>

 <div style={{
   marginTop:"-50px"
 }}> 
  <button
  className="btnx"
    style={{ 
      display:this.state.gstate0 ? "flex":"none",
      background: localStorage.getItem("themeValue") === "White" 
        ? "rgb(34 197 94)" 
        : "linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)",
      color: localStorage.getItem("themeValue") === "White" ? "white" : "black",
      border: '1px solid yellow',
      padding: '8px 16px',
      borderRadius: '4px',
      fontWeight: 'bold',
      fontSize:"15px",
      cursor: 'pointer',
      marginLeft:"-20px",
    }}
    onClick={() => {
      console.log(this.state.calledNumbers);
      this.setState({
         gstate1:true
      })
      if (this.state.wallet > 0 && this.state.takencards.length > 2) {
        if (this.state.newGame) {
          const now = new Date();
          const hours = now.getHours();
          const minutes = now.getMinutes();
          const seconds = now.getSeconds();
          const isAM = hours < 12;
          const period = isAM ? "AM" : "PM";
          const hours12 = hours % 12 || 12;
          const playersInfo = {
            casher_name: sessionStorage.getItem("vb"),
            date_of_play: Date().toString().slice(0, 16),
            time_of_play: `${hours12}:${minutes.toString().padStart(2, "0")}:${seconds
              .toString()
              .padStart(2, "0")} ${period}`,
            number_of_players: this.state.takencards.length,
            betamount: this.state.betamount,
            revenue: this.state.betamount * this.state.takencards.length * this.state.percentage,
            wallet: this.state.wallet,
          };
          this.setState((prevState) => ({
            wallet: prevState.wallet - parseInt(this.state.betamount * this.state.takencards.length * this.state.percentage),
          }));
          const info = {
            sname: sessionStorage.getItem("sname"),
            name: sessionStorage.getItem("vb"),
            wallet: parseInt(this.state.wallet) - parseInt(this.state.betamount * this.state.takencards.length * this.state.percentage),
          };
          authAxois.post("/casher/edit/wallet/info", info).then((response) => console.log(response)).catch((error) => console.log(error));
          authAxois.post("/casher/save/playershistory", playersInfo).then((response) => console.log(response)).catch((error) => console.log(error));
          this.setState({
               gstate:true
          })
          const startAudio = new Audio(bingo);
          startAudio.play();
          document.querySelector('.btnx').style.backgroundColor='linear-gradient(to bottom, #fff521 35%, #9d9302 75%)'
          setTimeout(() => {
            this.startGame();
          }, 2000);
        } else {
          document.querySelector('.btnx').style.backgroundColor='linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)'
          this.toggleGame();

          toast.success("Game Status Changed....");
          this.setState({
               gstate:false
          })
        }
      } else {
        toast.error("You don't have enough wallet or no players registered");
      }
    }}
    disabled={this.state.bng}
  >
    {this.state.newGame ? "Auto Call Off" : this.state.running ? "Auto Call On" : "Auto Call Off"}
  </button>

  <button 
    style={{ 
      display:this.state.gstate0 ? "flex" : "none",
      background:localStorage.getItem("themeValue")==="White" ? "rgb(59 130 246)" : "linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)",
      // background: "linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)",
      color: localStorage.getItem("themeValue") === "White" ? "white" : "black",
      border: '1px solid yellow',
      padding: '8px 16px',
      borderRadius: '4px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop:"-40px",
      marginLeft:"152px"
    }} 
    onClick={this.callNumber} 
    disabled={this.state.running ? "disabled" : ""}
  >
    Next
  </button>

  <button 
    style={{ 
      display:this.state.gstate0 ? "flex" : "none",
      background:localStorage.getItem("themeValue")==="White" ? "rgb(59 130 246)" : "linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)",
      //color: this.state.theme === "White" ? "white" : "black",
      color:localStorage.getItem("themeValue")==="White" ? "White" : "black", 
      border: '1px solid yellow',
      padding: '8px 16px',
      borderRadius: '4px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop:"-40px",
      marginLeft:"235px"
    }} 
//    onClick={this.callNumber} 
   onClick={()=>{
    const currentGameNumber = parseInt(sessionStorage.getItem('gameNumber'));

    this.resetGame();
    this.fetchData();
    this.setState({
       allcards:[],
       pressedButtons: {},
       gameNumber: currentGameNumber + 1  // Increment the current game number
    })
     // This callback runs after state is updated
  localStorage.setItem('gameNumber', this.state.gameNumber);
  sessionStorage.setItem('gameNumber', this.state.gameNumber);
   
  if(localStorage.getItem("value")){
     const currentValue=parseInt(localStorage.getItem('value'))+1;
     localStorage.setItem('value',currentValue)
  }else{
     localStorage.setItem('value',1)
  }

  localStorage.setItem("gstate0",false)

    this.socket.emit('game-winner','gameend');  
   }}
    disabled={this.state.running ? "disabled" : ""}
  >
    Finish
  </button>

  <button style={{ 
    display:this.state.gstate0 ? "block" : "none",
    background:localStorage.getItem("themeValue")==="White" ? "rgb(168 85 247)" : "linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)",
    // backgroundColor:this.state.theme==="White" ?"rgb(0, 115, 255)":"#FF9800",
      color:localStorage.getItem("themeValue")==="White" ? "white":"black",border:'1px solid yellow',
      border: '1px solid yellow',
      padding: '8px 16px',
      borderRadius: '4px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop:"-40px",
      marginLeft:"330px"}} onClick={()=>{
    const audio=new Audio(boch)
    audio.play();
    this.setState({
       shuffle:true
    })
}}>Shuffle</button>



<button style={{ 
    display:this.state.gstate0 ? "block" : "none",
    //background:localStorage.getItem("themeValue")==="White" ? "rgb(168 85 247)" : "#3498db",
    // backgroundColor:this.state.theme==="White" ?"rgb(0, 115, 255)":"#FF9800",
    background:localStorage.getItem("themeValue")==="White" ? "rgb(168 85 247)" : "linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)",
      color:localStorage.getItem("themeValue")==="White" ? "white":"black",border:'1px solid yellow',
      border: '1px solid yellow',
      padding: '8px 16px',
      borderRadius: '4px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop:"-40px",
      marginLeft:"450px"}} onClick={()=>{
        this.setState({
          menuOpen: true,
          //gstate0:true
        });
}}>Back To Cartela</button>


<div style={{display:this.state.gstate0 ? "flex" : "none",marginLeft:'-100px',width:"80px"}}>
<div className="speed-control" style={{ marginTop: "10px", textAlign: "center",marginLeft:"60px" }}>
<div style={{ position: 'relative', display: 'inline-block' }}>
  {/* Speed level display */}
  
  <div 
  style={{ 
    position: 'relative', 
    display: 'inline-block',
    marginLeft: '20px' 
  }}
>
  {/* Speed level display (shown on hover) */}
  {this.state.isHoveringSpeedInput && (
    <div style={{
      position: 'absolute',
      top: '-25px',
      left: '50%',
      transform: 'translateX(-50%)',
      color: 'gold',
      fontSize: '12px',
      fontWeight: 'bold',
      whiteSpace: 'nowrap',
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      padding: '2px 6px',
      borderRadius: '4px'
    }}>
      Speed: {((7000 - this.state.delay) / 1000).toFixed(1)}x
    </div>
  )}

  {/* Range input with hover detection */}
  <input 
    onChange={(e) => this.setDelay(e)} 
    onMouseEnter={() => this.setState({ isHoveringSpeedInput: true })}
    onMouseLeave={() => this.setState({ isHoveringSpeedInput: false })}
    type="range" 
    value={this.state.delay} 
    min="1000" 
    max="7000" 
    step="100" 
    style={{
      width: '100px',
      height: '2px',
      WebkitAppearance: 'none',
      background: localStorage.getItem("themeValue")==="White" ? "rgb(209 213 219)" : 'linear-gradient(to right, gold 0%, gold 100%)',
      backgroundSize: `${(this.state.delay - 1000) / (7000 - 1000) * 100}% 100%`,
     // backgroundRepeat: 'no-repeat',
      fontSize:"20px",
      cursor: 'pointer',
      margin: 0
    }} 
  />
</div>

  {/* Range input */}

</div>
</div>

 <input placeholder="Enter ID"  style={{ 
      display:this.state.gstate0 ? "flex" : "none",
     // background: "linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)",
     background: localStorage.getItem("themeValue")==="White" ? "#fff" : 'linear-gradient(to right, gold 0%, gold 100%)',
     color: localStorage.getItem("themeValue") === "White" ? "gray" : "black",
      border:localStorage.getItem("themeValue")==="White" ? "1px solid gray" : '1px solid yellow',
      width:'100px',
      height:"45px",
      borderRadius: '4px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop:"5px",
      marginLeft:"20px"
    }}  onChange={(e)=>{
       this.setState({
          inputNumber:e.target.value
       })
    }}/>
 



</div>

<div style={{display:this.state.gstate0 ? "flex" : "none",
      marginLeft:"230px",
      marginTop:"-49px"
 }}>
  <CustomizedDialogs 
    ref={this.containerRef} 
    style={{  
      display:this.state.gstate ? "block" : "none", 
      background:localStorage.getItem("themeValue")==="White" ? "rgb(59 130 246)" : "linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)",
      color: localStorage.getItem("themeValue") === "White" ? "white" : "black",
      border: '1px solid yellow',
      padding: '8px 16px',
      borderRadius: '4px',
      fontWeight: 'bold',
      cursor: 'pointer',
     
    }} 
    className="dial" 
    //cards={this.state.newArray}
    cards={allcards.filter(card => this.state.takencards.includes(card.cardname))}
    //cards={this.state.takencards}
    calledNumbers={this.state.calledNumbers} 
    isGameStarted={true} 
    pattern={this.state.pattern}
    inputFields={this.state.inputNumber}
  />



</div>

</div>

  <button 
    style={{
      display:this.state.gstate0 ? "none" : "block", 
      background:localStorage.getItem("themeValue")==="White" ? "rgb(34 197 94)" : "linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)",
      color: localStorage.getItem("themeValue") === "White" ? "white" : "black",
      border: '1px solid yellow',
      padding: '8px 16px',
      borderRadius: '4px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginLeft:"-240px"
      
    }} 
    onClick={() => {

      this.resetGame();
      this.setState({
        menuOpen: true,
        gstate0:true
      });
      localStorage.setItem("gstate0",true);
      fetcheData();
      this.setState({
         isLoading:true
      })
    setTimeout(() => {
        this.setState({ isLoading: false });
      }, 15000);
    }} 
    disabled={this.state.gstate}
  >
   Create New Game
  </button>
</div>




</section>
</Box>

<Box sx={{
   position:"absolute",
   width:"100%",
   height:"200px",
   marginTop:"50px",
   //backgroundColor:this.state.theme
   backgroundColor:localStorage.getItem('themeValue')
}}>
   <Typography sx={{
     position:"absolute",
     width:"500px",
     marginTop:"-50px",
     //backgroundColor:this.state.theme,
     backgroundColor:localStorage.getItem("themeValue"),
     //color:this.state.theme,
     color:localStorage.getItem("themeValue"),
     padding:"70px",
   }}>Special Thanks 4 Belay Basa</Typography>
</Box>



				
			</div>
	</Box>
          <Box sx={{
			     display:{md:'none',xl:'none',xs:'block',
				
				 }}}>
			      <Box sx={{
					 backgroundColor:'#204060'
				  }}>
					<ToastContainer/>
					  <Typography sx={{color:'#ffff',textAlign:'center',padding:'10px',margin:'2px'}}>user {sessionStorage.getItem('name')}</Typography> 
          {/* <Typography sx={{color:'#ffff',textAlign:'center',padding:'10px',margin:'2px'}}>LIYU BINGO</Typography>*/}
				  </Box>
				  <Box>
					 <Stack>
						  <ListItem sx={{
							  width:'80%',
							  height:'350px',
							  backgroundColor:'#e8f9f6',
							  margin:'auto',
							  padding:'auto',
							  top:'50px',
							  borderRadius:'10px',
							  boxShadow:'10px 10px 50px #fff'
						  }}>	
							   <Typography sx={{
								position:'absolute',
								 marginTop:'-300px',
								 marginLeft:'50px',
								 width:'250px'
							   }}>Register Cartela</Typography><br/>
							   <img src={cartela} alt="" style={{
								 position:'absolute',
								 width:'200px',
								 height:'200px',
								 marginLeft:'20px'
							   }}/><br/>
							   <Button onClick={()=>{
								const info={
									 name:sessionStorage.getItem('name')
								}
								//socket.emit(`mobile-card`,info)
								this.setState({
									 cartelaOpen:true
								})
								

							   }} sx={{
								 backgroundColor:'red',
								 color:'#fff',
								 width:'80%',
								 padding:'10px',
								 marginLeft:'20px',
                                 marginTop:'300px',
								 borderRadius:'10px'
							   }}>Cartela</Button>
						  </ListItem>
                           <br/><br/>
						  <ListItem>
						  <ListItem sx={{
							  width:'80%',
							  height:'350px',
							  backgroundColor:'#e8f9f6',
							  margin:'auto',
							  padding:'auto',
							  top:'50px',
							  borderRadius:'10px',
							  boxShadow:'10px 10px 50px #fff'
						  }}>	
							   <Typography sx={{
								position:'absolute',
								 marginTop:'-300px',
								 marginLeft:'50px',
								 width:'250px'
							   }}>Pause the game</Typography><br/>
							   <img src={pause} alt="" style={{
								 position:'absolute',
								 width:'200px',
								 height:'200px',
								 marginLeft:'20px',
								 borderRadius:'10px'
							   }}/><br/>
							   <Button onClick={()=>{
								 toast('sorry these feature is temporarlly unavaileble')
							   }} sx={{
								 backgroundColor:'red',
								 color:'#fff',
								 width:'80%',
								 padding:'10px',
								 marginLeft:'30px',
                                 marginTop:'300px',
								 borderRadius:'10px'
							   }}>pause</Button>
						  
						  
						  </ListItem> 
						  <br/><br/>   
						  </ListItem>
                           <br/><br/>
						  <ListItem sx={{
							  width:'80%',
							  height:'350px',
							  backgroundColor:'#e8f9f6',
							  margin:'auto',
							  padding:'auto',
							  top:'50px',
							  borderRadius:'10px',
							  boxShadow:'10px 10px 50px #fff'
						  }}>	
							   <Typography sx={{
								position:'absolute',
								 marginTop:'-300px',
								 marginLeft:'80px',
								 width:'250px'
							   }}>Play the game</Typography><br/>
							   <img src={play} alt="" style={{
								 position:'absolute',
								 width:'200px',
								 height:'200px',
								 marginLeft:'20px'
							   }}/><br/>
							   <Button onClick={()=>{
								 toast('sorry these feature is temporarlly unavailable')
							   }} sx={{
								 backgroundColor:'red',
								 color:'#fff',
								 width:'80%',
								 padding:'10px',
								 marginLeft:'20px',
                                 marginTop:'300px',
								 borderRadius:'10px'
							   }}>Play</Button>
						  </ListItem>
					 </Stack>
				  </Box>

<Modal open={this.state.cartelaOpen} onClose={()=>{
	  this.setState({
		 cartelaOpen:false
	  })
}}>
	 <Slide in={this.state.cartelaOpen} direction="up">
         <Box sx={{
			 backgroundColor:'rgb(37, 34, 34)',
			 width:'70%',
			 height:'60%',
			
			 borderRadius:'10px',
			 marginLeft:'50px',
			 marginTop:'250px',
             
		 }}>
			 <Typography variant="h6" sx={{
				width:'100%',
				backgroundColor:'rgb(166, 10, 10)',
				padding:'10px',
				color:'#fff',
				textAlign:'center'  
			 }}>Availeble and ocupaid cartelas</Typography>

<Box
        sx={{
          backgroundColor: "black",
          height: "70%",
          overflow: "scroll",
          padding: "10px",
          display: "grid",
          gridTemplateColumns: "repeat(10, 1fr)", // 10 buttons per row
          gap: "8px", // Adjusted spacing
        }}
      >
        {Array.from({ length: 400 }, (_, index) => index + 1).map(
          (buttonNumber) => {
            const isPressed = this.state.pressedButtons[buttonNumber];
            const outerColors = [
              "red",
              "yellow",
              "blue",
              "green",
              "purple",
              "orange",
              "gray",
              "pink",
            ];
            const outerColor =
              outerColors[(buttonNumber - 1) % outerColors.length];

            return (
              <button
                key={buttonNumber}
                onClick={(event) =>{
				  const data={
					name:sessionStorage.getItem('name'),
                    number:buttonNumber
				  }
			      this.state.socket.emit(`mobile-card`,data)		
                 // this.handleButtonClick(buttonNumber, event)
                }}
                style={
                  isPressed
                    ? {
                        backgroundColor: outerColor, // Outer color
                        width: "55px",
                        height: "55px",
                        border: "2px solid white", // Middle white border
                        borderRadius: "50%", // Circular shape
                        position: "relative",
                        cursor: "pointer",
                        boxShadow:
                          "0px 4px 6px rgba(0, 0, 0, 0.5)", // Pool ball-like shadow
                      }
                    : {
                        backgroundColor: "rgb(34, 39, 41)", // Initial background color
                        color: "red",
                        width: "50px",
                        height: "50px",
                        margin: "5px",
                        border: "none",
                        borderRadius: "20px",
                        cursor: "pointer",
                      }
                }
              >
                {isPressed ? (
                  <Typography
                    sx={{
                      backgroundColor: "white", // Inner white circle
                      color: "black", // Text color
                      width: "38px",
                      height: "38px",
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontWeight: "bold",
                      fontSize: "14px",
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      boxShadow:
                        "inset 0px 2px 4px rgba(0, 0, 0, 0.3)", // Slight shadow for realism
                    }}
                  >
                    {buttonNumber}
                  </Typography>
                ) : (
                  buttonNumber // Render just the number in initial state
                )}
              </button>
            );
          }
        )}


</Box>
   
    <Box sx={{
		 padding:'10px',
		 margin:'10px',
		 marginTop:'50px',
		 backgroundColor:'black',
		 width:'100%',
		 marginLeft:'0px'
	}}>
<Box sx={{
	 marginLeft:'50px'
}}>		
<Typography variant="h6" sx={{
	 color:'#fff'
}}>Please make sure,your selected card is selected in the main board</Typography>
      <Button sx={{
		 backgroundColor:'gold',
		 color:'black',
		 width:'80%',
		 padding:'10px',
		 margin:'10px'
	  }} onClick={()=>{
		 this.setState({
			 cartelaOpen:false
		 })
	  }}>Hide</Button>
      
</Box>

	</Box>
	
		<Box>
				
	 </Box>
		 </Box>
	 </Slide>
</Modal>

</Box>


    </Box>)

  }
<Modal open={this.state.open} 

BackdropProps={{
    sx: {
      backdropFilter: "blur(8px)", // Adds blur effect
      backgroundColor: "rgba(0, 0, 0, 0.6)", // Light overlay effect
    },
  }}>
  <Box
    sx={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: "90%",
      maxWidth: "1200px",
      bgcolor: "rgba(11, 10, 10, 0.751)",
      boxShadow: 24,
      borderRadius: "10px",
      p: 3,
      color: "#fff",
       height:'90%',
      overflow:'scroll',
      overflowX:'hidden'
    }}
  >
<Typography variant="h6" sx={{marginLeft:"1000px",cursor:"pointer"}} 
onClick={() => this.setState({ open: false })}
>X</Typography>

    {/* Header */}
    <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
      <DashboardIcon sx={{ padding: '5px',fontSize:"15px" }}/> Dashboard
    </Typography>

    {/* Date Picker */}
    <Box sx={{ display: "flex",
              justifyContent: "center", 
              mb: 3,
              }}>
      <DatePicker
        selected={this.state.selectedDate}
        onChange={this.handleDateChange}
        dateFormat="EEE MMM dd yyyy"
        placeholderText="Select Date"
        style={{
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid #ddd",
          backgroundColor: "#fff",
          color: "#333",
         
        }}
      />
    </Box>

    {/* Revenue Cards */}
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "center", p: 2, background: "#121E30" }}>
        {dataItems.map((item) => (
          <Card key={item.id} sx={{ width: 200,height:230, background: "#1C2839", color: "#fff", p: 2 }}>
            <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              {item.icon}
              <Typography sx={{ mt: 1,fontSize:'15px' }}>{item.label}</Typography>
              <Typography sx={{ mt: 1, fontWeight: "bold",fontSize:'15px' }}>
                {this.state.visibleItems[item.id] ? `${item.value} ETB` : "*** Birr"}
              </Typography>
              <IconButton onClick={() => this.toggleVisibility(item.id)} sx={{ color: "white" }}>
                {this.state.visibleItems[item.id] ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </CardContent>
          </Card>
        ))}
        <Card sx={{ width: 250, background: "linear-gradient(to right, #FF416C, #FF4B2B)", color: "#fff", p: 2, textAlign: "center",cursor:'pointer' }} onClick={()=>{
			 this.setState({
				 jackpotModal:true
			 })
		}}>
          <CardContent>
            <Typography variant="h6">Show Jackpot Data</Typography>
          </CardContent>
        </Card>
      </Box>

    {/* Camming Players History Graph */}
    <Box sx={{ mb: 3 }}>
      <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
        Camming Players History
      </Typography>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={this.state.rows}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="revenue" stroke="#8884d8" activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </Box>

    {/* DataGrid */}
    <Box
      sx={{
        bgcolor: "rgba(11, 10, 10, 0.668)",
        borderRadius: "8px",
        overflow: "hidden",
        p: 2,
        boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        height: '400px',
        overflowY: 'scroll',
      }}
    >
      <DataGrid
        sx={{
          "& .MuiDataGrid-root": { border: "none" },
          "& .MuiDataGrid-cell": { color: "#fff" },
          "& .MuiTablePagination-root": { color: "#fff" },
          "& .MuiDataGrid-columnHeaders": { backgroundColor: "#34495e", color: "black" },
          "& .MuiDataGrid-footerContainer": { backgroundColor: "#34495e", color: "black" },
        }}
        rows={this.state.rows}
        columns={this.state.columen}
        pageSize={25}
        rowsPerPageOptions={[15]}
        checkboxSelection
      />
    </Box>
  </Box>
</Modal>

<Modal open={this.state.modernSideBar} onClose={this.handleClose}  BackdropProps={{
    invisible: true
  }}>
  <Slide in={this.state.modernSideBar} direction="right">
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
         Guramayle
        </Typography>
        <IconButton
          onClick={() => this.setState({ modernSideBar: false })}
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
            this.setState({
              modernSideBar: false,
              open: true
            })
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
            this.setState({
              menuOpen: false,
              open: false,
              modernSideBar: false
            })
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
            window.location = './'
            localStorage.clear();
            sessionStorage.clear();
            //localStorage.setItem("themeValue","black")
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

<Modal
  open={this.state.setting}

  onClose={this.handleClose}
  BackdropProps={{
    sx: {
      backdropFilter: "blur(8px)", // Adds blur effect
      backgroundColor: "rgba(0, 0, 0, 0.6)", // Light overlay effect
    },
  }}
>
<Zoom in={this.state.setting} direction="down">
    <Box
      sx={{
        width:'100%',
        //bgcolor: "#e5f3fc",
        bgcolor:'#f1f0f0',
        color: "black",
        p: 3,
        borderRadius: 3,
        position: "absolute",
        //top: "%",
       // left: "3%",
        transform: "translate(-50%, -50%)",
        boxShadow: 24,
        height: "98%",
        overflow: "scroll",
        overflowX: "hidden",
      }}
    >
      <Typography variant="h5" sx={{ mb: 2, textAlign: "center", fontWeight: "bold" }}>
        Settings
      </Typography>

      <Stack spacing={2} 
              sx={{ 
                   backgroundColor: "#fff",
                   width:"600px",
                   margin:'auto' }}>
        {/* Hide Win Amount */}
        <Paper sx={{ p: 2, backgroundColor: "#fff" }}>
          <FormControl component="fieldset">
          <VisibilityIcon sx={{color:'green'}}/>
            <FormLabel sx={{ color: "black", fontWeight: "bold",marginLeft:"50px",marginTop:"-25px"}}>
          
              Hide Win Amount</FormLabel>
            <RadioGroup
              columen
              value={this.state.winnAmount} 
              onChange={(e) => this.setState({ winnAmount: e.target.value})}
            sx={{marginTop:"30px"}}>
              <FormControlLabel value="none" control={<Radio sx={{ color: "black",fontSize:"10px" }} />} label="Yes" />
              <FormControlLabel value="block" control={<Radio sx={{ color: "black",fontSize:"10px"}} />} label="No" />
            </RadioGroup>
          </FormControl>
        </Paper>

        {/* Winner Type */}
         {/* Winner Type */}
<Paper sx={{ p: 2, backgroundColor: "#fff" }}>
  <FormControl component="fieldset">
    <FormLabel sx={{ color: "black", fontWeight: "bold" }}> 👑  Winner Type</FormLabel>
    <RadioGroup
      value={this.state.pattern} // Ensure state holds the correct string value
      onChange={(e) => {
        this.setState({ pattern: e.target.value }); // Directly set the string value
      }}
    >
      {[
        "1 Pattern",
        "2 Pattern",
        "3 Pattern",
        "4 Pattern",
        "5 Pattern",
        "6 Pattern",
         "T",
		 "X",
        "fullhouse",

      ].map((type) => (
        <FormControlLabel key={type} value={type} control={<Radio sx={{ color: "black",marginTop:"7px" }} />} label={type} />
      ))}
    </RadioGroup>
  </FormControl>
</Paper>


   {/* Hide Win Amount */}
   <Paper sx={{ p: 2, backgroundColor: "#fff" }}>
          <FormControl component="fieldset">
          <VisibilityIcon sx={{color:'green'}}/>
            <FormLabel sx={{ color: "black", fontWeight: "bold",marginLeft:"50px",marginTop:"-25px"}}>
          
              Show Bonus Number Input</FormLabel>
            <RadioGroup
              columen
              value={this.state.winnAmount} 
              onChange={(e) => this.setState({ winnAmount: e.target.value})}
            sx={{marginTop:"30px"}}>
              <FormControlLabel value="none" control={<Radio sx={{ color: "black",fontSize:"10px" }} onClick={()=>{
                 localStorage.setItem("showBonus",true);
                 this.setState({
                   showBonus:true
                 })
              }}/>} label="Yes" />
              <FormControlLabel value="block" control={<Radio sx={{ color: "black",fontSize:"10px"}} onClick={()=>{
                 localStorage.setItem("showBonus",false);
                 this.setState({
                   showBonus:false
                 })
              }}/>} label="No" />
            </RadioGroup>
          </FormControl>
        </Paper>

        {/* Themes */}
        <Paper sx={{ p: 2, backgroundColor: "#fff" }}>
          <FormControl component="fieldset">
            <FormLabel sx={{ color: "black", fontWeight: "bold" }}>🎨 Themes</FormLabel>
            <RadioGroup
              columen
              value={this.state.theme}
              onChange={(e) => 
                this.setState({ theme: e.target.value })
               
              }
            >
              {["black", "White", "red","yellow","pink"].map((theme) => (
                <FormControlLabel key={theme} value={theme} control={<Radio sx={{ color: "black" }} />} label={theme} />
              ))}
            </RadioGroup>
          </FormControl>
        </Paper>

        <Divider sx={{ bgcolor: "#fff", my: 2 }} />


        <Button
          fullWidth
          variant="contained"
          sx={{ bgcolor: "#FF416C", ":hover": { bgcolor: "#FF4B2B" } }}
          onClick={() =>{ 
                
                this.setState({ 
                  setting: false,
                })
               localStorage.setItem('themeValue',this.state.theme);

              }}
        >
          Save and Exit
        </Button>
      </Stack>
    </Box>

  </Zoom>
</Modal>


<Modal open={this.state.jackpotModal} BackdropProps={{
    sx: {
      backdropFilter: "blur(8px)", // Adds blur effect
      backgroundColor: "rgba(0, 0, 0, 0.6)", // Light overlay effect
    }
}}>
        <Slide in={this.state.jackpotModal} direction="down">
          <Box
            sx={{
              bgcolor: "rgba(26, 29, 45, 0.9)", // Adds a blurred effect
              backdropFilter: "blur(8px)", // Apply blur effect
              color: "#fff",
              width: "600px",
              mx: "auto",
              mt: "100px",
              p: 3,
              borderRadius: 2,
              boxShadow: 3,
              position: "relative",
            }}
          >
            {/* Close Button */}
            <IconButton
              onClick={()=>{
				this.setState({
					 jackpotModal:false
				})
			  }}
              sx={{ position: "absolute", right: 20, top: 20, color: "#fff" }}
            >
              <CloseIcon />
            </IconButton>

            <Typography variant="h6" textAlign="center" sx={{ mb: 2 }}>
              Weekly Jackpot Data
            </Typography>

            <Stack direction="row" justifyContent="space-between" spacing={2}>
              {/* House Jackpot */}
              <Box
                sx={{
                  flex: 1,
                  bgcolor: "#22263a",
                  p: 2,
                  borderRadius: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Typography>
                  <AttachMoneyIcon sx={{ color: "red", fontSize: 30 }} /> Weekly
                  House Jackpot
                </Typography>
                <Typography variant="h6">
                  {this.state.isHouseVisible
                    ? `${this.state.houseJackpot} ETB`
                    : "*** Birr"}
                </Typography>
                <IconButton
                  onClick={this.toggleHouseVisibility}
                  sx={{ color: "#fff", mt: 1 }}
                >
                  {this.state.isHouseVisible ? (
                    <VisibilityOffIcon />
                  ) : (
                    <VisibilityIcon />
                  )}
                </IconButton>
              </Box>

              {/* Players Jackpot */}
              <Box
                sx={{
                  flex: 1,
                  bgcolor: "#22263a",
                  p: 2,
                  borderRadius: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Typography>
                  <TrendingUpIcon sx={{ color: "red", fontSize: 30 }} /> Weekly
                  Players Jackpot
                </Typography>
                <Typography variant="h6">
                  {this.state.isPlayerVisible
                    ? `${this.state.playerJackpot} ETB`
                    : "*** Birr"}
                </Typography>
                <IconButton
                  onClick={this.togglePlayerVisibility}
                  sx={{ color: "#fff", mt: 1 }}
                >
                  {this.state.isPlayerVisible ? (
                    <VisibilityOffIcon />
                  ) : (
                    <VisibilityIcon />
                  )}
                </IconButton>
              </Box>
            </Stack>

            {/* Jackpot Table */}
            <TableContainer component={Paper} sx={{ mt: 3, bgcolor: "#22263a",height:"400px",overflow:'scroll' }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: "#fff" }}>Date</TableCell>
                    <TableCell sx={{ color: "#fff" }}>House Bonus Money</TableCell>
                    <TableCell sx={{ color: "#fff" }}>Players Bonus Money</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell sx={{ color: "#fff" }}>15/02/2025</TableCell>
                    <TableCell sx={{ color: "#fff" }}>{this.state.houseJackpot}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>{this.state.playerJackpot}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Slide>
      </Modal>



          </>
         </div> 
		);
	}
}

export default LetsPlayBingo;
