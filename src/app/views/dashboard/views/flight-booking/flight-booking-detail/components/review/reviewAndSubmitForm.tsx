import React from "react";
import { useFormContext } from "react-hook-form";
import {
  Box,
  Typography,
  Divider,
  Grid,
  Paper,
} from "@mui/material";

export default function ReviewAndSubmit() {
  const { getValues } = useFormContext();
  const values = getValues(); // all data from form

  return (
    <Box sx={{ p: 4, borderRadius: 3 }}>
  {/* Page Header */}
  <Typography variant="h6" fontWeight="bold" gutterBottom>
    Review
  </Typography>
  <Typography variant="body2" color="text.secondary" gutterBottom>
    Double-check your selections and confirm your booking.
  </Typography>

  {/* ---------------- Customer Details ---------------- */}
  <Box sx={{ mt: 3, mb: 3 }}>
    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
      Customer Details
    </Typography>

    <Grid container spacing={4} sx={{ mb: 2 }}>
      <Grid item xs={12}>
        <Typography>
          <strong>Travel Type:</strong>
        </Typography>
        <Typography>{values.travelType}</Typography>
      </Grid>
    </Grid>

    <Grid container spacing={4} sx={{ mb: 2 }}>
      <Grid item xs={4}>
        <Typography><strong>Name:</strong></Typography>
        <Typography>{values.name}</Typography>
      </Grid>
      <Grid item xs={4}>
        <Typography><strong>Email:</strong></Typography>
        <Typography>{values.email}</Typography>
      </Grid>
      <Grid item xs={4}>
        <Typography><strong>Phone Number:</strong></Typography>
        <Typography>{values.phone}</Typography>
      </Grid>
    </Grid>

    <Grid container spacing={4}>
      <Grid item xs={4}>
        <Typography><strong>Gender:</strong></Typography>
        <Typography>{values.gender}</Typography>
      </Grid>
      <Grid item xs={4}>
        <Typography><strong>Nationality:</strong></Typography>
        <Typography>{values.nationality}</Typography>
      </Grid>
      <Grid item xs={4}>
        <Typography><strong>Age:</strong></Typography>
        <Typography>{values.age}</Typography>
      </Grid>
    </Grid>
  </Box>

  <Divider sx={{ my: 3 }} />

  {/* ---------------- Booking Details ---------------- */}
  <Box>
    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
      Booking Details
    </Typography>

    <Grid container spacing={4} sx={{ mb: 2 }}>
      <Grid item xs={4}>
        <Typography><strong>Origin:</strong></Typography>
        <Typography>{values.booking?.trips?.[0]?.origin || "-"}</Typography>
      </Grid>
      <Grid item xs={4}>
        <Typography><strong>Destination:</strong></Typography>
        <Typography>{values.booking?.trips?.[0]?.destination || "-"}</Typography>
      </Grid>
      <Grid item xs={4}>
        <Typography><strong>Departure Date:</strong></Typography>
        <Typography>{values.booking?.trips?.[0]?.departureDate .format("DD/MM/YYYY")|| "-"}</Typography>
      </Grid>
    </Grid>

    <Grid container spacing={4} sx={{ mb: 2 }}>
    {values.booking?.trips?.[0]?.returnDate && (
      <Grid item xs={4}>
        <Typography><strong>Return Date:</strong></Typography>
        <Typography>{values.booking.trips[0].returnDate.format("DD/MM/YYYY")}</Typography>
      </Grid>
    )}
      <Grid item xs={4}>
        <Typography><strong>No. of Passengers:</strong></Typography>
        <Typography>{values.booking.passengersCount}</Typography>
      </Grid>
      <Grid item xs={4}>
        <Typography><strong>Travel Class:</strong></Typography>
        <Typography>{values.booking.travelClass}</Typography>
      </Grid>
    </Grid>

    {values.booking.languages?.length > 0 && (
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Typography><strong>Languages:</strong></Typography>
          <Typography>{values.booking.languages.join(", ")}</Typography>
        </Grid>
      </Grid>
    )}
  </Box>

  <Divider sx={{ my: 3 }} />

  {/* ---------------- Passenger Details ---------------- */}
  <Box>
    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
      Passenger Details
    </Typography>

    {values.passengers?.map((p: any, idx: number) => (
      <Box key={idx} sx={{mb: 2}}>
        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
          Passenger {idx + 1}
        </Typography>

        <Grid container spacing={4} sx={{ mb: 1 }}>
          <Grid item xs={4}>
            <Typography><strong>Name:</strong></Typography>
            <Typography>{p.name}</Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography><strong>Passenger Type:</strong></Typography>
            <Typography>{p.passengerType}</Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography><strong>Age:</strong></Typography>
            <Typography>{p.age}</Typography>
          </Grid>
        </Grid>

        <Grid container spacing={4} sx={{ mb: 1 }}>
          {p.age < 18 && (
            <Grid item xs={4}>
              <Typography><strong>Guardian Name:</strong></Typography>
              <Typography>{p.guardianName}</Typography>
            </Grid>
          )}
          <Grid item xs={4}>
            <Typography><strong>Gender:</strong></Typography>
            <Typography>{p.gender}</Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography><strong>Seat Preference:</strong></Typography>
            <Typography>{p.seatPreference}</Typography>
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          <Grid item xs={4}>
            <Typography><strong>Passport Number:</strong></Typography>
            <Typography>{p.passportNumber}</Typography>
          </Grid>
        </Grid>
      </Box>
    ))}
  </Box>
</Box>

  );
}



