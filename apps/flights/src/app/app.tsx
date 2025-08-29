import  DenseAppBar from '../../../../src/app/components/navBar';

import { Route, Routes, Link } from 'react-router-dom';

export function App() {
  return (
    <div>
      <DenseAppBar />
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Link to="/page-2">Click here.</Link>
            </div>
          }
        />
        <Route
          path="/page-2"
          element={
            <div>
              <Link to="/">Click here to go back to root page.</Link>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
