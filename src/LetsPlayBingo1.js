/*
 * Let's Play Bingo
 * App written by Karol Brennan
 * https://karol.dev
 * http://github.com/karolbrennan
 */
import React, { Component } from "react";
import _ from "underscore";
import Select from "react-select";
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
import allcards from './allcards.js'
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

		this.state = {
			rows:[],
			
			betamount:10,
			level:0,
			percentage:0.2,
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
			todayJackPot:0,
			jackPot:0,
			jackpotModal:false,
			isVisible:false,
			houseJackpot:0,
			playerJackpot:0,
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

			audioMap2:{1: b1,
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
				75: b75},


		    audioMap3:{1: b1,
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
					75: b75},	
					
			audioMap4:{1: b1,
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
						75: b75},

			calledNumbers:{
				b:[],
				i:[],
				n:["free"],
				g:[],
				o:[]
			  }
		};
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

        /// oromifa langue
    	this.audioMap2={1: b1,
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
			
			
		  /// tgregna langue
		  this.audioMap3={1: b1,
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
			
		  /// tgregna langue
		  this.audioMap4={1: b1,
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
		//const [clickedButtons, setClickedButtons] = useState([]);
//fetch Data

//// adding card numners

this.toggleMenu=this.toggleMenu.bind(this)
this.handleButtonClick = this.handleButtonClick.bind(this);
this.handleChange=this.handleChange.bind(this)
  // Set the contextType to the UserContext

this.toggleVisibility=this.toggleVisibility.bind(this)
this.toggleHouseVisibility=this.toggleHouseVisibility.bind(this)
 this.togglePlayerVisibility=this.togglePlayerVisibility.bind(this)


 this.handleNavigation=this.handleNavigation.bind(this)

///websocket connection for class based connection
this.socket=null



const fetcheData=()=>{}

	}

  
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
		this.props.handleClose();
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
    this.setState({ connection: true });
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
 this.state.socket = io('https://mulesocket.render.app',{
	transports:['websocket']
});  // Socket.IO server URL (adjust as needed)

// Listen for connection
this.state.socket.on('connect', () => {
  console.log('Socket.IO connection established');
});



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


  handleButtonClick = (buttonNumber, event) => {
    const { pressedButtons } = this.state;

    const isPressed = pressedButtons[buttonNumber]; // Check if button is pressed
    this.setState((prevState) => ({
      pressedButtons: {
        ...prevState.pressedButtons,
        [buttonNumber]: !isPressed, // Toggle the pressed state
      },
      // Update takencards and newArray based on the pressed state
      takencards: !isPressed
        ? [...prevState.takencards, `card${buttonNumber}`]
        : prevState.takencards.filter((card) => card !== `card${buttonNumber}`),
      newArray: !isPressed
        ? [
            ...prevState.newArray,
            allcards.find((card) => card.cardname === `card${buttonNumber}`),
          ]
        : prevState.newArray.filter(
            (card) => card.cardname !== `card${buttonNumber}`
          ),
    }));
  };


say = (number) => {
	const audio = new Audio(this.audioMap[number]);
	audio.play();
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

           const dataItems = [
            { id: 1, label: "Daily Profit", icon: <AttachMoney sx={{ fontSize: 30, color: "red" }} />,value:this.state.totalRevenueByDay },
            { id: 2, label: "Current Wallet", icon: <TrendingUp sx={{ fontSize: 30, color: "red" }} />,value:this.state.wallet },
            { id: 3, label: "Total Revenue", icon: <PieChart sx={{ fontSize: 30, color: "red" }} />,value:this.state.totalRevenue },
           
           
            { id: 6, label: "Today House Jackpot", icon: <Casino sx={{ fontSize: 30, color: "red" }} />,value:this.state.todayJackPot },
            { id: 7, label: "Today Players Jackpot", icon: <Casino sx={{ fontSize: 30, color: "red" }} />,value:this.state.todayJackPot},
          ];

          const dataVoice=[
            { id: 1, val: ethio,latter:"Boy Call" },
            { id: 1, val: ethio,latter:"Girl Call" },
            { id: 1, val: ethio,latter:"Boy 2" }, 
            
          ]

		return (
	      <>		
		   <Box sx={{display:{md:'block',xl:'block',xs:'none',backgroundColor:this.state.theme}}}>	
			 <div className="" style={{backgroundColor:this.state.theme}}>	
				<div id="backdrop" className={this.backdropClasses}></div>
				<div id="disclaimer" className={this.alertClasses}>
					<h4 className="no-margin">Bingo! Game</h4>
					<p className="small-text">All of the bingo balls have been called!</p>
					<p>
						<button onClick={this.resetGame}>New Game</button> | <button onClick={this.closeAlert}>Close</button>
					</p>
				</div>

				<header>
					<div className="row" style={{backgroundColor:this.state.theme,border:'3px solid gold'}}>
						<div className="col c50">
							<div className="logo-block">
								   {/* Hamburger Button */}
								   <button className="hamburger" onClick={this.toggleMenu} disabled={this.state.gstate} style={{backgroundColor:'gold',color:'black'}}>
                                          &#9776; {/* Hamburger Icon */}
                                     </button>
								
								 
								<span className="logo-title" style={{color:'gold',marginLeft:'100px'}}>{this.state.houseName}</span>
                                
								<Box sx={{color:'#fff',borderRadius:"5px",marginLeft:'5px',padding:'5px',margin:'5px',backgroundColor:'red',color:'#fff'}}>
									 <Typography sx={{fontWeight:"bold"}}>{this.state.pattern}</Typography>
								</Box>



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
                   
                    <div className="playersBoardArea" style={{backgroundColor:this.state.theme}}>
                      <div className='addis'>

					  <div className='increamentss' style={{
					                       position:'absolute',
										   marginLeft:'-1050px',
										       
									    }}>
			

		 <Stack direction='rows' sx={{
			 width:'100px',
			 marginLeft:'-170px'
		 }}>
			
			 <ListItem>
                  <button onClick={() => {
                    let amount = document.querySelector('.betamount').innerHTML;
                    let finalamount = parseInt(amount);

				

                    if (finalamount <= 10) {
                      document.querySelector('.betamount').innerHTML = 10;
                    } 
					
					else if(finalamount>=10){
						finalamount = finalamount - 5;
						const newUpdates={...user,betamount:finalamount}
						//sessionStorage.setItem('name',user.name)
						this.state.betamount=finalamount
						updateUser(newUpdates)

                      this.setState({ amountValue: finalamount });
                      document.querySelector('.betamount').innerHTML = finalamount;
                    }
                  }}>-</button>
               </ListItem>
<ListItem>			   
<p className='betamount' style={{ marginLeft: '-10px',color:'#fff' }}>{this.state.betamount}</p>
<p style={{ position: 'relative', marginLeft: '5px', marginTop: '30px',color:'#fff' }}>ETB</p>
<p style={{position:'absolute',color:'#fff', fontSize:'15px',marginTop:'20px'}}>Bet Amount</p>
</ListItem>

<ListItem>
                  <button onClick={() => {
                    let amount = document.querySelector('.betamount').innerHTML;
                    let finalamount = parseInt(amount);
                    finalamount = finalamount + 5;

					const newUpdates={...user,betamount:finalamount}
					//sessionStorage.setItem('name',user.name)
					updateUser(newUpdates)
                    this.state.betamount=finalamount 

                    this.setState({ amountValue: finalamount });
                    document.querySelector('.betamount').innerHTML = finalamount;
                  }}>+</button>

</ListItem>				  


	    </Stack>		     
                </div>

                   
        <Button onClick={()=>{
			 this.setState({
				menuOpen:false,
				open:false
			 })
		}} sx={{backgroundColor:'gold'}}>Goto Game!</Button>
                

         <select value={this.state.percentage} onChange={(event)=>{
			 this.setState({
				 percentage:parseFloat(event.target.value)
			 })
		 }} style={{
			  width:'200px',
			  padding:'10px',
			  margin:'10px'
		 }}>
			  
              <option value={0.2}>20%</option>
              <option value={.3}>30%</option>
			  <option value={.4}>40%</option>
			  <option value={.5}>50%</option>
			 
		 </select>

                      </div>

                      <div className="selectedcardsx" style={{width:'150%',color:'black'}}>
                          
     {/* Create 400 buttons */}
	 <Box
        sx={{
          backgroundColor: "black",
		 
          height: "100%",
          overflow: "scroll",
          padding: "10px",
          display: "grid",
          gridTemplateColumns: "repeat(10, 1fr)", // 10 buttons per row
          gap: "3px", // Adjusted spacing
		  marginTop:'-200px'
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
                onClick={(event) =>
                  this.handleButtonClick(buttonNumber, event)
                }
                style={
                  isPressed
                    ? {
                        backgroundColor: outerColor, // Outer color
						color:'black',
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
                        color: "#fff",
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
                      backgroundColor: "black", // Inner white circle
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
                      left: "10%",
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

				<section id="board">
					<div className="row flex">
						<div className="col c85" style={{
                                backgroundColor:this.state.theme,
                                marginLeft:'-220px',
                                width:'1200px',
                                marginTop:'-20px'   
                                }}>
							<BingoBoard balls={this.state.balls} bgcolors={this.state.theme}/>
						</div>
                     
						<div className="col c15 padding" style={{
                                //backgroundColor:this.state.colors2,
                                position:'absolute',
                                backgroundColor:this.state.theme,
                                marginTop:'-300px',
                                marginLeft:'1000px',
                                height:'150%',
                                paddingTop:'300px',
                                }}>
						
							<BallDisplay balls={this.state.balls} bgcolors={this.state.theme}/>
						</div>
                       </div> 

				
				</section>

                <div className='allcards' style={{
                         marginLeft:'-30px',
                          marginTop:'1px',
                          display:this.state.winnAmount
 }}>
           <h2 className="betmony" >
			  {this.state.takencards.length*this.state.amountValue-parseInt(this.state.takencards.length*this.state.amountValue*this.state.percentage)}<br/> ETB
		   </h2>
	     
	</div>

				
    <section
  id="buttons"
  style={{
    backgroundColor: this.state.theme,
    width: "100%",
    height: "auto",
    //border: "3px solid gold",
    marginTop: "-250px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginLeft:'-70px'
  }}
>
  <div className="button-container" style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center",backgroundColor:this.state.theme }}>
    <button
      style={{ backgroundColor: "gold", color: "black" }}
      onClick={() => {
        console.log(this.state.calledNumbers);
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
            const startAudio = new Audio(bingo);
            startAudio.play();
            setTimeout(() => {
              this.startGame();
            }, 2000);
          } else {
            this.toggleGame();
            toast.success("Game Paused");
          }
        } else {
          toast.error("You don’t have enough wallet or no players registered");
        }
      }}
      disabled={this.state.bng}
    >
      {this.state.newGame ? "Start" : this.state.running ? "Pause" : "Resume"}
    </button>

    <button style={{ backgroundColor: "gold", color: "black" }} onClick={this.callNumber} disabled={this.state.running ? "disabled" : ""}>
      Next Number
    </button>

    <CustomizedDialogs style={{ backgroundColor: "gold", color: "black" }} className="dial" cards={this.state.newArray} calledNumbers={this.state.calledNumbers} isGameStarted={true} pattern={this.state.pattern}/>

    <button style={{ backgroundColor: "gold", color: "black" }} onClick={this.resetGame} disabled={this.state.rst}>
      New Game
    </button>

    <button style={{ backgroundColor: "gold", color: "black" }}>Shuffle</button>

    <button style={{ backgroundColor: "gold", color: "black" }} onClick={()=>{
         this.setState({
             menuOpen:true
         })
    }} disabled={this.state.gstate}>Create New Game</button>
  </div>


<div style={{display:'flex'}}>
  <div className="speed-control" style={{ marginTop: "20px", textAlign: "center" }}>
    <span style={{color:'gold'}}>Slow</span>
    <input onChange={(e) => this.setDelay(e)} type="range" value={this.state.delay} min="1000" max="7000" step="100" />
    <span style={{color:'gold'}}>Fast</span>
  </div>

 
 
<div className="caller-selection" style={{ marginTop: "20px", textAlign: "center"}}>
  {this.state.speechEnabled ? (
    <Select
      name="voiceselect"
      placeholder="Choose Caller"
      searchable
      onBlurResetsInput={true}
      value={this.state.selectedCaller}
      onChange={this.chooseCaller}
      sx={{backgroundColor:'black'}}
      options={dataVoice.map((item) => ({
        value: item.val,
        label: (
          <Stack direction="row" spacing={1} alignItems="center" sx={{backgroundColor:'black',color:'#fff',padding:'10px'}}>
            <img src={item.val} alt={item.latter} style={{ width: 30, height: 30 }} />
            <Typography>{item.latter}</Typography>
          </Stack>
        ),
      }))}
    />
  ) : (
    <span className="small-text single-line-height">
      Sorry, your browser doesn't support our vocal caller! Try Chrome!
    </span>
  )}
</div>


</div>

</section>




				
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

<Modal open={this.state.open} BackdropProps={{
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
      <DashboardIcon sx={{ padding: '5px' }} /> Dashboard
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

<Modal open={this.state.modernSideBar} onClose={this.handleClose}>
        <Slide in={this.state.modernSideBar} direction="right">
          <Box
            sx={{
              backgroundColor: "rgba(11, 10, 10, 0.9)",
              width: "300px",
              height: "100vh",
              padding: "16px",
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              cursor:'pointer'
            }}
          >
            {/* Close Button */}
            <IconButton
              onClick={()=>{
                 this.setState({
                     modernSideBar:false
                 })
              }}
              sx={{
                color: "#fff",
                position: "absolute",
                right: 8,
                top: 8,
              }}
            >
              <CloseIcon />
            </IconButton>

            {/* Sidebar Menu */}
            <Stack direction="column" spacing={2} sx={{ marginTop: "40px" }}>
              <ListItem button sx={{borderBottom:'1px solid gray','&:hover':{backgroundColor:'gold',borderRadius:'5px',color:'black',transition:'1s'}}}
              onClick={()=>{this.setState({
                modernSideBar:false,
                //menuOpen:true
                open:true
              })}}
              >
                <ListItemIcon sx={{ color: "#fff" }} >
                  <DashboardIcon />
                </ListItemIcon>
                <ListItemText primary="Dashboard" />
              </ListItem>

              <ListItem button sx={{borderBottom:'1px solid gray','&:hover':{backgroundColor:'gold',borderRadius:'5px',color:'black',transition:'1s'}}} onClick={()=>{
                 this.setState({
                     menuOpen:false,
                     open:false,
                     modernSideBar:false
                 })
              }}>
                <ListItemIcon sx={{ color: "#fff" }}>
                  <CasinoIcon />
                </ListItemIcon>
                <ListItemText primary="Play Bingo!" />
              </ListItem>

              <Link sx={{color:'#fff'}} to="/home/view-cartelas">
              <ListItem button sx={{borderBottom:'1px solid gray','&:hover':{backgroundColor:'gold',borderRadius:'5px',color:'black',transition:'1s'}}} onClick={()=>{
				//return <Navigate to="/home/view-cartelas"/>
				//this.handleNavigation();
			  }}>
				<></>
                <ListItemIcon sx={{ color: "#fff" }}>
                  <ViewListIcon />
                </ListItemIcon>
                <ListItemText primary="Card List" sx={{color:'#fff'}}/>
              </ListItem>
              </Link>
              <ListItem button sx={{borderBottom:'1px solid gray','&:hover':{backgroundColor:'gold',borderRadius:'5px',color:'black',transition:'1s'}}} onClick={()=>{
                 this.setState({
                     setting:true,
                     modernSideBar:false
                 })
              }}>
                <ListItemIcon sx={{ color: "#fff" }}>
                  <SettingsIcon />
                </ListItemIcon>
                <ListItemText primary="Settings" />
              </ListItem>

              <ListItem button sx={{borderBottom:'1px solid gray','&:hover':{backgroundColor:'gold',borderRadius:'5px',color:'black',transition:'1s'}}} onClick={()=>{
                // sessionStorage.removeItem();
                 window.location='/'
              }}>
                <ListItemIcon sx={{ color: "#ff4d4d" }}>
                  <LogoutIcon />
                </ListItemIcon>
                <ListItemText primary="Logout" sx={{ color: "#ff4d4d" }} />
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
  <Slide in={this.state.setting} direction="down">
    <Box
      sx={{
        width: 400,
        bgcolor: "#e5f3fc",
        color: "black",
        p: 3,
        borderRadius: 3,
        position: "absolute",
        top: "3%",
        left: "35%",
        transform: "translate(-50%, -50%)",
        boxShadow: 24,
        height: "90%",
        overflow: "scroll",
        overflowX: "hidden",
      }}
    >
      <Typography variant="h5" sx={{ mb: 2, textAlign: "center", fontWeight: "bold" }}>
        Settings
      </Typography>

      <Stack spacing={2} sx={{ backgroundColor: "#fff" }}>
        {/* Hide Win Amount */}
        <Paper sx={{ p: 2, backgroundColor: "#fff" }}>
          <FormControl component="fieldset">
            <FormLabel sx={{ color: "black", fontWeight: "bold" }}>Hide Win Amount</FormLabel>
            <RadioGroup
              row
              value={this.state.winnAmount} 
              onChange={(e) => this.setState({ winnAmount: e.target.value })}
            >
              <FormControlLabel value="none" control={<Radio sx={{ color: "black" }} />} label="Yes" />
              <FormControlLabel value="block" control={<Radio sx={{ color: "black" }} />} label="No" />
            </RadioGroup>
          </FormControl>
        </Paper>

        {/* Winner Type */}
         {/* Winner Type */}
<Paper sx={{ p: 2, backgroundColor: "#fff" }}>
  <FormControl component="fieldset">
    <FormLabel sx={{ color: "black", fontWeight: "bold" }}>Winner Type</FormLabel>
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
        <FormControlLabel key={type} value={type} control={<Radio sx={{ color: "black" }} />} label={type} />
      ))}
    </RadioGroup>
  </FormControl>
</Paper>


        {/* Themes */}
        <Paper sx={{ p: 2, backgroundColor: "#fff" }}>
          <FormControl component="fieldset">
            <FormLabel sx={{ color: "black", fontWeight: "bold" }}>Themes</FormLabel>
            <RadioGroup
              row
              value={this.state.theme}
              onChange={(e) => this.setState({ theme: e.target.value })}
            >
              {["Black", "White", "Red","yellow","pink"].map((theme) => (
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
          onClick={() => this.setState({ setting: false })}
        >
          Save and Exit
        </Button>
      </Stack>
    </Box>
  </Slide>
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
		);
	}
}

export default LetsPlayBingo;