// // import React from "react";
// // import { useFormContext } from "react-hook-form";
// // import {
// //   Box,
// //   Typography,
// //   Divider,
// //   Grid,
// //   Paper,
// // } from "@mui/material";

// // export default function ReviewAndSubmit() {
// //   const { getValues } = useFormContext();
// //   const values = getValues(); // all data from form

// //   return (
// //     <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
// //       {/* Page Header */}
// //       <Typography variant="h6" fontWeight="bold" gutterBottom>
// //         Review
// //       </Typography>
// //       <Typography variant="body2" color="text.secondary" gutterBottom>
// //         Double-check your selections and confirm your booking.
// //       </Typography>

// //       {/* Customer Details */}
// //       <Box sx={{ mt: 3, mb:3 }}>
// //         <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
// //           Customer Details
// //         </Typography>
// //          <Grid container spacing={2} sx={{ mb: 2 }}>
// //     <Grid item xs={12}>
// //       <strong>Travel Type</strong><br />{values.travelType}
// //     </Grid>
// //   </Grid>

// //   {/* Row 2 - Name, Email, Phone */}
// //   <Grid container spacing={2} sx={{ mb: 2 }}>
// //     <Grid item xs={4}>
// //       <strong>Name</strong><br />{values.name}
// //     </Grid>
// //     <Grid item xs={4}>
// //       <strong>Email</strong><br />{values.email}
// //     </Grid>
// //     <Grid item xs={4}>
// //       <strong>Phone Number</strong><br />{values.phone}
// //     </Grid>
// //   </Grid>

// //   {/* Row 3 - Gender, Nationality, Age */}
// //   <Grid container spacing={2}>
// //     <Grid item xs={4}>
// //       <strong>Gender</strong><br />{values.gender}
// //     </Grid>
// //     <Grid item xs={4}>
// //       <strong>Nationality</strong><br />{values.nationality}
// //     </Grid>
// //     <Grid item xs={4}>
// //       <strong>Age</strong><br />{values.age}
// //     </Grid>
// //   </Grid>
// //       </Box>

// //       <Divider sx={{ my: 3 }} />

// //       {/* Booking Details */}
// //      <Box>
// //   <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
// //     Booking Details
// //   </Typography>

// //   {/* Row 1: Origin, Destination, Departure Date */}
// //   <Grid container spacing={2} sx={{ mb: 1 }}>
// //     <Grid item xs={4}>
// //       <strong>Origin</strong><br />{values.booking.origin}
// //     </Grid>
// //     <Grid item xs={4}>
// //       <strong>Destination</strong><br />{values.booking.destination}
// //     </Grid>
// //     <Grid item xs={4}>
// //       <strong>Departure Date</strong><br />{values.booking.departureDate}
// //     </Grid>
// //   </Grid>

// //   {/* Row 2: Return Date (if exists), Passengers, Travel Class */}
// //   <Grid container spacing={2} sx={{ mb: 1 }}>
// //     {values.booking.returnDate && (
// //       <Grid item xs={4}>
// //         <strong>Return Date</strong><br />{values.booking.returnDate}
// //       </Grid>
// //     )}
// //     <Grid item xs={4}>
// //       <strong>No. of Passengers</strong><br />{values.booking.passengersCount}
// //     </Grid>
// //     <Grid item xs={4}>
// //       <strong>Travel Class</strong><br />{values.booking.travelClass}
// //     </Grid>
// //   </Grid>

// //   {/* Row 3: Languages */}
// //   {values.booking.languages?.length > 0 && (
// //     <Grid container spacing={2}>
// //       <Grid item xs={12}  
// //       sx={{
// //       justifyContent: "space-evenly"}}>
// //         <strong>Languages</strong><br />{values.booking.languages.join(", ")}
// //       </Grid>
// //     </Grid>
// //   )}
// // </Box>


