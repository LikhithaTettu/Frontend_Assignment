import React from "react";
import {
  Box,
  Grid,
  TextField,
  MenuItem,
  Typography,
  Divider,
  FormControl,
  Checkbox,
  FormHelperText,
  InputLabel,
  ListItemText,
  Select,
  Card,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Controller, useFormContext } from "react-hook-form";
import dayjs from "dayjs";
import { height } from "@mui/system";
import { languages } from "../../../utils";

const BookingDetailsPage: React.FC = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const tripErrors = errors?.booking?.trips?.[0] || {};

  return (
     <Box>
      <Typography variant="h6" mb={2}>
        Booking Details
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Choose your trip type, destinations, dates, and travel preferences.
      </Typography>

      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Grid container spacing={3}>
          {/* Origin */}
          <Grid item xs={12} sm={6} md={4}>
            <Controller
              name="booking.trips.0.origin"
              control={control}
              render={({ field }) => (
                <TextField
                  select
                  label={ <>
                    Origin <span style={{ color: "red" }}>*</span>
                  </>
            }  
                  {...field}
                  sx={{ width: 300 }}
                  error={!!tripErrors?.origin}
                  helperText={tripErrors?.origin?.message as string}
                >
                  <MenuItem value="New York">New York</MenuItem>
                  <MenuItem value="London">London</MenuItem>
                  <MenuItem value="India">India</MenuItem>
                  <MenuItem value="Germany">Germany</MenuItem>
                  <MenuItem value="Tokyo">Tokyo</MenuItem>
                </TextField>
              )}
            />
          </Grid>

          {/* Destination */}
          <Grid item xs={12} sm={6} md={4}>
            <Controller
              name="booking.trips.0.destination"
              control={control}
              render={({ field }) => (
                <TextField
                  select
                  label={ <>
                    Destination <span style={{ color: "red" }}>*</span>
                  </>
            }  
                  {...field}
                  sx={{ width: 300 }}
                  error={!!tripErrors?.destination}
                  helperText={tripErrors?.destination?.message as string}
                >
                  <MenuItem value="Paris">Paris</MenuItem>
                  <MenuItem value="Sydney">Sydney</MenuItem>
                  <MenuItem value="Dubai">Dubai</MenuItem>
                </TextField>
              )}
            />
          </Grid>

          {/* Departure Date */}
          <Grid item xs={12} sm={6} md={4}>
            <Controller
              name="booking.trips.0.departureDate"
              control={control}
              render={({ field }) => (
                <DatePicker
                  label={ <>
                    Departure Date <span style={{ color: "red" }}>*</span>
                  </>
            }  
                  value={field.value ? dayjs(field.value) : null}
                  minDate={dayjs()} 
                  onChange={(newValue) => field.onChange(newValue)}
                  slotProps={{
                    textField: {
                      sx: { width: 300 },
                      error: !!tripErrors?.departureDate,
                      helperText: tripErrors?.departureDate?.message as string,
                    },
                  }}
                />
              )}
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Grid container spacing={3}>
          {/* Passengers */}
          <Grid item xs={12} sm={6} md={4}>
            <Controller
              name="booking.passengersCount"
              control={control}
              render={({ field }) => (
                <TextField
                  select
                  label={ <>
                    No. of Passengers <span style={{ color: "red" }}>*</span>
                  </>
            }  
                  {...field}
                  sx={{ width: 300 }}
                  error={!!errors?.booking?.passengersCount}
                  helperText={
                    errors?.booking?.passengersCount?.message as string
                  }
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <MenuItem key={num} value={num}>
                      {num}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Grid>

          {/* Languages (MULTIPLE) */}
          <Grid item xs={12} sm={6} md={4}>
            <Controller
              name="booking.languages"
              control={control}
              render={({ field }) => (
                <FormControl
                  sx={{ width: 300 }}
                  variant="outlined"
                  error={!!errors?.booking?.languages}
                >
                  <InputLabel id="languages-label">Languages Spoken <span style = {{color:"red"}}>*</span></InputLabel>
                  <Select
                    labelId="languages-label"
                    id="languages-select"
                    multiple
                    value={field.value || []}
                    onChange={(e) =>
                      field.onChange(
                        typeof e.target.value === "string"
                          ? e.target.value.split(",")
                          : e.target.value
                      )
                    }
                    renderValue={(selected) => (selected as string[]).join(", ")}
                    label="Languages Spoken *"   
                  >
                    {languages.map((lang) => (
                      <MenuItem key={lang} value={lang}>
                        <Checkbox checked={field.value?.includes(lang)} />
                        <ListItemText primary={lang} />
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>
                    {errors?.booking?.languages?.message as string}
                  </FormHelperText>
                </FormControl>
              )}
            />
          </Grid>


          {/* Travel Class */}
          <Grid item xs={12} sm={6} md={4}>
            <Controller
              name="booking.travelClass"
              control={control}
              render={({ field }) => (
                <TextField
                  select
                  label={ <>
                    Travel Class <span style={{ color: "red" }}>*</span>
                  </>
            }  
                  {...field}
                  sx={{ width: 300 }}
                  error={!!errors?.booking?.travelClass}
                  helperText={errors?.booking?.travelClass?.message as string}
                >
                  <MenuItem value="Economy">Economy</MenuItem>
                  <MenuItem value="Business">Business</MenuItem>
                  <MenuItem value="First">First</MenuItem>
                </TextField>
              )}
            />
          </Grid>
        </Grid>
      </LocalizationProvider>
    </Box>
  );
};

export default BookingDetailsPage;














// import React from "react";
// import {
//   Box,
//   Grid,
//   TextField,
//   MenuItem,
//   Typography,
// } from "@mui/material";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// import { Controller, useFormContext } from "react-hook-form";
// import dayjs from "dayjs";

// const BookingDetailsPage: React.FC = () => {
//   const {
//     control,
//     formState: { errors },
//   } = useFormContext();

//   return (
//     <Box>
//       <Typography variant="h6" mb={2}>
//         Booking Details
//       </Typography>
//       <Typography variant="body2" color="text.secondary" mb={3}>
//         Choose your trip type, destinations, dates, and travel preferences.
//       </Typography>

//       <LocalizationProvider dateAdapter={AdapterDayjs}>
//         <Grid container spacing={3}>
//           {/* Origin */}
//           <Grid item minWidth={200} xs={12} sm={4}>
//             <Controller
//               name="booking.origin"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   select
//                   fullWidth
//                   label="Origin *"
//                   {...field}
//                   error={!!errors?.booking?.origin}
//                   helperText={errors?.booking?.origin?.message as string}
//                 >
//                   <MenuItem value="New York">New York</MenuItem>
//                   <MenuItem value="London">London</MenuItem>
//                   <MenuItem value="New York">India</MenuItem>
//                   <MenuItem value="London">German</MenuItem>
//                   <MenuItem value="Tokyo">Tokyo</MenuItem>
//                 </TextField>
//               )}
//             />
//           </Grid>

//           {/* Destination */}
//           <Grid item minWidth={200} xs={12} sm={4}>
//             <Controller
//               name="booking.destination"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   select
//                   fullWidth
//                   label="Destination *"
//                   {...field}
//                   error={!!errors?.booking?.destination}
//                   helperText={errors?.booking?.destination?.message as string}
//                 >
//                   <MenuItem value="Paris">Paris</MenuItem>
//                   <MenuItem value="Sydney">Sydney</MenuItem>
//                   <MenuItem value="Dubai">Dubai</MenuItem>
//                 </TextField>
//               )}
//             />
//           </Grid>

//           {/* Departure Date */}
//           <Grid item xs={12} sm={4}>
//             <Controller
//               name="booking.departureDate"
//               control={control}
//               render={({ field }) => (
//                 <DatePicker
//                   label="Departure Date *"
//                   value={field.value ? dayjs(field.value) : null}
//                   onChange={(newValue) => field.onChange(newValue)}
//                   slotProps={{
//                     textField: {
//                       fullWidth: true,
//                       error: !!errors?.booking?.departureDate,
//                       helperText:
//                         errors?.booking?.departureDate?.message as string,
//                     },
//                   }}
//                 />
//               )}
//             />
//           </Grid>

//           {/* Passengers */}
//           <Grid item minWidth={200} xs={12} sm={4}>
//             <Controller
//               name="booking.passengersCount"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   select
//                   fullWidth
//                   label="No. of Passengers *"
//                   {...field}
//                   error={!!errors?.booking?.passengersCount}
//                   helperText={
//                     errors?.booking?.passengersCount?.message as string
//                   }
//                 >
//                   {[1, 2, 3, 4, 5].map((num) => (
//                     <MenuItem key={num} value={num}>
//                       {num}
//                     </MenuItem>
//                   ))}
//                 </TextField>
//               )}
//             />
//           </Grid>

//           {/* Languages (MULTIPLE) */}
//           <Grid item minWidth={200} xs={12} sm={4}>
//             <Controller
//               name="booking.languages"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   select
//                   fullWidth
//                   label="Languages Spoken *"
//                   multiple
//                   value={field.value || []}
//                   onChange={(e) =>
//                     field.onChange(
//                       typeof e.target.value === "string"
//                         ? e.target.value.split(",")
//                         : e.target.value
//                     )
//                   }
//                   error={!!errors?.booking?.languages}
//                   helperText={errors?.booking?.languages?.message as string}
//                 >
//                   <MenuItem value="English">English</MenuItem>
//                   <MenuItem value="French">French</MenuItem>
//                   <MenuItem value="Spanish">Spanish</MenuItem>
//                   <MenuItem value="German">German</MenuItem>
//                   <MenuItem value="Hindi">Hindi</MenuItem>
//                 </TextField>
//               )}
//             />
//           </Grid>

//           {/* Travel Class */}
//           <Grid item minWidth={200} xs={12} sm={4}>
//             <Controller
//               name="booking.travelClass"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   select
//                   fullWidth
//                   label="Travel Class *"
//                   {...field}
//                   error={!!errors?.booking?.travelClass}
//                   helperText={errors?.booking?.travelClass?.message as string}
//                 >
//                   <MenuItem value="Economy">Economy</MenuItem>
//                   <MenuItem value="Business">Business</MenuItem>
//                   <MenuItem value="First">First</MenuItem>
//                 </TextField>
//               )}
//             />
//           </Grid>
//         </Grid>
//       </LocalizationProvider>
//     </Box>
//   );
// };

// export default BookingDetailsPage;

// import React from "react";
// import {
//   Box,
//   Grid,
//   TextField,
//   MenuItem,
//   Typography,
//   Divider,
// } from "@mui/material";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// import { Controller, useFormContext } from "react-hook-form";
// import dayjs from "dayjs";

// const BookingDetailsPage: React.FC = () => {
//   const {
//     control,
//     formState: { errors },
//   } = useFormContext();

//   return (
//     <Box>
//       <Typography variant="h6" mb={2}>
//         Booking Details
//       </Typography>
//       <Typography variant="body2" color="text.secondary" mb={3}>
//         Choose your trip type, destinations, dates, and travel preferences.
//       </Typography>

//       <LocalizationProvider dateAdapter={AdapterDayjs}>
//         <Grid container spacing={3}>
//           {/* Origin */}
//           <Grid item xs={12} sm={6} md={4}>
//             <Controller
//               name="booking.origin"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   select
//                   label="Origin *"
//                   {...field}
//                   sx={{ width: 300 }}
//                   error={!!errors?.booking?.origin}
//                   helperText={errors?.booking?.origin?.message as string}
//                 >
//                   <MenuItem value="New York">New York</MenuItem>
//                   <MenuItem value="London">London</MenuItem>
//                   <MenuItem value="India">India</MenuItem>
//                   <MenuItem value="Germany">Germany</MenuItem>
//                   <MenuItem value="Tokyo">Tokyo</MenuItem>
//                 </TextField>
//               )}
//             />
//           </Grid>

//           {/* Destination */}
//           <Grid item xs={12} sm={6} md={4}>
//             <Controller
//               name="booking.destination"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   select
//                   label="Destination *"
//                   {...field}
//                   sx={{ width: 300 }}
//                   error={!!errors?.booking?.destination}
//                   helperText={errors?.booking?.destination?.message as string}
//                 >
//                   <MenuItem value="Paris">Paris</MenuItem>
//                   <MenuItem value="Sydney">Sydney</MenuItem>
//                   <MenuItem value="Dubai">Dubai</MenuItem>
//                 </TextField>
//               )}
//             />
//           </Grid>

//           {/* Departure Date */}
//           <Grid item xs={12} sm={6} md={4}>
//             <Controller
//               name="booking.departureDate"
//               control={control}
//               render={({ field }) => (
//                 <DatePicker
//                   label="Departure Date *"
//                   value={field.value ? dayjs(field.value) : null}
//                   onChange={(newValue) => field.onChange(newValue)}
//                   slotProps={{
//                     textField: {
//                       sx: { width: 300 },
//                       error: !!errors?.booking?.departureDate,
//                       helperText:
//                         errors?.booking?.departureDate?.message as string,
//                     },
//                   }}
//                 />
//               )}
//             />
//           </Grid>
//           </Grid>

//           <Divider sx={{ my: 3 }} />

//           <Grid container spacing={3}>
//           {/* Passengers */}
//           <Grid item xs={12} sm={6} md={4}>
//             <Controller
//               name="booking.passengersCount"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   select
//                   label="No. of Passengers *"
//                   {...field}
//                   sx={{ width: 300 }}
//                   error={!!errors?.booking?.passengersCount}
//                   helperText={
//                     errors?.booking?.passengersCount?.message as string
//                   }
//                 >
//                   {[1, 2, 3, 4, 5].map((num) => (
//                     <MenuItem key={num} value={num}>
//                       {num}
//                     </MenuItem>
//                   ))}
//                 </TextField>
//               )}
//             />
//           </Grid>

//           {/* Languages (MULTIPLE) */}
//           <Grid item xs={12} sm={6} md={4}>
//             <Controller
//               name="booking.languages"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   select
//                   label="Languages Spoken *"
//                   multiple
//                   value={field.value || []}
//                   onChange={(e) =>
//                     field.onChange(
//                       typeof e.target.value === "string"
//                         ? e.target.value.split(",")
//                         : e.target.value
//                     )
//                   }
//                   sx={{ width: 300 }}
//                   error={!!errors?.booking?.languages}
//                   helperText={errors?.booking?.languages?.message as string}
//                 >
//                   <MenuItem value="English">English</MenuItem>
//                   <MenuItem value="French">French</MenuItem>
//                   <MenuItem value="Spanish">Spanish</MenuItem>
//                   <MenuItem value="German">German</MenuItem>
//                   <MenuItem value="Hindi">Hindi</MenuItem>
//                 </TextField>
//               )}
//             />
//           </Grid>

//           {/* Travel Class */}
//           <Grid item xs={12} sm={6} md={4}>
//             <Controller
//               name="booking.travelClass"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   select
//                   label="Travel Class *"
//                   {...field}
//                   sx={{ width: 300 }}
//                   error={!!errors?.booking?.travelClass}
//                   helperText={errors?.booking?.travelClass?.message as string}
//                 >
//                   <MenuItem value="Economy">Economy</MenuItem>
//                   <MenuItem value="Business">Business</MenuItem>
//                   <MenuItem value="First">First</MenuItem>
//                 </TextField>
//               )}
//             />
//           </Grid>
//         </Grid>
//       </LocalizationProvider>
//     </Box>
//   );
// };

// export default BookingDetailsPage;

