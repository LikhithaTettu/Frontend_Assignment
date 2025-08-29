import Dashboard from './views/dashboard/dashboard';

import { Route, Routes, Link } from 'react-router-dom';
import HomePage from './views/home-page/home-page';
import PreviousBookings from './views/dashboard/views/flight-booking/flight-booking-list/previous-bookings';
import FlightBookingCreate from './views/dashboard/views/flight-booking/flight-booking-detail/create-page';
//import FlightBookingCreate from './views/dashboard/views/flight-booking/flight-booking-detail/components/customerDetails/oneWayBookingDetails';

export function App() {
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard/>       
          }
        >
        <Route
          path="/"
          element={
           < HomePage />
          }
        />
        <Route
          path="/previous-bookings"
          element={
           < PreviousBookings />
          }
        />
        <Route
          path="/flight-booking"
          element={
           < FlightBookingCreate />
          }
        />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
