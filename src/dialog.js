import React, { useState, useEffect,useContext } from 'react';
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

const CustomDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(1),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
    justifyContent: 'center',
  },
}));

export default function CustomizedDialogs({ cards, calledNumbers }) {
  const [selectedCard, setSelectedCard] = useState(null);
  const [inputNumber, setInputNumber] = useState('');
  const [firstDialogOpen, setFirstDialogOpen] = useState(false);
  const [secondDialogOpen, setSecondDialogOpen] = useState(false);
  const [matchedDiagonals, setMatchedDiagonals] = useState({ diagonal1: false, diagonal2: false });
  const [matchedRows, setMatchedRows] = useState([]);
  const [matchedColumns, setMatchedColumns] = useState([]);

  const [showConfetti, setShowConfetti] = useState(false);
  const {user,updateUser}=useContext(UserContext)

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
      toast("These card number is not registered");
      console.error("Card not found.");
    }
  };


 /************* 
  useEffect(() => {
    if (selectedCard) {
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

      const matchedColumns = Object.keys(selectedCard).filter(column => {
        const col = selectedCard[column];
        const numbers = calledNumbers[column];
        if (col && Array.isArray(col)) {
          return col.every(num => numbers.includes(num));
        }
        return false;
      });
      setMatchedColumns(matchedColumns);

      if (diagonal1Matched || diagonal2Matched || matchedRows.length > 0 || matchedColumns.length > 0) {
        setShowConfetti(true);
        //setTimeout(() => setShowConfetti(false), 5000); // Hide confetti after 5 seconds
     
      }else{
        setShowConfetti(false)
      }
    }
  }, [selectedCard, calledNumbers]);
*********/

useEffect(() => {
    if (selectedCard) {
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
  
      if (diagonal1Matched || diagonal2Matched || matchedRows.length > 0 || matchedColumns.length > 0) {
        setShowConfetti(true);
      } else {
        setShowConfetti(false);
      }
    }
  }, [selectedCard, calledNumbers]);
  



  return (
    <>
      <ToastContainer />
    
      <Button variant="contained" color="primary" onClick={handleFirstDialogOpen}>
        Bingo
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
        
        <DialogContent dividers sx={{ backgroundColor: '#222222'}}>
        {showConfetti && <Confetti style={{
          position:'absolute',
           width:'100%',
           height:'100%',
           marginLeft:'-50px'
        }}/>}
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
          <Button onClick={handleSecondDialogClose} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </CustomDialog>
    </>
  );
}
