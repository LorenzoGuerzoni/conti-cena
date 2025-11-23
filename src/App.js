import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CreateSession from './pages/CreateSession';
// Import other pages as we create them
// import HostDashboard from './pages/HostDashboard';
// import JoinSession from './pages/JoinSession';
// import ParticipantDashboard from './pages/ParticipantDashboard';
// import Receipt from './pages/Receipt';
// import ThankYou from './pages/ThankYou';

function App() {
  return (
    <Router>
      <Routes>
        {/* Home - Create Session */}
        <Route path="/" element={<CreateSession />} />

        {/* Host Dashboard */}
        {/* <Route path="/host/:sessionId" element={<HostDashboard />} /> */}

        {/* Join Session */}
        {/* <Route path="/join/:sessionId" element={<JoinSession />} /> */}

        {/* Participant Dashboard */}
        {/* <Route path="/session/:sessionId" element={<ParticipantDashboard />} /> */}

        {/* Receipt */}
        {/* <Route path="/receipt/:sessionId" element={<Receipt />} /> */}

        {/* Thank You */}
        {/* <Route path="/thankyou/:sessionId" element={<ThankYou />} /> */}

        {/* 404 - Redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
