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
import yotbingo from './audio1/yotbingo.mp3'; // Import the audio file

const CustomDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(1),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
    justifyContent: 'center',
  },
}));

export default function CustomizedDialogs({ cards, calledNumbers, pattern }) {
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

  // Create a ref for the audio object
  const audioRef = useRef(new Audio(yotbingo));

  const handleFirstDialogOpen = () => {
    setFirstDialogOpen(true);
  };

  const handleFirstDialogClose = () => {
    setFirstDialogOpen(false);
  };

  const handleSecondDialogClose = () => {
    setSecondDialogOpen(false);
    setSelectedCard(null); // Reset selected card
    setInputNumber(''); // Clear input field
    setShowConfetti(false); // Hide confetti
    audioRef.current.pause(); // Stop the audio
    audioRef.current.currentTime = 0; // Reset audio to start
  };

  const handleInputChange = (event) => {
    setInputNumber(event.target.value);
  };

  const handleCardSearch = () => {
    const number = parseInt(inputNumber);
    const selectedCard = cards.find(card => card.cardname === `card${number}`);
    if (selectedCard) {
      setSelectedCard(selectedCard);
      setFirstDialogOpen(false);
      setSecondDialogOpen(true);
    } else {
      // Display an error message or handle invalid input
      toast("This card number is not registered");
      console.error("Card not found.");
    }
  };

  useEffect(() => {
    if (selectedCard) {
      // Check for diagonal matches
      const diagonal1Matched =
        calledNumbers.b.includes(selectedCard.b[0]) &&
        calledNumbers.i.includes(selectedCard.i[1]) &&
        calledNumbers.g.includes(selectedCard.g[3]) &&
        calledNumbers.o.includes(selectedCard.o[4]);

      const diagonal2Matched =
        calledNumbers.b.includes(selectedCard.b[4]) &&
        calledNumbers.i.includes(selectedCard.i[3]) &&
        calledNumbers.g.includes(selectedCard.g[1]) &&
        calledNumbers.o.includes(selectedCard.o[0]);

      setMatchedDiagonals({ diagonal1: diagonal1Matched, diagonal2: diagonal2Matched });

      // Check for row matches
      const matchedRows = [];
      for (let i = 0; i < selectedCard.b.length; i++) {
        let rowMatched = true;
        for (const column of Object.keys(selectedCard)) {
          const calledColumn = calledNumbers[column];
          if (calledColumn && Array.isArray(calledColumn) && selectedCard[column][i] !== 'free' && !calledColumn.includes(selectedCard[column][i])) {
            rowMatched = false;
            break;
          }
        }
        if (rowMatched) {
          matchedRows.push(i);
        }
      }
      setMatchedRows(matchedRows);

      // Check for column matches
      const matchedColumns = [];
      for (const column of Object.keys(selectedCard)) {
        const colValues = selectedCard[column];
        const calledColumn = calledNumbers[column];
        if (colValues && Array.isArray(colValues) && calledColumn) {
          const isMatched = colValues.every((num) => num === 'free' || calledColumn.includes(num));
          if (isMatched) {
            matchedColumns.push(column);
          }
        }
      }
      setMatchedColumns(matchedColumns);

      // Check for T pattern (first row and middle column)
      const tPatternMatched =
        matchedRows.includes(0) && // First row
        matchedColumns.includes('n'); // Middle column

      // Check for X pattern (both diagonals)
      const xPatternMatched = diagonal1Matched && diagonal2Matched;

      // Check for full house pattern (all numbers matched)
      const fullHouseMatched =
        matchedRows.length === 5 && // All rows matched
        matchedColumns.length === 5; // All columns matched

      // Determine if the user wins based on the pattern
      let isWinner = false;
      switch (pattern) {
        case 'T':
          isWinner = tPatternMatched;
          break;
        case 'X':
          isWinner = xPatternMatched;
          break;
        case 'fullhouse':
          isWinner = fullHouseMatched;
          break;
        default:
          // For numeric patterns (1, 2, 3, etc.)
          const totalMatchedPatterns =
            (diagonal1Matched ? 1 : 0) +
            (diagonal2Matched ? 1 : 0) +
            matchedRows.length +
            matchedColumns.length;
          isWinner = totalMatchedPatterns >= parseInt(pattern);
      }

      if (isWinner) {
        setShowConfetti(true);
        audioRef.current.play(); // Play the audio when the user wins
        setWinStatus("አሸነፉአል");
      } else {
        setShowConfetti(false);
        audioRef.current.pause(); // Stop the audio if the user doesn't win
        audioRef.current.currentTime = 0; // Reset audio to start
        setWinStatus("አላሸነፈም");
      }
    }
  }, [selectedCard, calledNumbers, pattern]);

  return (
    <>
      <ToastContainer />
      <Button variant="contained" sx={{backgroundColor: "#FF9800", color: "black",border:'1px solid yellow'}} onClick={handleFirstDialogOpen}>
        Check
      </Button>
      <CustomDialog
        onClose={handleFirstDialogClose}
        aria-labelledby="first-dialog-title"
        open={firstDialogOpen}
      >
        <DialogContent dividers sx={{ backgroundColor: '#222222' }}>
          <Typography color={'white'}>Enter a number</Typography>
          <TextField
            sx={{ backgroundColor: 'white' }}
            autoFocus
            margin="dense"
            id="card-number"
            type="number"
            fullWidth
            value={inputNumber}
            onChange={handleInputChange}
          />
        </DialogContent>
        <DialogActions sx={{ backgroundColor: 'black' }}>
          <Button onClick={handleCardSearch} variant="contained" color="primary">
            Search
          </Button>
        </DialogActions>
      </CustomDialog>
      <CustomDialog
        fullWidth
        onClose={handleSecondDialogClose}
        aria-labelledby="second-dialog-title"
        open={secondDialogOpen}
      >
        <DialogContent dividers sx={{ backgroundColor: '#102030', borderRadius: '10px' }}>
          {showConfetti && <Confetti style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            marginLeft: '-50px'
          }} />}
          <Typography sx={{ color: 'gold', marginLeft: '250px' }}>Cartela # {inputNumber}</Typography>
          <Typography sx={{ fontWeight: 'bold', color: '#fff', marginLeft: '250px', fontSize: '30px' }}>{winStatus}</Typography>
          <Grid container justifyContent="center" alignItems="center">
            {['b', 'i', 'n', 'g', 'o'].map((key, index) => (
              <Grid key={key} item>
                <Typography paddingLeft={10} alignSelf={'center'} variant="h6" align="center" color={'white'}>
                  {key.toUpperCase()}
                </Typography>
              </Grid>
            ))}
            {selectedCard && Object.keys(selectedCard).map((key) => (
              <Grid key={key} item xs={2} xl={2}>
                {Array.isArray(selectedCard[key]) && selectedCard[key].map((number, index) => (
                  <Grid
                    key={index}
                    style={{
                      padding: 10,
                      textAlign: 'center',
                      backgroundColor: matchedDiagonals.diagonal1 && (
                        (key === 'b' && index === 0) ||
                        (key === 'i' && index === 1) ||
                        (key === 'n' && index === 2) ||
                        (key === 'g' && index === 3) ||
                        (key === 'o' && index === 4)
                      ) ? '#ebe134' :
                        matchedDiagonals.diagonal2 && (
                          (key === 'b' && index === 4) ||
                          (key === 'i' && index === 3) ||
                          (key === 'n' && index === 2) ||
                          (key === 'g' && index === 1) ||
                          (key === 'o' && index === 0)
                        ) ? '#ebe134' :
                          matchedRows.includes(index) || matchedColumns.includes(key) ? '#ebe134' :
                            calledNumbers[key].includes(number) ? 'red' : 'black',
                      color: 'white',
                      marginBottom: 1,
                      marginLeft: 1,
                    }}
                  >
                    {number === 'free' ? 'Free' : number}
                  </Grid>
                ))}
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions sx={{ backgroundColor: '#222222' }}>
          <Button onClick={() => {
            handleSecondDialogClose();
            setWinStatus("አላሸነፈም");
          }} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </CustomDialog>
    </>
  );
}