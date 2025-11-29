import React from 'react';
import MapComponent from './components/Map';
import Header from './components/Header';
import FlightDetailsPanel from './components/FlightDetailsPanel';
import FiltersPanel from './components/FiltersPanel';
import LoadingOverlay from './components/LoadingOverlay';
import useAppStore from './store/appStore';
import './styles/index.css';

function App() {
  const { isLoading } = useAppStore();

  return (
    <div className="app">
      <LoadingOverlay isLoading={isLoading} />
      <Header />
      <MapComponent />
      <FiltersPanel />
      <FlightDetailsPanel />
    </div>
  );
}

export default App;

