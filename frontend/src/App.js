import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import Dashboard from "./components/Dashboard";
import MarketIntelligence from "./components/MarketIntelligence";

function MarketIntelligenceWrapper() {
  const navigate = useNavigate();
  return <MarketIntelligence onBack={() => navigate('/')} />;
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/market-intelligence" element={<MarketIntelligenceWrapper />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;