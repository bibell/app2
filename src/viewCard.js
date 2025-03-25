import React, { useState } from "react";
import { Button, Modal, Box, Typography, Grid, Paper } from "@mui/material";
import { styled, useTheme } from "@mui/system";
import cards from "./allcards.js";
import { Link } from "react-router-dom";

const cartelas = cards;

// Styled components for better reusability
const StyledButton = styled(Button)(({ theme }) => ({
  fontWeight: "bold",
  textTransform: "none",
  borderRadius: 8,
  padding: theme.spacing(1, 3),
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

  const handleOpenModal = (number) => {
    const cartela = cartelas[number - 1];
    setSelectedCard(cartela);
    setModalOpen(true);
  };

  return (
    <Box
      sx={{
        textAlign: "center",
        padding: 4,
        backgroundColor:"#e5f3fc;",
        minHeight: "90vh",
        marginTop:'-20px',
        
      }}
    >
      <Typography variant="h3" fontWeight="bold" color="black" mb={4}>
        Cartela List
      </Typography>
      <Box mb={4}>
      <StyledButton 
  variant="contained" 
  color="success" 
  component={Link} 
  to="/home/gameboard"
  sx={{ color: "#fff", textDecoration: "none" }}
>
  Back To The Game
</StyledButton>
      </Box>
      <Grid container spacing={2} justifyContent="center" sx={{width:'60%',
                                                               margin:'auto',
                                                               marginTop:'-40px',
                                                               backgroundColor:'#fff'}}>
        {Array.from({ length: 50 }, (_, i) => (
          <Grid item key={i} xs={2} sm={1}>
            <StyledButton
              variant="contained"
              color="primary"
              onClick={() => handleOpenModal(i)}
              sx={{
                width: "100%",
                minWidth: 30,
                height: 60,
                fontSize: "1.2rem",
              }}
            >
              {i + 1}
            </StyledButton>
          </Grid>
        ))}
      </Grid>
      
      <BingoCardModal open={isModalOpen} onClose={() => setModalOpen(false)} cartela={selectedCard} />
    </Box>
  );
};

export default ViewCards;
