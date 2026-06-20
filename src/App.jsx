import { useState } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ResultsList } from './components/ResultsList';
import { FloatingIcons } from './components/FloatingIcons';
import { findProteinCombinations } from './utils/subsetofSum';
import { proteinSources } from './utils/proteinData';
import './styles/App.css';

function App() {
  const [results, setResults] = useState([]);
  const [targetProtein, setTargetProtein] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [excludedSources, setExcludedSources] = useState([]);

  const handleSearch = (target) => {
    setTargetProtein(target);
    setIsSearching(true);
    setCurrentIndex(0);
    const combinations = findProteinCombinations(target, proteinSources, excludedSources);
    setResults(combinations);
  };

  const handleReset = () => {
    setResults([]);
    setTargetProtein(null);
    setIsSearching(false);
    setCurrentIndex(0);
  };

  const handleNextCombo = () => {
    if (currentIndex < results.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePreviousCombo = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="app">
      <FloatingIcons />
      <Header />
      <main className="main-content">
        {!isSearching ? (
          <div className="home-page">
            <div className="welcome-section">
              <h2>Calculate Your Protein Intake</h2>
              <InputForm 
                onSubmit={handleSearch} 
                excludedSources={excludedSources}
                onExcludedSourcesChange={setExcludedSources}
              />
            </div>
          </div>
        ) : (
          <div className="results-page">
            <button className="back-btn" onClick={handleReset}>
              ← Back
            </button>
            <ResultsList 
              results={results} 
              targetProtein={targetProtein}
              currentIndex={currentIndex}
              onNext={handleNextCombo}
              onPrevious={handlePreviousCombo}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
