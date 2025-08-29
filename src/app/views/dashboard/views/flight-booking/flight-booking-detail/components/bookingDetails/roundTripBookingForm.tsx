import React, { useState } from "react";
import {
  Box,
  Grid,
  TextField,
  MenuItem,
  Typography,
  Divider,
  Checkbox,
  FormControl,
  FormHelperText,
  InputLabel,
  ListItemText,
  Select,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import { Controller, useFormContext } from "react-hook-form";
import { languages, origins, destinations, passengerCount, travelClasses } from "../../../utils";

const RoundTripBookingForm: React.FC = () => {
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
        {/* Top row */}
        <Grid container spacing={3}>
          {/* Origin */}
          <Grid item xs={12} sm={6} md={4}>
            <Controller
              name="booking.trips.0.origin"
              control={control}
              defaultValue="" 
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
                  {origins.map((origin) => (
                      <MenuItem key={origin} value={origin}>{origin}
                      </MenuItem>
                    ))}
                </TextField>
              )}
            />
          </Grid>
          
           {/* Destination */}
                    <Grid item xs={12} sm={6} md={4}>
                      <Controller
                        name="booking.trips.0.destination"
                        defaultValue="" 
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
                          {destinations.map((dest) => (
                          <MenuItem key={dest} value={dest}>{dest}
                          </MenuItem>
                    ))}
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

        {/* Second row */}
        <Grid container spacing={3} mt={2}>
                    {/* Return Date */}
                    <Grid item xs={12} sm={6} md={4}>
                      <Controller
                        name="booking.trips.0.returnDate"
                        control={control}
                        render={({ field }) => (
                          <DatePicker
                            label={ <>
                              Return Date <span style={{ color: "red" }}>*</span>
                            </>
                      }  
                            value={field.value ? dayjs(field.value) : null}
                            minDate={dayjs()} 
                            onChange={(newValue) => field.onChange(newValue)}
                            slotProps={{
                              textField: {
                                sx: { width: 300 },
                                error: !!tripErrors?.returnDate,
                                helperText: tripErrors?.returnDate?.message as string,
                              },
                            }}
                          />
                        )}
                      />
                    </Grid>
        </Grid>

        {/* Divider line */}
        <Divider sx={{ my: 3 }} />

        {/* Bottom row */}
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
                           {passengerCount.map((num) => (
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
                                    <InputLabel id="languages-label">Languages Spoken <span style= {{color:"red"}}>*</span></InputLabel>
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
                            {travelClasses.map((travel) => (
                              <MenuItem key={travel} value={travel}>{travel}
                              </MenuItem>
                            ))}
                         </TextField>
                       )}
                     />
                   </Grid>
        </Grid>
      </LocalizationProvider>
    </Box>
  );
};

export default RoundTripBookingForm;