// //       <Divider sx={{ my: 3 }} />

// //       {/* Passenger Details */}
// //   <Box>
// //   <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
// //     Passenger Details
// //   </Typography>

// //   {values.passengers?.map((p: any, idx: number) => (
// //     <Box key={idx} sx={{ mb: 3}}>
// //       <Typography
// //         variant="subtitle2"
// //         fontWeight="bold"
// //         gutterBottom
// //         sx={{ mb: 1 }}
// //       >
// //         Passenger {idx + 1}
// //       </Typography>

// //       {/* Row 1: Name, Passenger Type, Age */}
// //       <Grid container spacing={2} sx={{ mb: 1 }}>
// //         <Grid item xs={4}><strong>Name</strong><br />{p.name}</Grid>
// //         <Grid item xs={4}><strong>Passenger Type</strong><br />{p.passengerType}</Grid>
// //         <Grid item xs={4}><strong>Age</strong><br />{p.age}</Grid>
// //       </Grid>

// //       {/* Row 2: Guardian (if minor), Gender, Seat Preference */}
// //       <Grid container spacing={2} sx={{ mb: 1 }}>
// //         {p.age < 18 && (
// //           <Grid item xs={4}><strong>Guardian Name</strong><br />{p.guardianName}</Grid>
// //         )}
// //         <Grid item xs={4}><strong>Gender</strong><br />{p.gender}</Grid>
// //         <Grid item xs={4}><strong>Seat Preference</strong><br />{p.seatPreference}</Grid>
// //       </Grid>

// //       {/* Row 3: Passport Number */}
// //       <Grid container spacing={2}>
// //         <Grid item xs={4}><strong>Passport Number</strong><br />{p.passportNumber}</Grid>
// //       </Grid>
// //     </Box>
// //   ))}
// // </Box>
// //     </Paper>
// //   );
// // }




















// // // import { useFormContext } from "react-hook-form";
// // // import { Box, Typography, Grid, Divider } from "@mui/material";

// // // export default function ReviewAndSubmit() {
// // // //   const { getValues } = useFormContext();
// // // //   const values = getValues();

// // // //   const customer = values?.customer || {};
// // // //   const booking = values?.booking || {};
// // // //   const passengers = values?.passengers || [];

// // //     const customer = {};
// // //     const booking = {};
// // //     const passengers: any[] = [];

// // //   return (
// // //     <Box>
// // //       <Typography variant="h6" gutterBottom>
// // //         Review
// // //       </Typography>
// // //       <Typography variant="body2" color="text.secondary" gutterBottom>
// // //         Double-check your selections and confirm your booking.
// // //       </Typography>

// // //       {/* Customer Details */}
// // //       <Box mt={2}>
// // //         <Typography variant="subtitle1">Customer Details</Typography>
// // //         <Grid container spacing={2}>
// // //           <Grid item xs={4}>Travel Type: {customer?.travelType || "-"}</Grid>
// // //           <Grid item xs={4}>Name: {customer?.name || "-"}</Grid>
// // //           <Grid item xs={4}>Email: {customer?.email || "-"}</Grid>
// // //           <Grid item xs={4}>Phone: {customer?.phoneNumber || "-"}</Grid>
// // //           <Grid item xs={4}>Gender: {customer?.gender || "-"}</Grid>
// // //           <Grid item xs={4}>Nationality: {customer?.nationality || "-"}</Grid>
// // //           <Grid item xs={4}>Age: {customer?.age || "-"}</Grid>
// // //         </Grid>
// // //       </Box>

// // //       <Divider sx={{ my: 2 }} />

// // //       {/* Booking Details */}
// // //       <Box mt={2}>
// // //         <Typography variant="subtitle1">Booking Details</Typography>
// // //         <Grid container spacing={2}>
// // //           <Grid item xs={4}>Origin: {booking?.origin || "-"}</Grid>
// // //           <Grid item xs={4}>Destination: {booking?.destination || "-"}</Grid>
// // //           <Grid item xs={4}>Departure Date: {booking?.departureDate || "-"}</Grid>
// // //           <Grid item xs={4}>Return Date: {booking?.returnDate || "-"}</Grid>
// // //           <Grid item xs={4}>No. of Passengers: {booking?.noOfPassengers || "-"}</Grid>
// // //           <Grid item xs={4}>Travel Class: {booking?.travelClass || "-"}</Grid>
// // //         </Grid>
// // //       </Box>

// // //       <Divider sx={{ my: 2 }} />

