import React, { useState } from "react";
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Card,
  Dialog,
  DialogContent,
  Typography,
  IconButton,
  Link,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import CloseIcon from "@mui/icons-material/Close";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";

import { fullFormSchema } from "./components/validations"; 
import PassengerDetailsForm from "./components/passengerDetails/passengerDetailsForm";
import ReviewAndSubmit from "./components/review/reviewAndSubmitForm";
import CustomerDetailsForm from "./components/customerDetails/customerDetailsForm";
import MultiCityBookingForm from "./components/bookingDetails/multiCityBookingForm";
import OneWayBookingForm from "./components/bookingDetails/oneWayBookingForm";
import RoundTripBookingForm from "./components/bookingDetails/roundTripBookingForm";

const steps = ["Customer Details", "Booking Details", "Passengers", "Review"];

const stepFields: Record<number, string[]> = {
  0: ["travelType", "name", "email", "phone", "gender", "nationality", "age"],
  1: ["booking.trips", "booking.passengersCount", "booking.languages", "booking.travelClass"],
  2: ["passengers"],
  3: [],
};

export default function BookingDetailsPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [openSuccess, setOpenSuccess] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const navigate = useNavigate();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); 

  const methods = useForm({
    resolver: yupResolver(fullFormSchema),
    defaultValues: {
      travelType: "",
      name: "",
      email: "",
      phone: "",
      gender: "",
      nationality: "",
      age: "",
      booking: {
        origin: "",
        destination: "",
        departureDate: "",
        returnDate: "",
        passengersCount: "",
        languages: [],
        travelClass: "",
      },
      passengers: [
        {
          name: "",
          passengerType: "",
          age: "",
          guardianName: "",
          gender: "",
          seatPreference: "",
          passportNumber: "",
        },
      ],
    },
    mode: "onChange",
  });

  const { trigger, handleSubmit, reset, getValues, formState: { isValid } } = methods;

  const handleNext = async () => {
    const fields = stepFields[activeStep];
    if (fields.length > 0) {
      const valid = await trigger(fields, { shouldFocus: true });
      if (!valid) return;
    }
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const onSubmit = (data: any) => {
    const existing = JSON.parse(localStorage.getItem("bookings") || "[]");
    const updated = [...existing, data];
    localStorage.setItem("bookings", JSON.stringify(updated));
    setOpenSuccess(true);
  };

  const handleCancelBooking = () => {
    reset();
    setCancelOpen(false);
    navigate("/");
  };

  const renderBookingForm = () => {
    switch (getValues("travelType")) {
      case "One Way":
        return <OneWayBookingForm />;
      case "Round Trip":
        return <RoundTripBookingForm />;
      case "Multi-City":
        return <MultiCityBookingForm />;
      default:
        return null;
    }
  };

  return (
    <FormProvider {...methods}>
      <Card
        sx={{
          p: { xs: 2, sm: 3 },
          borderRadius: "12px",
          m: { xs: 1, sm: 3 },
        }}
      >
        <Box
          display="flex"
          flexDirection={{ xs: "column", md: "row" }} 
          gap={4}
        >
          {/* Stepper */}
          <Box minWidth={{ xs: "100%", md: "250px" }} mb={{ xs: 3, md: 0 }}>
            <Stepper
              activeStep={activeStep}
              orientation={isMobile ? "horizontal" : "vertical"} 
              alternativeLabel={isMobile}
            >
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>

          {/* Step Content */}
          <Box flex={1}>
            {activeStep === 0 && <CustomerDetailsForm />}
            {activeStep === 1 && renderBookingForm()}
            {activeStep === 2 && <PassengerDetailsForm />}
            {activeStep === 3 && (
              <ReviewAndSubmit onSubmit={handleSubmit(onSubmit)} />
            )}

            {/* Navigation */}
            <Box
              mt={4}
              display="flex"
              flexDirection={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "stretch", sm: "center" }}
              gap={2}
            >
              <Button onClick={() => setCancelOpen(true)} fullWidth={isMobile} style = {{color:"#202B8F"}}>
                Cancel
              </Button>

              <Box display="flex" gap={2} flexDirection={{ xs: "column", sm: "row" }} width={{ xs: "100%", sm: "auto" }}>
                {activeStep > 0 && (
                  <Button onClick={handleBack} variant="outlined" fullWidth={isMobile}>
                    Back
                  </Button>
                )}
                {activeStep < steps.length - 1 ? (
                  <Button variant="contained" onClick={handleNext} fullWidth={isMobile} style = {{backgroundColor:"#202B8F"}} >
                    Next
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    style = {{backgroundColor:"#202B8F"}}
                    disabled={!isValid}
                    onClick={handleSubmit(onSubmit)}
                    fullWidth={isMobile}
                  >
                    Submit
                  </Button>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </Card>

      {/* Success Modal */}
      <Dialog open={openSuccess} onClose={() => setOpenSuccess(false)} PaperProps={{
        sx: { borderRadius: "16px", padding: 3, textAlign: "center", minWidth: { xs: "90%", sm: 400 } },
      }}>
        <DialogContent>
          <IconButton
            onClick={() => setOpenSuccess(false)}
            sx={{ position: "absolute", right: 12, top: 12 }}
          >
            <CloseIcon />
          </IconButton>
          <CheckCircleIcon sx={{ fontSize: 60, color: "success.main", mb: 2 }} />
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Your flight is booked!
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Check your trip under ‘Previous Bookings’. Have a pleasant journey!
          </Typography>
          <Link href="/" underline="none" sx={{ fontWeight: 600, color: "primary.main" }}>
            Go Back to Home
          </Link>
        </DialogContent>
      </Dialog>

      {/* Cancel Modal */}
      <Dialog open={cancelOpen} onClose={() => setCancelOpen(false)} PaperProps={{
        sx: { borderRadius: "16px", padding: 3, textAlign: "center", minWidth: { xs: "90%", sm: 400 } },
      }}>
        <DialogContent>
          <IconButton
            onClick={() => setCancelOpen(false)}
            sx={{ position: "absolute", right: 12, top: 12 }}
          >
            <CloseIcon />
          </IconButton>
          <ErrorOutlineIcon sx={{ fontSize: 60, color: "error.main", mb: 2 }} />
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Cancel Booking?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Are you sure you want to cancel your booking? <br />
            Your entered details will not be saved.
          </Typography>
          <Box display="flex" justifyContent="center" flexDirection={{ xs: "column", sm: "row" }} gap={2}>
            <Button variant="outlined" color="error" onClick={handleCancelBooking} fullWidth={isMobile}>
              Yes, Cancel
            </Button>
            <Button variant="contained" color="primary" onClick={() => setCancelOpen(false)} fullWidth={isMobile}>
              Continue Booking
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </FormProvider>
  );
}
