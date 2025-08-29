import {
  Box,
  Typography,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  TextField,
  Select,
  MenuItem,
  Grid,
  InputLabel,
} from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { gender, nationality } from "../../../utils";

export default function CustomerDetailsForm() {
  const { register, control, formState: { errors }, watch } = useFormContext();

  watch(["name", "email", "phone", "age", "gender", "nationality", "travelType"]);

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Customer Details
      </Typography>
      <Typography variant="body2" mb={2}>
        Tell us a bit about yourself so we can keep you updated on your trip
      </Typography>

      {/* Travel Type */}
      <FormControl component="fieldset" sx={{ mb: 2 }} error={!!errors.travelType}>
        <FormLabel style={{color:"black"}}>Travel Type<span style= {{color: "red"}}>*</span></FormLabel>
        <Controller
          name="travelType" 
          control={control}
          render={({ field }) => (
            <RadioGroup row {...field}>
              <FormControlLabel value="One Way" control={<Radio />} label="One Way" />
              <FormControlLabel value="Round Trip" control={<Radio />} label="Round Trip" />
              <FormControlLabel value="Multi-City" control={<Radio />} label="Multi-City" />
            </RadioGroup>
          )}
        />
        {errors.travelType && (
          <Typography color="error" variant="caption">
            {errors.travelType.message as string}
          </Typography>
        )}
      </FormControl>

      <Grid container spacing={2}>
        <Grid container item>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            label= { <>
                    Name <span style={{ color: "red" }}>*</span>
                  </>
            }  
            {...register("name")}
            error={!!errors.name}
            sx={{ width: 300 }}
            helperText={errors.name?.message as string}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            label={ <>
                    Email <span style={{ color: "red" }}>*</span>
                  </>
            }  
            {...register("email")}
            error={!!errors.email}
            sx={{ width: 300 }}
            helperText={errors.email?.message as string}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            label={ <>
                    Phone Number <span style={{ color: "red" }}>*</span>
                  </>
            }  
            {...register("phone")}
            error={!!errors.phone}
            sx={{ width: 300 }}
            helperText={errors.phone?.message as string}
          />
        </Grid>
        </Grid>
        <Grid container item>
        <Grid item  xs={12} sm={6} md={4}>
          <TextField
            label={ <>
                    Age <span style={{ color: "red" }}>*</span>
                  </>
            }  
            type="number"
            {...register("age")}
            error={!!errors.age}
            sx={{ width: 300 }}
            helperText={errors.age?.message as string}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <FormControl sx={{ width: 300 }} error={!!errors.gender}>
            <InputLabel>
              Gender <span style={{ color: "red" }}>*</span>
            </InputLabel>
            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <Select {...field} label= "Gender">
               {gender.map((gen) => (
                      <MenuItem key={gen} value={gen}>{gen}
                      </MenuItem>
                    ))}
                </Select>
              )}
            />
          {errors.gender && (
            <Typography color="error" variant="caption">
              {errors.gender.message as string}
            </Typography>
          )}
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <FormControl sx={{ width: 300 }}error={!!errors.nationality}>
            <InputLabel>
              Nationality <span style={{ color: "red" }}>*</span>
            </InputLabel>
            <Controller
              name="nationality"
              control={control}
              render={({ field }) => (
                <Select {...field} label ="Nationality">
                 {nationality.map((nation) => (
                      <MenuItem key={nation} value={nation}>{nation}
                      </MenuItem>
                    ))}
                </Select>
              )}
            />
          {errors.nationality && (
            <Typography color="error" variant="caption">
              {errors.nationality.message as string}
            </Typography>
          )}
          </FormControl>
        </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}

