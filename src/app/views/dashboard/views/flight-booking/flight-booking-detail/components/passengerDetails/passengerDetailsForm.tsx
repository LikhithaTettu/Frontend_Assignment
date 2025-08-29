import React from "react";
import {
  Box,
  Grid,
  TextField,
  MenuItem,
  Typography,
  Divider,
  IconButton,
  Button,
} from "@mui/material";
import { useForm, Controller, useFieldArray, useFormContext } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";


const PassengerDetailsForm: React.FC = () => {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "passengers",
  });

  const passengers = watch("passengers");

  return (
    <Box>
      <Typography variant="h6" mb={2}>
        Passenger Details
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Enter details for each traveler to make sure everything’s ready for
        check-in.
      </Typography>

      <form>
        {fields.map((field, index) => {
          const passengerError =
            (errors.passengers && errors.passengers[index]) || {};
          const age = passengers?.[index]?.age;

          return (
            <Box key={field.id} mb={3}>
              <Typography variant="subtitle1" fontWeight="500" gutterBottom>
                Passenger {index + 1}
              </Typography>

              <Grid container item spacing={3} mb={2}>
                <Grid item minWidth={300} xs={12} sm={4}>
                  <Controller
                    name={`passengers.${index}.name`}
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label={ <>
                            Name <span style={{ color: "red" }}>*</span>
                          </>
                    }  
                        error={!!passengerError?.name}
                        helperText={passengerError?.name?.message as string}
                      />
                    )}
                  />
                </Grid>

                <Grid item minWidth={300} xs={12} sm={4}>
                  <Controller
                    name={`passengers.${index}.passengerType`}
                    control={control}
                    render={({ field }) => (
                      <TextField
                        select
                        fullWidth
                        label={ <>
                              Passenger Type <span style={{ color: "red" }}>*</span>
                            </>
                      }  
                        error={!!passengerError?.passengerType}
                        helperText={
                          passengerError?.passengerType?.message as string
                        }
                        {...field}
                      >
                        <MenuItem value="Adult">Adult</MenuItem>
                        <MenuItem value="Child">Child</MenuItem>
                      </TextField>
                    )}
                  />
                </Grid>

                <Grid item minWidth={300} xs={12} sm={4}>
                  <Controller
                    name={`passengers.${index}.age`}
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        type="number"
                        fullWidth
                        label={ <>
                            Age <span style={{ color: "red" }}>*</span>
                          </>
                    }  
                        error={!!passengerError?.age}
                        helperText={passengerError?.age?.message as string}
                      />
                    )}
                  />
                </Grid>
                </Grid>
                
              <Grid container spacing={3} mb={2}>

                {age && age < 18 && (
                  <Grid item minWidth={300} xs={12} sm={4}>
                    <Controller
                      name={`passengers.${index}.guardianName`}
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label={ <>
                              Guardian Name <span style={{ color: "red" }}>*</span>
                            </>
                      }  
                          error={!!passengerError?.guardianName}
                          helperText={
                            passengerError?.guardianName?.message as string
                          }
                        />
                      )}
                    />
                  </Grid>
                )}

                <Grid item minWidth={300} xs={12} sm={4}>
                  <Controller
                    name={`passengers.${index}.gender`}
                    control={control}
                    render={({ field }) => (
                      <TextField
                        select
                        fullWidth
                        label={ <>
                          Gender <span style={{ color: "red" }}>*</span>
                        </>
                  }  
                        error={!!passengerError?.gender}
                        helperText={
                          passengerError?.gender?.message as string
                        }
                        {...field}
                      >
                        <MenuItem value="male">Male</MenuItem>
                        <MenuItem value="female">Female</MenuItem>
                        <MenuItem value="other">Other</MenuItem>
                      </TextField>
                    )}
                  />
                </Grid>

                <Grid item minWidth={300} xs={12} sm={4}>
                  <Controller
                    name={`passengers.${index}.seatPreference`}
                    control={control}
                    render={({ field }) => (
                      <TextField
                        select
                        fullWidth
                        label={ <>
                              Seat Preference <span style={{ color: "red" }}>*</span>
                            </>
                      }  
                        error={!!passengerError?.seatPreference}
                        helperText={
                          passengerError?.seatPreference?.message as string
                        }
                        {...field}
                      >
                        <MenuItem value="Window Seat">Window Seat</MenuItem>
                        <MenuItem value="Middle Row">Middle Row</MenuItem>
                        <MenuItem value="Starting Row">Starting Row</MenuItem>
                      </TextField>
                    )}
                  />
                </Grid>
                </Grid>

                
              <Grid container  spacing={3} mb={2}>

                {/* Row 3: Passport Number */}
                <Grid item minWidth={300} xs={12} sm={4}>
                  <Controller
                    name={`passengers.${index}.passportNumber`}
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label={ <>
                              Passport Number <span style={{ color: "red" }}>*</span>
                            </>
                      }  
                        error={!!passengerError?.passportNumber}
                        helperText={
                          passengerError?.passportNumber?.message as string
                        }
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} sm={1}>
                  {index > 0 && (
                    <IconButton color="error" onClick={() => remove(index)}>
                      <DeleteIcon />
                    </IconButton>
                  )}
                </Grid>
              </Grid>

            </Box>
          );
        })}

        <Button
          startIcon={<AddIcon />}
          onClick={() =>
            append({
              name: "",
              guardianName: "",
              passportNumber: "",
              passengerType: "",
              gender: "",
              seatPreference: "",
              age: "",
            })
          }
          sx={{ mb: 2, color: "#1976d2" }}
        >
          Add Passenger
        </Button>
      </form>
    </Box>
  );
};

