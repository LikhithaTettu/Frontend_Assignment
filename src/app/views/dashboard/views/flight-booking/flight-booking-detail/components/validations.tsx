import * as yup from "yup";
export const fullFormSchema = yup.object().shape({
  // --- Customer ---
  travelType: yup
    .string()
    .oneOf(["One Way", "Round Trip", "Multi-City"])
    .required("Travel type is required"),

  name: yup.string().max(100).required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
    .required("Phone number is required"),
  age: yup
    .number()
    .typeError("Age must be a number")
    .positive()
    .required("Age is required"),

  gender: yup
    .string()
    .oneOf(["male", "female", "other"]) 
    .required("Gender is required"),

  nationality: yup.string().required("Nationality is required"),

  // --- Booking ---
  booking: yup.object().shape({
    trips: yup
      .array()
      .of(
        yup.object().shape({
          origin: yup.string().required("Origin is required"),
          destination: yup.string().required("Destination is required"),
          departureDate: yup.date().typeError("Invalid date").required("Departure date is required"), 
          returnDate: yup.date().when("travelType", {
          is: "One Way",
          then: (schema) => schema.notRequired(),
          otherwise: (schema) => schema.required("Return date is required"),
        }),

        })
      )
      .min(1, "At least one flight is required"),

    passengersCount: yup
      .number()
      .typeError("Passenger count must be a number")
      .min(1, "At least 1 passenger")
      .required("Passenger count is required"),

    languages: yup
      .array()
      .of(yup.string())
      .test(
        "min-languages",
        "At least 2 languages required for Non-Indian nationality",
        function (value) {
          const nationality = this.options.context?.nationality;
          if (!value || value.length === 0) return false;
          if (nationality && nationality.toLowerCase() !== "indian") {
            return value.length >= 2;
          }
          return value.length >= 1;
        }
      )
      .required("Please select at least one language"),

    travelClass: yup
      .string()
      .oneOf(["Economy", "Business", "First"])
      .required("Travel class is required"),
  }),

  // --- Passengers ---
  passengers: yup
      .array()
      .of(
        yup.object().shape({
          name: yup.string().max(100).required("Passenger name is required"),
          passengerType: yup
            .string()
            .oneOf(["Child", "Adult"])
            .required("Passenger type is required"),
          age: yup
            .number()
            .typeError("Age must be a number")
            .positive()
            .required("Age is required"),
          guardianName: yup.string().when("age", {
            is: (age: number) => age < 18,
            then: (schema) => schema.required("Guardian name is required"),
            otherwise: (schema) => schema.notRequired(),
          }),
          gender: yup
            .string()
            .oneOf(["male", "female", "other"])
            .required("Gender is required"),
          seatPreference: yup
            .string()
            .oneOf(["Window Seat", "Middle Row", "Starting Row"])
            .required("Seat preference is required"),
          passportNumber: yup
            .string()
            .matches(
              /^[A-PR-WYa-pr-wy][1-9]\d\s?\d{4}[1-9]$/,
              "Invalid passport number"
            )
            .required("Passport number is required"),
        })
      )
      .min(1, "At least one passenger is required"),
});











































// import * as yup from "yup";

// export const fullFormSchema = yup.object().shape({
//   // --- Customer ---
//   travelType: yup
//     .string()
//     .oneOf(["One Way", "Round Trip", "Multi-City"])
//     .required("Travel type is required"),

//   name: yup.string().max(100).required("Name is required"),
//   email: yup.string().email("Invalid email").required("Email is required"),
//   phone: yup
//     .string()
//     .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
//     .required("Phone number is required"),
//   age: yup
//     .number()
//     .typeError("Age must be a number")
//     .positive()
//     .required("Age is required"),

//   gender: yup
//     .string()
//     .oneOf(["male", "female", "other"])
//     .required("Gender is required"),

//   nationality: yup.string().required("Nationality is required"),

//   // --- Booking ---
//   booking: yup.object().shape({
//     flights: yup
//       .array()
//       .of(
//         yup.object().shape({
//           origin: yup.string().required("Origin is required"),
//           destination: yup.string().required("Destination is required"),
//           departureDate: yup.string().required("Departure date is required"),
//           returnDate: yup.string().when("$travelType", {
//             is: "Round Trip",
//             then: (schema) => schema.required("Return date is required"),
//             otherwise: (schema) => schema.notRequired(),
//           }),
//         })
//       )
//       .min(1, "At least one flight is required"),

//     passengersCount: yup
//       .number()
//       .min(1, "At least 1 passenger")
//       .required("Passenger count is required"),

//     languages: yup
//       .array()
//       .of(yup.string())
//       .test(
//         "min-languages",
//         "At least 2 languages required for Non-Indian nationality",
//         function (value) {
//           const nationality = this.options.context?.nationality;
//           if (!value || value.length === 0) return false; // must pick at least 1

