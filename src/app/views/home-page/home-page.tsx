import React from "react";
import { Card, Box, Typography, Button } from "@mui/material";
import HistoryIcon from "@mui/icons-material/History";
import { Link, Navigate, useNavigate } from "react-router-dom";

export default function HomePage() {
   const navigate = useNavigate();
   
  return (
    <Card
      sx={{
        p: 4,
        m: 2,
        height: "75vh",
        borderRadius: "12px",

        boxShadow: "0px 16px 32px 0px #EEEFF2, 0px 8px 16px 0px #EEEFF2",
      }}
    >
      <Box display={"flex"} flexDirection={"row-reverse"}>
           <Link to="/previous-bookings" style={{ textDecoration: "none", color: "#212D98", fontWeight: 500, display: "flex", alignItems: "center" }}>
            <HistoryIcon fontSize="small" style={{ marginRight: 4 }} />
            Previous Bookings
          </Link>
        </Box>

        {/* Main Content */}
        <Box textAlign="center" alignItems={"center"} justifyContent={"center"} height={"100%"} display={"flex"} flexDirection={"column"}>
          <Typography
            variant="h5"
            fontWeight="bold"
            gutterBottom
            sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}
          >
            ✈️ Plan your next journey with ease!
          </Typography>

          <Typography color="text.secondary" mb={2}>
            Book your flight in just 4 quick steps — choose your trip, enter passenger details, <br />
            pick add-ons, and confirm payment. It only takes a few minutes!
          </Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#212D98",
              "&:hover": { backgroundColor: "#1a237e" },
              px: 4,
              py: 1.5,
              borderRadius: "8px",
              fontWeight: 600,
            }}
            onClick={() => navigate('/flight-booking')}
          >
            Start Booking!
          </Button>
        </Box>
    </Card>
  );
}