export default PassengerDetailsForm;






























// import React from "react";
// import {
//   Box,
//   Grid,
//   TextField,
//   MenuItem,
//   Typography,
//   Divider,
//   IconButton,
//   Button,
// } from "@mui/material";
// import { useForm, Controller, useFieldArray } from "react-hook-form";
// import AddIcon from "@mui/icons-material/Add";
// import DeleteIcon from "@mui/icons-material/Delete";

// type Passenger = {
//   name: string;
//   guardianName?: string;
//   passportNumber?: string;
//   passengerType: string;
//   gender: string;
//   seatPreference: string;
//   age: number | "";
// };

// type FormValues = {
//   passengers: Passenger[];
// };

// const PassengerDetailsForm: React.FC = () => {
//   const { control, handleSubmit } = useForm<FormValues>({
//     defaultValues: {
//       passengers: [
//         {
//           name: "",
//           guardianName: "",
//           passportNumber: "",
//           passengerType: "",
//           gender: "",
//           seatPreference: "",
//           age: "",
//         },
//       ],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "passengers",
//   });

//   const onSubmit = (data: FormValues) => {
//     console.log("Passenger Details:", data);
//   };

//   return (
//     <Box>
//       <Typography variant="h6" mb={2}>
//         Passenger Details
//       </Typography>
//       <Typography variant="body2" color="text.secondary" mb={3}>
//         Enter details for each traveler to make sure everything’s ready for
//         check-in.
//       </Typography>

//       <form onSubmit={handleSubmit(onSubmit)}>
//         {fields.map((field, index) => (
//           <Box key={field.id} mb={3}>
//             <Typography variant="subtitle1" fontWeight="500" gutterBottom>
//               Passenger {index + 1}
//             </Typography>

//             <Grid container spacing={3}>
//               {/* Name */}
//               <Grid item xs={12} sm={4}>
//                 <Controller
//                   name={`passengers.${index}.name`}
//                   control={control}
//                   render={({ field }) => (
//                     <TextField {...field} fullWidth label="Name" />
//                   )}
//                 />
//               </Grid>

