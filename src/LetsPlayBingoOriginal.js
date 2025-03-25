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
import {Box,Button,ListItem,Modal,Slide,Stack,Typography} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid';
import {MenuItem, FormControl, InputLabel } from '@mui/material';
//import { Select, MenuItem, InputLabel, FormControl, Box } from '@mui/material';
import { UserContext } from "./context/userContext.js";
// or
import cartela from './images/cartela.jpg'
import pause from './images/pause.jpg'
import play from './images/play.jpg'
import BingoGame from "./newGame.js";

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

///websocket connection for class based connection
this.socket=null


const fetcheData=()=>{}

	}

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
    this.setState(prevState => ({
      menuOpen: !prevState.menuOpen
    }));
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

		return (
	      <>		
		   <Box sx={{display:{md:'block',xl:'block',xs:'none'}}}>	
			 <div className="">	
				<div id="backdrop" className={this.backdropClasses}></div>
				<div id="disclaimer" className={this.alertClasses}>
					<h4 className="no-margin">Bingo! Game</h4>
					<p className="small-text">All of the bingo balls have been called!</p>
					<p>
						<button onClick={this.resetGame}>New Game</button> | <button onClick={this.closeAlert}>Close</button>
					</p>
				</div>

				<header>
					<div className="row" style={{backgroundColor:this.state.colors,border:'3px solid gold'}}>
						<div className="col c50">
							<div className="logo-block">
								   {/* Hamburger Button */}
								   <button className="hamburger" onClick={this.toggleMenu} disabled={this.state.gstate} >
                                          &#9776; {/* Hamburger Icon */}
                                     </button>
								
								 
								<span className="logo-title" style={{color:'gold',marginLeft:'100px'}}>Visit us on  bingobet.net</span>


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
                   
                    <div className="playersBoardArea">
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

                        <button onClick={() => {
                          this.setState({
                            displayCard: 'block',
                            displayTable: 'none'
                          });
                        }}>CARD NUMBER</button>

                        <button onClick={() => {
                          this.setState({
                            open: true
                          });
                        }}>Players History</button>

                        <button onClick={() => {
                          document.querySelector('.btnx').style.backgroundColor = 'black';
                          this.setState({ 
							   //takencards: [],
							   calledNumbers:{b:[],i:[],n:[],g:[],o:[]} });
						  
                        }}>New Game</button>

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
						<div className="col c85" style={{backgroundColor:this.state.colors2}}>
							<BingoBoard balls={this.state.balls}/>
						</div>
						<div className="col c15 padding" style={{backgroundColor:this.state.colors2,height:'100%',paddingTop:'40px'}}>
							 <ul style={{
								      width:'350px',
									  marginTop:'-90px',
									  marginLeft:'-68px'}}>	 
								<Typography sx={{
							   color:'#fff',
							   marginLeft:'10px'
						 }}>Color Change</Typography>		
						 <li>
                           <button style={{
							backgroundColor:'rgb(30, 4, 42)',
							color:'rgb(30, 4, 42)',
							border:'2px solid #fff',
							width:'5px',
							height:'5px'
							
						   }} onClick={()=>{this.setState({
							    colors2:'rgb(30, 4, 42)'
						   })} }>.</button>
						 </li>

						 <li>
                           <button style={{
							backgroundColor:'rgb(3, 10, 62)',
							color:'rgb(3, 10, 62)',
							border:'2px solid #fff',
							width:'5px',
							height:'5px',
						   }} onClick={()=>{this.setState({
							    colors2:'rgb(3, 10, 62)'
						   })} }>.</button>
						 </li>

						 <li>
                           <button style={{
							backgroundColor:'rgb(24, 0, 28)',
							color:'rgb(24, 0, 28)',
							border:'2px solid #fff',
							width:'5px',
							height:'5px',
						   }} onClick={()=>{this.setState({
							   colors2:'rgb(24, 0, 28)'
						   })} }>.</button>
						 </li>

                         
						 <li>
                           <button style={{
							backgroundColor:'black',
							color:'black',
							border:'2px solid #fff',
							width:'5px',
							height:'5px',
						   }} onClick={()=>{this.setState({
							  colors2:'black'
						   })} }>.</button>
						 </li>

						 <li>
                           <button style={{
							backgroundColor:'rgb(7, 19, 8)',
							color:'rgb(7, 19, 8)',
							border:'2px solid #fff',
							width:'5px',
							height:'5px',
						   }} onClick={()=>{this.setState({
							  colors2:'rgb(7, 19, 8)'
						   })} }>.</button>
						 </li>

                         

						 </ul>
							<BallDisplay balls={this.state.balls} />
						</div>
					</div>
				</section>

				<section id="buttons" style={{backgroundColor:this.state.colors,height:'200px',border:'3px solid gold'}}>
					<div className="row">
						<div className="col c40">
							<ul style={{width:'190%'}}>

						  <li>
						   {/*			
							<button style={{backgroundColor:'#204060'}} onClick={() => {
								    console.log(this.state.calledNumbers)
								if(this.state.wallet>0 && this.state.takencards.length>2){	
                                    if (this.state.newGame) {

			//	   if(true){  
			//		if (true) {	
///////////////////////////////////// starting of saving players history to the backend

	  	
const now = new Date();
const hours = now.getHours();
const minutes = now.getMinutes();
const seconds = now.getSeconds();

const isAM = hours < 12;
const period = isAM ? 'AM' : 'PM';

// Convert to 12-hour format
const hours12 = hours % 12 || 12;	


const playersinfo={
	casher_name:sessionStorage.getItem('vb'),
	date_of_play:Date().toString().slice(0,16),
	time_of_play:`${hours12}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${period}`,
	number_of_players:this.state.takencards.length,
	betamount:this.state.betamount,
	revenue:this.state.betamount*this.state.takencards.length*this.state.percentage,
	wallet:this.state.wallet,
 } 

     //const newUpdates={level:this.state.takencards.length,wallet:parseInt(user.wallet)-parseInt(this.state.betamount*this.state.takencards.length*0.2)}
	  //sess]ionStorage.setItem('name',user.name)
	  this.state.wallet=parseInt(this.state.wallet)-parseInt(this.state.betamount*this.state.takencards.length*this.state.percentage)
	  //const newUpdates={...user,wallet:user.wallet-parseInt(user.betamount*user.level*0.2)}
  //sessionStorage.setItem('name',user.name)
  //updateUser(newUpdates)
	  //updateUser(newUpdates) 


console.log('these is the message to get the proper wallet')  
//console.log(playersinfo.wallet)
//console.log() 


const info={
    sname:sessionStorage.getItem('sname'),
    name:sessionStorage.getItem('vb'),
    wallet:parseInt(this.state.wallet)-parseInt(this.state.betamount*this.state.takencards.length*this.state.percentage)
  }
	


  authAxois.post('/casher/edit/wallet/info',info).then((r)=>{
    console.log(r)
    
 }).catch((e)=>{
    console.log(e)
 })




 authAxois.post('/casher/save/playershistory',playersinfo).then((response)=>{
	console.log(response)
 }).catch(e=>e)


                                         this.startGame();
										 const audiox = new Audio(bingo);
										 audiox.play();
/////////////////////////////////////////////////////////////////////////////////										

                                    } else {
                                         this.toggleGame();
										 const audio=new Audio(stop)
										 audio.play()
										 toast.success('Game Paused')
                                      }
								}else{
									toast.error('you dont have enough wallet or No Players Registerd')
								}
                                     }} disabled={this.state.bng}>
								{this.state.newGame ? "Start" : this.state.running ? "Pause" : "Resume"}
							</button>
							*/}

<button 
  style={{ backgroundColor: '#204060' }}
  onClick={() => {
    console.log(this.state.calledNumbers);

    if (this.state.wallet > 0 && this.state.takencards.length > 2) {
      if (this.state.newGame) {
        // Save player information
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        const isAM = hours < 12;
        const period = isAM ? 'AM' : 'PM';
        const hours12 = hours % 12 || 12; // Convert to 12-hour format

        const playersInfo = {
          casher_name: sessionStorage.getItem('vb'),
          date_of_play: Date().toString().slice(0, 16),
          time_of_play: `${hours12}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${period}`,
          number_of_players: this.state.takencards.length,
          betamount: this.state.betamount,
          revenue: this.state.betamount * this.state.takencards.length * this.state.percentage,
          wallet: this.state.wallet,
        };

        this.setState(prevState => ({
          wallet: prevState.wallet - parseInt(
            this.state.betamount * this.state.takencards.length * this.state.percentage
          ),
        }));

        const info = {
          sname: sessionStorage.getItem('sname'),
          name: sessionStorage.getItem('vb'),
          wallet: parseInt(this.state.wallet) - parseInt(
            this.state.betamount * this.state.takencards.length * this.state.percentage
          ),
        };

        authAxois.post('/casher/edit/wallet/info', info)
          .then(response => console.log(response))
          .catch(error => console.log(error));

        authAxois.post('/casher/save/playershistory', playersInfo)
          .then(response => console.log(response))
          .catch(error => console.log(error));

        // Play the "game started" audio and start the game with a delay
        const startAudio = new Audio(bingo);
        startAudio.play();

        setTimeout(() => {
          this.startGame();
        }, 2000); // 2-second delay before starting the game

      } else {
        // Pause the game and play the "game paused" audio
        this.toggleGame();
       // const pauseAudio = new Audio(stop);
        //pauseAudio.play();
        toast.success('Game Paused');
      }
    } else {
      toast.error('You don’t have enough wallet or no players registered');
    }
  }}
  disabled={this.state.bng}
>
  {this.state.newGame ? "Start" : this.state.running ? "Pause" : "Resume"}
</button>


   

						  </li>
						  <li>	
							<button style={{backgroundColor:'#204060'}} onClick={this.callNumber} disabled={this.state.running ? "disabled" : ""}>
								Next Number
							</button>
						  </li>
						  <li>	
							<CustomizedDialogs style={{backgroundColor:'#204060'}}  className="dial" cards={this.state.newArray} calledNumbers={this.state.calledNumbers} isGameStarted={true}/>
						  </li>
						  <li>	
							 <button style={{backgroundColor:'#204060'}}  onClick={this.resetGame} disabled={this.state.rst}>New Game</button>
						   </li>
                         
						   <li>						    
							 <button style={{backgroundColor:'#204060'}} >Shuffle</button>						    
					     </li>

			<Box sx={{
				 position:'absolute',
				 marginLeft:'650px'
			}}>			 
						 <Typography sx={{
							color:'#fff',
							marginLeft:'50px'
						 }}>Color Change</Typography>		
						 <li>
                           <button style={{
							backgroundColor:'rgb(158, 19, 141)',
							color:'rgb(158, 19, 141)',
							border:'2px solid #fff',
							borderRadius:'20px'
						   }} onClick={()=>{this.setState({
							    colors:'rgb(158, 19, 141'
						   })} }>.</button>
						 </li>

						 <li>
                           <button style={{
							backgroundColor:'rgb(11, 8, 15)',
							color:'rgb(11, 8, 15)',
							border:'2px solid #fff',
							borderRadius:'20px'
						   }} onClick={()=>{this.setState({
							    colors:'rgb(11, 8, 15)'
						   })} }>.</button>
						 </li>

						 <li>
                           <button style={{
							backgroundColor:'rgb(14, 116, 8)',
							color:'rgb(14, 116, 8)',
							border:'2px solid #fff',
							borderRadius:'20px'
						   }} onClick={()=>{this.setState({
							   colors:'rgb(14, 116, 8)'
						   })} }>.</button>
						 </li>

                         
						 <li>
                           <button style={{
							backgroundColor:'rgb(130, 42, 13)',
							color:'rgb(130, 42, 13)',
							border:'2px solid #fff',
							borderRadius:'20px'
						   }} onClick={()=>{this.setState({
							  colors:'rgb(130, 42, 13)'
						   })} }>.</button>
						 </li>

						 <li>
                           <button style={{
							backgroundColor:'rgb(9, 145, 203)',
							color:'rgb(9, 145, 203)',
							border:'2px solid #fff',
							borderRadius:'20px'
						   }} onClick={()=>{this.setState({
							  colors:'rgb(9, 145, 203)'
						   })} }>.</button>
						 </li>

                </Box>

						 </ul>
						</div>
						<br/>
							


						<div className="col c40 text-center">
							<div id="speed" style={{}}>
								<span>Slow</span>
								<input onChange={(e) => this.setDelay(e)} type="range" value={this.state.delay} min="1000" max="7000" step="100" />
								<span>Fast</span>
							</div>
						</div>

						<div className="col c20 text-right">
						
							{this.state.speechEnabled ? (
								<Select
									name="voiceselect"
									placeholder="Choose Caller"
									searchable
									onBlurResetsInput={true}
									value={this.state.selectedCaller ? this.state.selectedCaller.value : ""}
									onChange={this.chooseCaller}
									options={_.map(this.state.voices, (voice, index) => ({
										value: index,
										label: voice.name + " / " + getLanguageText(voice.lang),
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


<section>
    
<div className='userscard'>


<div className='usersca'>
   
 <div className='userexploit'>
   <br/><br/>



 </div>  

 {/*******************************  bet amount ***************************/}
	<div className='allcards'>
           <h2 className="betmony">
			  {this.state.takencards.length*this.state.amountValue-parseInt(this.state.takencards.length*this.state.amountValue*this.state.percentage)}<br/> ETB
		   </h2>
	     
	</div>






<Modal open={this.state.open} onClose={()=>{this.setState({open:false})}}>
	 
<div className="playerstablehistory">
    
	<Box sx={{
		position:'absolute',
		marginTop:'20px',
		marginLeft:'80px',
		width:'80%',
		height:'100%',
		backgroundColor:'#fff'
	}}>
	<div style={{ height: '500px', width: '100%' }}>
	<div style={{ height: '350px', width: '100%' }}>
	
   <div>
	<DatePicker
          selected={this.state.selectedDate}
          onChange={this.handleDateChange}
          dateFormat="EEE MMM dd yyyy"
          placeholderText="Select Date"
		  style={{
			padding:'20px',
			marginLeft:'50px'
		  }}
        />
      </div>

      <div>
<MenuItem direction='horizontal'>

     <ListItem sx={{
	
	 }}>		
        <Typography variant="h6" sx={{
			backgroundColor:'#eeeeee',
			padding:'10px',
			margin:'10px',
			width:'45%',
			fontFamily:'arial',
			
			
		}}>
		<p style={{fontSize:'10px'}}>Revenue per Day</p>
          {this.state.totalRevenueByDay} ETB
        </Typography>
     </ListItem>

	 <ListItem>  
		<Typography variant="h6" sx={{
			backgroundColor:'#eeeeee',
			padding:'10px',
			margin:'10px',
			width:'45%',
			fontFamily:'arial',
			
		}}>
         <p style={{fontSize:'10px'}}>Current Wallet</p>{this.state.wallet} ETB
        </Typography>
     </ListItem>

     <ListItem>
		<Typography variant="h6" sx={{
			backgroundColor:'#eeeeee',
			padding:'10px',
			margin:'10px',
			width:'55%',
			fontFamily:'arial',
			
		}}> <p style={{fontSize:'10px'}}>Total Revenue</p> {this.state.totalRevenue} ETB</Typography>
      </ListItem>

</MenuItem>		
      </div>
		
			<DataGrid
			  rows={this.state.rows}
			  columns={this.state.columen}
			  pageSize={5}
			  rowsPerPageOptions={[5]}
			  checkboxSelection
			/>
		
		  </div>
		 
		</div>
	</Box>
	
	
	
	</div>
</Modal>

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


 <Modal open={this.state.connection}
          aria-labelledby="internet-connection-lost-modal"  // Accessibility
          aria-describedby="internet-connection-lost-description" // Accessibility
        >
          <Box sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: '#102030', // Or a semi-transparent overlay: 'rgba(16, 32, 48, 0.9)'
            display: 'flex',
            flexDirection: 'column', // Align items vertically
            justifyContent: 'center', // Vertically center content
            alignItems: 'center',     // Horizontally center content
          }}>
            <Box sx={{ textAlign: 'center' }}> {/* Center text within the inner box */}
              <Typography variant="h4" color="white" gutterBottom> {/* Larger heading */}
                Internet Connection Lost
              </Typography>
              <Typography variant="body1" color="white">
                Please check your internet connection.  The application may not function correctly offline.
              </Typography>
              {/* Optional: Add a retry button or other instructions */}
              {/* <Button variant="contained" color="primary" sx={{ mt: 2 }}>Retry</Button> */}
            </Box>
          </Box>
        </Modal>



          </>
		);
	}
}

export default LetsPlayBingo;