// // //       {/* Passenger Details */}
// // //       <Box mt={2}>
// // //         <Typography variant="subtitle1">Passenger Details</Typography>
// // //         {passengers.length > 0 ? (
// // //           passengers.map((p: any, idx: number) => (
// // //             <Box key={idx} mt={2}>
// // //               <Typography variant="body2">Passenger {idx + 1}</Typography>
// // //               <Grid container spacing={2}>
// // //                 <Grid item xs={4}>Name: {p.name || "-"}</Grid>
// // //                 <Grid item xs={4}>Passenger Type: {p.passengerType || "-"}</Grid>
// // //                 <Grid item xs={4}>Age: {p.age || "-"}</Grid>
// // //                 <Grid item xs={4}>Gender: {p.gender || "-"}</Grid>
// // //                 <Grid item xs={4}>Seat Preference: {p.seatPreference || "-"}</Grid>
// // //                 <Grid item xs={4}>Passport Number: {p.passportNumber || "-"}</Grid>
// // //               </Grid>
// // //             </Box>
// // //           ))
// // //         ) : (
// // //           <Typography>No passengers added.</Typography>
// // //         )}
// // //       </Box>
// // //     </Box>
// // //   );
// // // }


// // // import React from "react";
// // // import { useFormContext } from "react-hook-form";
// // // import { Box, Typography, Divider, Grid } from "@mui/material";

// // // export default function ReviewAndSubmit() {
// // //   const { getValues } = useFormContext();
// // //   const values = getValues(); // all data from form

// // //   return (
// // //     <Box>
// // //       <Typography variant="h6" gutterBottom>
// // //         Customer Details
// // //       </Typography>
// // //       <Grid container spacing={2}>
// // //         <Grid item xs={4}><strong>Travel Type:</strong> {values.travelType}</Grid>
// // //         <Grid item xs={4}><strong>Name:</strong> {values.name}</Grid>
// // //         <Grid item xs={4}><strong>Email:</strong> {values.email}</Grid>
// // //         <Grid item xs={4}><strong>Phone Number:</strong> {values.phone}</Grid>
// // //         <Grid item xs={4}><strong>Gender:</strong> {values.gender}</Grid>
// // //         <Grid item xs={4}><strong>Nationality:</strong> {values.nationality}</Grid>
// // //         <Grid item xs={4}><strong>Age:</strong> {values.age}</Grid>
// // //       </Grid>

// // //       <Divider sx={{ my: 2 }} />

// // //       <Typography variant="h6" gutterBottom>
// // //         Booking Details
// // //       </Typography>
// // //       <Grid container spacing={2}>
// // //         <Grid item xs={6}><strong>Origin:</strong> {values.booking.origin}</Grid>
// // //         <Grid item xs={6}><strong>Destination:</strong> {values.booking.destination}</Grid>
// // //         <Grid item xs={6}><strong>Departure Date:</strong> {values.booking.departureDate}</Grid>
// // //         <Grid item xs={6}><strong>Return Date:</strong> {values.booking.returnDate}</Grid>
// // //         <Grid item xs={6}><strong>No. of Passengers:</strong> {values.booking.passengersCount}</Grid>
// // //         <Grid item xs={6}><strong>Travel Class:</strong> {values.booking.travelClass}</Grid>
// // //         <Grid item xs={12}><strong>Languages:</strong> {values.booking.languages?.join(", ")}</Grid>
// // //       </Grid>

// // //       <Divider sx={{ my: 2 }} />

// // //       <Typography variant="h6" gutterBottom>
// // //         Passenger Details
// // //       </Typography>
// // //       {values.passengers?.map((p: any, idx: number) => (
// // //         <Box key={idx} sx={{ mb: 2, p: 2, border: "1px solid #ddd", borderRadius: 2 }}>
// // //           <Typography variant="subtitle1">Passenger {idx + 1}</Typography>
// // //           <Grid container spacing={2}>
// // //             <Grid item xs={4}><strong>Name:</strong> {p.name}</Grid>
// // //             <Grid item xs={4}><strong>Passenger Type:</strong> {p.passengerType}</Grid>
// // //             <Grid item xs={4}><strong>Age:</strong> {p.age}</Grid>
// // //             {p.age < 18 && (
// // //               <Grid item xs={4}><strong>Guardian Name:</strong> {p.guardianName}</Grid>
// // //             )}
// // //             <Grid item xs={4}><strong>Gender:</strong> {p.gender}</Grid>
// // //             <Grid item xs={4}><strong>Seat Preference:</strong> {p.seatPreference}</Grid>
// // //             <Grid item xs={4}><strong>Passport Number:</strong> {p.passportNumber}</Grid>
// // //           </Grid>
// // //         </Box>
// // //       ))}
// // //     </Box>
// // //   );
// // // }

