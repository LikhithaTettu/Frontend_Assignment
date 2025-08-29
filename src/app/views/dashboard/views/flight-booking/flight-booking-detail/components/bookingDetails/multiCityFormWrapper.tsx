import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import MultiCityBookingForm from "./multiCityBookingForm";

const ParentFormWrapper: React.FC = () => {
  const methods = useForm({
    defaultValues: {
      booking: {
        trips: [
          {
            origin: "",
            destination: "",
            departureDate: null,
            returnDate: null,
          },
        ],
        passengers: "",
        language: "",
        travelClass: "",
      },
    },
  });


  return (
    <FormProvider {...methods}>
      <form>
        <MultiCityBookingForm />
        <button type="submit">Next</button>
      </form>
    </FormProvider>
  );
};

export default ParentFormWrapper;