//           if (nationality && nationality.toLowerCase() !== "india") {
//             return value.length >= 2;
//           }
//           return value.length >= 1;
//         }
//       )
//       .required("Please select at least one language"),

//     travelClass: yup
//       .string()
//       .oneOf(["Economy", "Business", "First"])
//       .required("Travel class is required"),
//   }),

//   // --- Passengers ---
//   passengers: yup
//     .array()
//     .of(
//       yup.object().shape({
//         name: yup.string().max(100).required("Passenger name is required"),
//         passengerType: yup
//           .string()
//           .oneOf(["Child", "Adult"])
//           .required("Passenger type is required"),
//         age: yup
//           .number()
//           .typeError("Age must be a number")
//           .positive()
//           .required("Age is required"),
//         guardianName: yup.string().when("age", {
//           is: (age: number) => age < 18,
//           then: (schema) => schema.required("Guardian name is required"),
//           otherwise: (schema) => schema.notRequired(),
//         }),
//         gender: yup
//           .string()
//           .oneOf(["Male", "Female", "Other"])
//           .required("Gender is required"),
//         seatPreference: yup
//           .string()
//           .oneOf(["Window Seat", "Middle Row", "Starting Row"])
//           .required("Seat preference is required"),
//         passportNumber: yup
//           .string()
//           .matches(
//             /^[A-PR-WYa-pr-wy][1-9]\d\s?\d{4}[1-9]$/,
//             "Invalid passport"
//           )
//           .required("Passport number is required"),
//       })
//     )
//     .min(1, "At least one passenger is required"),
// });


// import * as yup from "yup";

// export const fullFormSchema = yup.object().shape({
//   // --- Customer ---
//   travelType: yup
//     .string()
//     .oneOf(["One Way", "Round Trip", "Multi-City"])
//     .required("Travel type is required"),

//   name: yup.string().max(100).required("Name is required"),
//   email: yup.string().email("Invalid email").required("Email is required"),
//   phone: yup
//     .string()
//     .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
//     .required("Phone number is required"),
//   age: yup
//     .number()
//     .typeError("Age must be a number")
//     .positive()
//     .required("Age is required"),

//   gender: yup
//     .string()
//     .oneOf(["male", "female", "other"]) 
//     .required("Gender is required"),

//   nationality: yup.string().required("Nationality is required"),

//   // --- Booking ---
//   booking: yup.object().shape({
//     trips: yup
//       .array()
//       .of(
//         yup.object().shape({
//           origin: yup.string().required("Origin is required"),
//           destination: yup.string().required("Destination is required"),
//           departureDate: yup
//             .date()
//             .typeError("Invalid date")
//             .required("Departure date is required"),
//           returnDate: yup.date().when("$travelType", {
//             is: "Round Trip",
//             then: (schema) => schema.required("Return date is required"),
//             otherwise: (schema) => schema.notRequired(),
//           }),
//         })
//       )
//       .min(1, "At least one flight is required"),

//     passengersCount: yup
//       .number()
//       .typeError("Passenger count must be a number")
//       .min(1, "At least 1 passenger")
//       .required("Passenger count is required"),

//     languages: yup
//       .array()
//       .of(yup.string())
//       .test(
//         "min-languages",
//         "At least 2 languages required for Non-Indian nationality",
//         function (value) {
//           const nationality = this.options.context?.nationality?.toLowerCase();
//           if (!value || value.length === 0) return false;
//           if (nationality && nationality !== "indian") {
//             return value.length >= 2;
//           }
//           return value.length >= 1;
//         }
//       )
//       .required("Please select at least one language"),

//     travelClass: yup
//       .string()
//       .oneOf(["Economy", "Business", "First"])
//       .required("Travel class is required"),
//   }),

//   // --- Passengers ---
//   passengers: yup
//     .array()
//     .of(
//       yup.object().shape({
//         name: yup.string().max(100).required("Passenger name is required"),
//         passengerType: yup
//           .string()
//           .oneOf(["Child", "Adult"])
//           .required("Passenger type is required"),
//         age: yup
//           .number()
//           .typeError("Age must be a number")
//           .positive()
//           .required("Age is required"),
//         guardianName: yup.string().when("age", {
//           is: (age: number) => age < 18,
//           then: (schema) => schema.required("Guardian name is required"),
//           otherwise: (schema) => schema.notRequired(),
//         }),
//         gender: yup
//           .string()
//           .oneOf(["male", "female", "other"])
//           .required("Gender is required"),
//         seatPreference: yup
//           .string()
//           .oneOf(["Window Seat", "Middle Row", "Starting Row"])
//           .required("Seat preference is required"),
//         passportNumber: yup
//           .string()
//           .matches(
//             /^[A-PR-WYa-pr-wy][1-9]\d\s?\d{4}[1-9]$/,
//             "Invalid passport number"
//           )
//           .required("Passport number is required"),
//       })
//     )
//     .min(1, "At least one passenger is required"),
// });