//               {/* Passenger Type */}
//               <Grid item minWidth={200} xs={12} sm={4}>
//                 <Controller
//                   name={`passengers.${index}.passengerType`}
//                   control={control}
//                   render={({ field }) => (
//                     <TextField
//                       select
//                       fullWidth
//                       label="Passenger Type"
//                       {...field}
//                     >
//                       <MenuItem value="Adult">Adult</MenuItem>
//                       <MenuItem value="Child">Child</MenuItem>
//                       <MenuItem value="Infant">Infant</MenuItem>
//                     </TextField>
//                   )}
//                 />
//               </Grid>

//               {/* Age */}
//               <Grid item xs={12} sm={4}>
//                 <Controller
//                   name={`passengers.${index}.age`}
//                   control={control}
//                   render={({ field }) => (
//                     <TextField
//                       {...field}
//                       type="number"
//                       fullWidth
//                       label="Age"
//                     />
//                   )}
//                 />
//               </Grid>

//               {/* Guardian Name */}
//               <Grid item xs={12} sm={4}>
//                 <Controller
//                   name={`passengers.${index}.guardianName`}
//                   control={control}
//                   render={({ field }) => (
//                     <TextField {...field} fullWidth label="Guardian Name" />
//                   )}
//                 />
//               </Grid>

//               {/* Gender */}
//               <Grid item minWidth={200} xs={12} sm={4}>
//                 <Controller
//                   name={`passengers.${index}.gender`}
//                   control={control}
//                   render={({ field }) => (
//                     <TextField select fullWidth label="Gender" {...field}>
//                       <MenuItem value="Male">Male</MenuItem>
//                       <MenuItem value="Female">Female</MenuItem>
//                       <MenuItem value="Other">Other</MenuItem>
//                     </TextField>
//                   )}
//                 />
//               </Grid>

//               {/* Seat Preference */}
//               <Grid item minWidth={200} xs={12} sm={4}>
//                 <Controller
//                   name={`passengers.${index}.seatPreference`}
//                   control={control}
//                   render={({ field }) => (
//                     <TextField select fullWidth label="Seat Preference" {...field}>
//                       <MenuItem value="Window">Window</MenuItem>
//                       <MenuItem value="Aisle">Aisle</MenuItem>
//                       <MenuItem value="Middle">Middle</MenuItem>
//                     </TextField>
//                   )}
//                 />
//               </Grid>

//               {/* Passport Number */}
//               <Grid item xs={12} sm={4}>
//                 <Controller
//                   name={`passengers.${index}.passportNumber`}
//                   control={control}
//                   render={({ field }) => (
//                     <TextField {...field} fullWidth label="Passport Number" />
//                   )}
//                 />
//               </Grid>

//               {/* Remove Button */}
//               <Grid item xs={12} sm={1}>
//                 {index > 0 && (
//                   <IconButton color="error" onClick={() => remove(index)}>
//                     <DeleteIcon />
//                   </IconButton>
//                 )}
//               </Grid>
//             </Grid>
//           </Box>
//         ))}

//         {/* Add Passenger */}
//         <Button
//           startIcon={<AddIcon />}
//           onClick={() =>
//             append({
//               name: "",
//               guardianName: "",
//               passportNumber: "",
//               passengerType: "",
//               gender: "",
//               seatPreference: "",
//               age: "",
//             })
//           }
//           sx={{ mb: 2, color: "#1976d2" }}
//         >
//           Add Passenger
//         </Button>
//       </form>
//     </Box>
//   );
// };

// export default PassengerDetailsForm;

// import React from "react";
// import { useFormContext, useFieldArray } from "react-hook-form";
// import {
//   Box,
//   TextField,
//   MenuItem,
//   Typography,
//   IconButton,
// } from "@mui/material";
// import DeleteIcon from "@mui/icons-material/Delete";

// export default function PassengerDetailsForm() {
//   const {
//     control,
//     register,
//     watch,
//     formState: { errors },
//   } = useFormContext();

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "passengers",
//   });

