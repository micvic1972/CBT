import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/pages/Home';
import Setup from './components/pages/Setup'; 
import Practice from './components/pages/Practice';
import Result from './components/pages/Result'; // Renamed for consistency
import History from './components/pages/History';
import Review from './components/pages/Review';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/setup/:courseId" element={<Setup />} />
        <Route path="/practice" element={<Practice />} />
        {/* Changed path to /result to match your Practice page navigate() */}
        <Route path="/result" element={<Result />} /> 
        <Route path="/history" element={<History />} />
           <Route path="/review" element={<Review />} />
      </Routes>
    </div>
  );
};

export default App;
