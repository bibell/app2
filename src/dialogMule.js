import React, { useState, useEffect, useContext, useRef } from 'react';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Confetti from 'react-confetti';
import { UserContext } from './context/userContext';
import authAxois from './requestHandler';
import yotbingo from './audio1/yotbingo.mp3';
import io from 'socket.io-client';

const CustomDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(1),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
    justifyContent: 'center',
  },
}));

const socket = io("https://cardselection.onrender.com", { transports: ['websocket'] });

export default function CustomizedDialogs({ cards, calledNumbers, pattern, inputFields }) {
  const [selectedCard, setSelectedCard] = useState(null);
  const [inputNumber, setInputNumber] = useState('');
  const [firstDialogOpen, setFirstDialogOpen] = useState(false);
  const [secondDialogOpen, setSecondDialogOpen] = useState(false);
  const [matchedDiagonals, setMatchedDiagonals] = useState({ diagonal1: false, diagonal2: false });
  const [matchedRows, setMatchedRows] = useState([]);
  const [matchedColumns, setMatchedColumns] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [winStatus, setWinStatus] = useState("አላሸነፈም");

  const { user, updateUser } = useContext(UserContext);
  const audioRef = useRef(new Audio(yotbingo));

  const handleFirstDialogOpen = () => {
    setFirstDialogOpen(true);
  };

  const handleSecondDialogOpen = () => {
    setSecondDialogOpen(true);
    handleCardSearch();
  };

  const handleFirstDialogClose = () => {
    setFirstDialogOpen(false);
  };

  const handleSecondDialogClose = () => {
    setSecondDialogOpen(false);
    setSelectedCard(null);
    setInputNumber('');
    setShowConfetti(false);
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  };

  const handleInputChange = (event) => {
    setInputNumber(event.target.value);
  };

  const handleCardSearch = () => {
    const number = parseInt(inputFields);
    const selectedCard = cards.find(card => card.cardname === `card${number}`);
    if (selectedCard) {
      setSelectedCard(selectedCard);
      setFirstDialogOpen(false);
      setSecondDialogOpen(true);
    } else {
      toast("This card number is not registered");
      setSelectedCard(null);
      setWinStatus(`Cartela ${inputFields} \n is not registered`);
      setShowConfetti(false);
      console.error("Card not found.");
    }
  };

  useEffect(() => {
    if (selectedCard && calledNumbers) {
      // Check for diagonal matches (accounting for free space in the middle)
      const diagonal1Matched =
        (selectedCard.b[0] === 'free' || calledNumbers.b?.includes(selectedCard.b[0])) &&
        (selectedCard.i[1] === 'free' || calledNumbers.i?.includes(selectedCard.i[1])) &&
        (selectedCard.n[2] === 'free' || calledNumbers.n?.includes(selectedCard.n[2])) &&
        (selectedCard.g[3] === 'free' || calledNumbers.g?.includes(selectedCard.g[3])) &&
        (selectedCard.o[4] === 'free' || calledNumbers.o?.includes(selectedCard.o[4]));

      const diagonal2Matched =
        (selectedCard.b[4] === 'free' || calledNumbers.b?.includes(selectedCard.b[4])) &&
        (selectedCard.i[3] === 'free' || calledNumbers.i?.includes(selectedCard.i[3])) &&
        (selectedCard.n[2] === 'free' || calledNumbers.n?.includes(selectedCard.n[2])) &&
        (selectedCard.g[1] === 'free' || calledNumbers.g?.includes(selectedCard.g[1])) &&
        (selectedCard.o[0] === 'free' || calledNumbers.o?.includes(selectedCard.o[0]));

      setMatchedDiagonals({ diagonal1: diagonal1Matched, diagonal2: diagonal2Matched });

      // Check for row matches (accounting for free spaces)
      const newMatchedRows = [];
      for (let rowIndex = 0; rowIndex < 5; rowIndex++) {
        const rowNumbers = [
          { col: 'b', num: selectedCard.b[rowIndex] },
          { col: 'i', num: selectedCard.i[rowIndex] },
          { col: 'n', num: selectedCard.n[rowIndex] },
          { col: 'g', num: selectedCard.g[rowIndex] },
          { col: 'o', num: selectedCard.o[rowIndex] }
        ];

        const isRowMatched = rowNumbers.every(({ col, num }) => 
          num === 'free' || (calledNumbers[col] && calledNumbers[col].includes(num))
        );

        if (isRowMatched) {
          newMatchedRows.push(rowIndex);
        }
      }
      setMatchedRows(newMatchedRows);

      // Check for column matches (accounting for free spaces)
      const newMatchedColumns = [];
      const columns = ['b', 'i', 'n', 'g', 'o'];
      
      columns.forEach(col => {
        const isColumnMatched = selectedCard[col].every(num => 
          num === 'free' || (calledNumbers[col] && calledNumbers[col].includes(num))
        );

        if (isColumnMatched) {
          newMatchedColumns.push(col);
        }
      });
      setMatchedColumns(newMatchedColumns);

      // Determine win status based on pattern
      let isWinner = false;
      switch (pattern) {
        case 'T':
          isWinner = newMatchedRows.includes(0) && newMatchedColumns.includes('n');
          break;
        case 'X':
          isWinner = diagonal1Matched && diagonal2Matched;
          break;
        case 'fullhouse':
          isWinner = newMatchedRows.length === 5 && newMatchedColumns.length === 5;
          break;
        default:
          const numericPattern = parseInt(pattern);
          isWinner = (newMatchedRows.length + newMatchedColumns.length + 
                     (diagonal1Matched ? 1 : 0) + 
                     (diagonal2Matched ? 1 : 0)) >= numericPattern;
      }

      if (isWinner) {
        setShowConfetti(true);
        audioRef.current.play();
        setWinStatus("አሸነፉአል");
        socket.emit('game-winner', 'gameend');
      } else {
        setShowConfetti(false);
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setWinStatus("አላሸነፈም");
      }
    }
  }, [selectedCard, calledNumbers, pattern, inputFields]);

  return (
    <>
      <ToastContainer />
      <Button 
        variant="contained" 
        sx={{
          backgroundColor: "#FF9800", 
          color: "black",
          border: '1px solid yellow'
        }} 
        onClick={handleSecondDialogOpen}
      >
        Check
      </Button>

      <CustomDialog
        onClose={handleSecondDialogClose}
        aria-labelledby="second-dialog-title"
        open={secondDialogOpen}
      >
        {showConfetti && (
          <Confetti 
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              marginLeft: '-50px'
            }} 
          />
        )}
        <DialogContent dividers sx={{ backgroundColor: '#fff', borderRadius: '20px' }}>
          <Typography 
            sx={{ 
              textAlign: 'center', 
              marginBottom: 2,
              width: "30px",
              height: "30px",
              backgroundColor: "red",
              borderRadius: "50%",
              marginLeft: "380px",
              color: "#fff",
              cursor: "pointer"
            }} 
            onClick={handleSecondDialogClose}
          >
            X
          </Typography>
          <Typography 
            sx={{ 
              textAlign: 'center', 
              fontWeight: 'bold', 
              fontSize: '44px',
              marginBottom: 3,
              color: "#7F1D1D"
            }}
          >
            {winStatus}
          </Typography>
         
          <Grid 
            container
            direction="column"
            sx={{ 
              width: "400px",
              margin: "0 auto",
              padding: "20px"
            }}
          >
            <Grid 
              container 
              spacing={1} 
              sx={{ 
                justifyContent: "center",
                marginLeft: "-40px",
                marginTop: "-30px" 
              }}
            >
              {selectedCard && ['b', 'i', 'n', 'g', 'o'].map((col) => (
                <Grid item key={col} sx={{ width: "60px" }}>
                  <Grid container direction="column" spacing={1}>
                    {selectedCard[col].map((number, rowIndex) => {
                      // Check if this cell is part of a matched row (accounting for free space)
                      const isInMatchedRow = matchedRows.includes(rowIndex);
                      
                      // Check if this cell is part of a matched column (accounting for free space)
                      const isInMatchedColumn = matchedColumns.includes(col);
                      
                      // Check if this cell is part of a matched diagonal (accounting for free space)
                      const isInDiagonal1 = matchedDiagonals.diagonal1 && (
                        (col === 'b' && rowIndex === 0) ||
                        (col === 'i' && rowIndex === 1) ||
                        (col === 'n' && rowIndex === 2) ||
                        (col === 'g' && rowIndex === 3) ||
                        (col === 'o' && rowIndex === 4)
                      );
                      
                      const isInDiagonal2 = matchedDiagonals.diagonal2 && (
                        (col === 'b' && rowIndex === 4) ||
                        (col === 'i' && rowIndex === 3) ||
                        (col === 'n' && rowIndex === 2) ||
                        (col === 'g' && rowIndex === 1) ||
                        (col === 'o' && rowIndex === 0)
                      );

                      // Determine cell color
                      let backgroundColor = '#e3ebeb'; // Default color
                      // let backgroundColor = '#ebe134'; // Default color
                      if (number === 'free') {
                        backgroundColor = '#ebe134'; // Free space is always yellow
                      } else if (isInDiagonal1 || isInDiagonal2 || isInMatchedRow || isInMatchedColumn) {
                        backgroundColor = '#ebe134'; // Winning pattern color
                      } else if (calledNumbers[col]?.includes(number)) {
                        backgroundColor = '#22c55e'; // Called number color
                      }

                      return (
                        <Grid item key={`${col}-${rowIndex}`}>
                          <div style={{
                            width: '50px',
                            height: '40px',
                            borderRadius: "5px",
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '18px',
                            fontWeight: 'bold',
                            margin: '0px',
                            color: "#fff",
                            backgroundColor,
                          }}>
                            {number === 'free' ? 'Free' : number}
                          </div>
                        </Grid>
                      );
                    })}
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </DialogContent>
      </CustomDialog>
    </>
  );
}