//   return (
//     <Box>
//       <Typography variant="h6" gutterBottom>
//         Passenger Details
//       </Typography>

//       {fields.map((field, index) => {
//         const passenger = watch(`passengers.${index}`);
//         const passengerErrors = errors?.passengers?.[index] || {};

//         return (
//           <Box
//             key={field.id}
//             sx={{ border: "1px solid #ddd", p: 2, mb: 2, borderRadius: 2 }}
//           >
//             <Box display="flex" justifyContent="space-between" alignItems="center">
//               <Typography variant="subtitle1">
//                 Passenger {index + 1}
//               </Typography>
//               {fields.length > 1 && (
//                 <IconButton onClick={() => remove(index)} color="error">
//                   <DeleteIcon />
//                 </IconButton>
//               )}
//             </Box>

//             <TextField
//               label="Name"
//               fullWidth
//               margin="normal"
//               {...register(`passengers.${index}.name`)}
//               error={!!passengerErrors?.name}
//               helperText={passengerErrors?.name?.message as string}
//             />

//             <TextField
//               label="Passenger Type"
//               select
//               fullWidth
//               margin="normal"
//               {...register(`passengers.${index}.passengerType`)}
//               error={!!passengerErrors?.passengerType}
//               helperText={passengerErrors?.passengerType?.message as string}
//             >
//               <MenuItem value="Adult">Adult</MenuItem>
//               <MenuItem value="Child">Child</MenuItem>
//             </TextField>

//             <TextField
//               label="Age"
//               type="number"
//               fullWidth
//               margin="normal"
//               {...register(`passengers.${index}.age`)}
//               error={!!passengerErrors?.age}
//               helperText={passengerErrors?.age?.message as string}
//             />

//             {/* Guardian only if age < 18 */}
//             {passenger?.age && Number(passenger.age) < 18 && (
//               <TextField
//                 label="Guardian Name"
//                 fullWidth
//                 margin="normal"
//                 {...register(`passengers.${index}.guardianName`)}
//                 error={!!passengerErrors?.guardianName}
//                 helperText={passengerErrors?.guardianName?.message as string}
//               />
//             )}

//             <TextField
//               label="Gender"
//               select
//               fullWidth
//               margin="normal"
//               {...register(`passengers.${index}.gender`)}
//               error={!!passengerErrors?.gender}
//               helperText={passengerErrors?.gender?.message as string}
//             >
//               <MenuItem value="Male">Male</MenuItem>
//               <MenuItem value="Female">Female</MenuItem>
//               <MenuItem value="Other">Other</MenuItem>
//             </TextField>

//             <TextField
//               label="Seat Preference"
//               select
//               fullWidth
//               margin="normal"
//               {...register(`passengers.${index}.seatPreference`)}
//               error={!!passengerErrors?.seatPreference}
//               helperText={passengerErrors?.seatPreference?.message as string}
//             >
//               <MenuItem value="Window Seat">Window Seat</MenuItem>
//               <MenuItem value="Middle Row">Middle Row</MenuItem>
//               <MenuItem value="Starting Row">Starting Row</MenuItem>
//             </TextField>

//             <TextField
//               label="Passport Number"
//               fullWidth
//               margin="normal"
//               {...register(`passengers.${index}.passportNumber`)}
//               error={!!passengerErrors?.passportNumber}
//               helperText={passengerErrors?.passportNumber?.message as string}
//             />
//           </Box>
//         );
//       })}

//       <Box mt={2}>
//         <IconButton
//           color="primary"
//           onClick={() =>
//             append({
//               name: "",
//               passengerType: "",
//               age: "",
//               guardianName: "",
//               gender: "",
//               seatPreference: "",
//               passportNumber: "",
//             })
//           }
//         >
//           ➕ Add Passenger
//         </IconButton>
//       </Box>
//     </Box>
//   );
// }

