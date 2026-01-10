import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { MaternityCalculator } from './components/features/MaternityCalculator';
import { BabyCostProjector } from './components/features/BabyCostProjector';
import { ReturnToWork } from './components/features/ReturnToWork';
import { IncomeNavigator } from './components/features/IncomeNavigator';
import { SecurityCommitment } from './components/SecurityCommitment';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-[#FAF3E0]/30">
      <Toaster />
      <Navbar />
      <Hero />
      <TrustBar />
      <div id="features">
        <MaternityCalculator />
        <BabyCostProjector />
        <ReturnToWork />
        <IncomeNavigator />
      </div>
      <div id="security">
        <SecurityCommitment />
      </div>
      <Footer />
    </div>
  );
}

export default App;
