import React, { useEffect, useRef } from "react";
import {
  Box,
  Grid,
  TextField,
  MenuItem,
  Typography,
  Divider,
  IconButton,
  Button,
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
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { Controller, useFormContext, useFieldArray } from "react-hook-form";
import dayjs from "dayjs";
import {
  languages,
  passengerCount,
  travelClasses,
  origins,
  destinations,
} from "../../../utils";

const MultiCityBookingForm: React.FC = () => {
  const {
    control,
    formState: { errors },
    watch
  } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "booking.trips",
  });

  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current && fields.length === 0) {
      append({
        origin: "",
        destination: "",
        departureDate: null,
        returnDate: null,
      });
      initialized.current = true;
    }
  }, [fields, append]);

  return (
    <Box>
      <Typography variant="h6" mb={2}>
        Booking Details
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Choose your trip type, destinations, dates, and travel preferences.
      </Typography>

      <LocalizationProvider dateAdapter={AdapterDayjs}>
        {fields.map((field, index) => {
          const tripErrors = errors?.booking?.trips?.[index] || {};

          return (
            <React.Fragment key={field.id}>
              {/* Row 1: Origin, Destination, Departure */}
              <Grid container spacing={3} mb={2}>
                <Grid item minwidth= {300} xs={12} sm={6} md={4}>
                  <Controller
                    name={`booking.trips.${index}.origin`}
                    control={control}
                    defaultValue="" 
                    render={({ field }) => (
                      <TextField
                        select
                        {...field}
                        sx= {{width: 300}}
                        label={
                          <>
                            Origin <span style={{ color: "red" }}>*</span>
                          </>
                        }
                        error={!!tripErrors?.origin}
                        helperText={tripErrors?.origin?.message as string}
                      >
                        {origins.map((origin) => (
                          <MenuItem key={origin} value={origin}>
                            {origin}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </Grid>

                <Grid item minwidth={300} xs={12} sm={6} md ={4}>
                  <Controller
                    name={`booking.trips.${index}.destination`}
                    control={control}
                    defaultValue="" 
                    render={({ field }) => (
                      <TextField
                        select
                        {...field}
                        sx= {{width: 300}}
                        label={
                          <>
                            Destination <span style={{ color: "red" }}>*</span>
                          </>
                        }
                        error={!!tripErrors?.destination}
                        helperText={tripErrors?.destination?.message as string}
                      >
                        {destinations.map((dest) => (
                          <MenuItem key={dest} value={dest}>
                            {dest}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </Grid>

                <Grid item xs={12} sm={4}>
                  <Controller
                    name={`booking.trips.${index}.departureDate`}
                    control={control}
                    defaultValue="" 
                    render={({ field }) => (
                      <DatePicker
                        label={
                          <>
                            Departure Date <span style={{ color: "red" }}>*</span>
                          </>
                        }
                        value={field.value ? dayjs(field.value) : null}
                        minDate={dayjs()}
                        onChange={(newValue) => field.onChange(newValue)}
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            sx: {width: 300},
                            error: !!tripErrors?.departureDate,
                            helperText:
                              tripErrors?.departureDate?.message as string,
                          },
                        }}
                      />
                    )}
                  />
                </Grid>
              </Grid>

              {/* Row 2: Return Date + Delete */}
              <Grid container spacing={3} mb={2}>
                <Grid item xs={12} sm={4}>
                  <Controller
                    name={`booking.trips.${index}.returnDate`}
                    control={control}
                    defaultValue="" 
                    render={({ field }) => (
                      <DatePicker
                        label={
                          <>
                            Return Date <span style={{ color: "red" }}>*</span>
                          </>
                        }
                        value={field.value ? dayjs(field.value) : null}
                        onChange={(newValue) => field.onChange(newValue)}
                        slotProps={{
                          textField: {
                            sx: {width: 300},
                            error: !!tripErrors?.returnDate,
                            helperText:
                              tripErrors?.returnDate?.message as string,
                          },
                        }}
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} sm={4}></Grid>

                <Grid item xs={12} sm={4}>
                  {index > 0 && (
                    <IconButton
                      color="error"
                      onClick={() => remove(index)}
                      sx={{ mt: 1 }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  )}
                </Grid>
              </Grid>
            </React.Fragment>
          );
        })}

        {/* Add City */}
        <Button
          startIcon={<AddIcon />}
          onClick={() =>
            append({
              origin: "",
              destination: "",
              departureDate: null,
              returnDate: null,
            })
          }
          sx={{ color: "#1976d2" }}
        >
          Add City
        </Button>

        {/* Divider */}
        <Divider sx={{ my: 3 }} />

        {/* Bottom Row */}
        <Grid container spacing={3}>
          {/* Passengers */}
          <Grid item minWidth={300} xs={12} sm={4}>
            <Controller
              name="booking.passengersCount"
              control={control}
              render={({ field }) => (
                <TextField
                  select
                  fullWidth
                  {...field}
                  label={
                    <>
                      No. of Passengers <span style={{ color: "red" }}>*</span>
                    </>
                  }
                  error={!!errors?.booking?.passengersCount}
                  helperText={errors?.booking?.passengersCount?.message as string}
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
                  <InputLabel id="languages-label">
                    Languages Spoken <span style={{ color: "red" }}>*</span>
                  </InputLabel>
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
          <Grid item minWidth={300} xs={12} sm={4}>
            <Controller
              name="booking.travelClass"
              control={control}
              render={({ field }) => (
                <TextField
                  select
                  fullWidth
                  {...field}
                  label={
                    <>
                      Travel Class <span style={{ color: "red" }}>*</span>
                    </>
                  }
                  error={!!errors?.booking?.travelClass}
                  helperText={errors?.booking?.travelClass?.message as string}
                >
                  {travelClasses.map((travel) => (
                    <MenuItem key={travel} value={travel}>
                      {travel}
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

export default MultiCityBookingForm;
