import { useState } from 'react';
import './App.css';

// Données simulées fournies à l'état d'origine exact
const weatherData = {
  Cotonou:  { temp: 31, humidity: 78, condition: 'sunny' },
  Paris:    { temp: 14, humidity: 62, condition: 'cloudy' },
  Tokyo:    { temp: 22, humidity: 55, condition: 'rainy' },
  Montreal: { temp: -3, humidity: 80, condition: 'snowy' },
};

// Traductions en français pour les conditions météo
const conditionTranslations = {
  sunny: 'Ensoleillé',
  cloudy: 'Nuageux',
  rainy: 'Pluvieux',
  snowy: 'Neigeux',
};

// Composants SVG Animés personnalisés pour chaque état météo
function SunnyIcon() {
  return (
    <svg viewBox="0 0 100 100" className="svg-sunny" width="100%" height="100%" aria-label="Soleil brillant">
      <circle cx="50" cy="50" r="18" fill="#fbbf24" />
      <g stroke="#fbbf24" strokeWidth="5.5" strokeLinecap="round">
        <line x1="50" y1="15" x2="50" y2="5" />
        <line x1="50" y1="85" x2="50" y2="95" />
        <line x1="15" y1="50" x2="5" y2="50" />
        <line x1="85" y1="50" x2="95" y2="50" />
        <line x1="25" y1="25" x2="18" y2="18" />
        <line x1="75" y1="75" x2="82" y2="82" />
        <line x1="25" y1="75" x2="18" y2="82" />
        <line x1="75" y1="25" x2="82" y2="18" />
      </g>
    </svg>
  );
}

function CloudyIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-label="Nuages gris">
      <defs>
        <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="backCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      {/* Nuage en arrière-plan */}
      <path
        d="M50 36c-2 0-3.8.5-5.5 1.5a12 12 0 0 0-21.7 5.6c0 6.6 5.4 12 12 12h20.8a12 12 0 0 0 0-24c0-2.9-2.4-5.1-5.6-5.1z"
        fill="url(#backCloudGrad)"
        opacity="0.8"
        style={{ transform: 'translate(-6px, -4px) scale(0.9)' }}
      />
      {/* Nuage principal */}
      <path
        d="M68 42c-2.3 0-4.5.6-6.4 1.7a13.9 13.9 0 0 0-25.2 6.5A13.9 13.9 0 0 0 37 76h25a13.9 13.9 0 0 0 0-27.8c0-3.4-2.8-6.2-6.2-6.2z"
        fill="url(#cloudGrad)"
        className="svg-cloudy-cloud"
      />
    </svg>
  );
}

function RainyIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-label="Nuage de pluie">
      <defs>
        <linearGradient id="rainCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id="dropGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      {/* Nuage */}
      <path
        d="M68 38c-2.3 0-4.5.6-6.4 1.7a13.9 13.9 0 0 0-25.2 6.5A13.9 13.9 0 0 0 37 72h25a13.9 13.9 0 0 0 0-27.8c0-3.4-2.8-6.2-6.2-6.2z"
        fill="url(#rainCloudGrad)"
        className="svg-rainy-cloud"
      />
      {/* Gouttes de pluie */}
      <g stroke="url(#dropGrad)" strokeWidth="3.5" strokeLinecap="round" className="svg-rain-drops">
        <line x1="39" y1="74" x2="35" y2="84" />
        <line x1="50" y1="76" x2="46" y2="86" />
        <line x1="61" y1="74" x2="57" y2="84" />
      </g>
    </svg>
  );
}

function SnowyIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-label="Nuage enneigé">
      <defs>
        <linearGradient id="snowCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>
      {/* Nuage */}
      <path
        d="M68 38c-2.3 0-4.5.6-6.4 1.7a13.9 13.9 0 0 0-25.2 6.5A13.9 13.9 0 0 0 37 72h25a13.9 13.9 0 0 0 0-27.8c0-3.4-2.8-6.2-6.2-6.2z"
        fill="url(#snowCloudGrad)"
        className="svg-snowy-cloud"
      />
      {/* Flocons */}
      <g className="svg-snow-flakes">
        <g transform="translate(36, 76)">
          <line x1="0" y1="-3" x2="0" y2="3" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-3" y1="0" x2="3" y2="0" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <g transform="translate(50, 80)">
          <line x1="0" y1="-3" x2="0" y2="3" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-3" y1="0" x2="3" y2="0" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <g transform="translate(64, 76)">
          <line x1="0" y1="-3" x2="0" y2="3" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-3" y1="0" x2="3" y2="0" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

// Composant pour l'icône météo
function WeatherIcon({ condition }) {
  switch (condition) {
    case 'sunny':
      return <SunnyIcon />;
    case 'cloudy':
      return <CloudyIcon />;
    case 'rainy':
      return <RainyIcon />;
    case 'snowy':
      return <SnowyIcon />;
    default:
      return <SunnyIcon />;
  }
}

function App() {
  const [selectedCity, setSelectedCity] = useState('Cotonou');
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState('C'); // 'C' ou 'F' pour la température

  const activeWeatherData = weatherData[selectedCity];
  const { temp, humidity, condition } = activeWeatherData;

  // Conversion de température
  const displayTemperature = unit === 'C' ? temp : Math.round((temp * 9) / 5 + 32);

  // Déclencheur d'actualisation simulée
  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  return (
    <div className={`app-container theme-${condition}`}>
      {/* Blobs d'ambiance en arrière-plan */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="weather-card" id="weather-dashboard">
        <header className="card-header">
          <h1 className="card-title">Météo Dashboard</h1>
          <p className="card-subtitle">Prévisions pour vos villes favorites</p>
        </header>

        {/* Sélecteur de ville */}
        <div className="select-container">
          <select
            id="city-select"
            className="select-city"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            disabled={loading}
            aria-label="Choisir une ville"
          >
            {Object.keys(weatherData).map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {/* Chevron personnalisé */}
          <svg
            className="select-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>

        {/* Bloc principal d'affichage météo */}
        <div className="weather-info-body" aria-live="polite">
          {loading ? (
            <>
              <div className="skeleton-pulse skeleton-icon"></div>
              <div className="skeleton-pulse skeleton-temp"></div>
              <div className="skeleton-pulse skeleton-condition"></div>
            </>
          ) : (
            <>
              <div className="icon-wrapper">
                <WeatherIcon condition={condition} />
              </div>
              <div className="temp-wrapper">
                <span className="temp-value">{displayTemperature}</span>
                <button
                  type="button"
                  className="temp-unit-toggle"
                  onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}
                  title={`Passer en °${unit === 'C' ? 'F' : 'C'}`}
                  aria-label={`Unité actuelle : °${unit}. Cliquer pour convertir.`}
                >
                  °{unit}
                </button>
              </div>
              <div className="weather-condition">
                {conditionTranslations[condition]}
              </div>
            </>
          )}
        </div>

        {/* Section Humidité */}
        <div className="humidity-container">
          <div className="humidity-header">
            <div className="humidity-label-wrapper">
              {/* Icône d'humidité en SVG */}
              <svg
                className="humidity-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-9-7-9s-7 4.7-7 9a7 7 0 0 0 7 7z"></path>
              </svg>
              <span>Humidité</span>
            </div>
            {loading ? (
              <div className="skeleton-pulse skeleton-value"></div>
            ) : (
              <span className="humidity-value">{humidity}%</span>
            )}
          </div>
          <div className="humidity-bar-bg">
            <div
              className="humidity-bar-fill"
              style={{ width: loading ? '0%' : `${humidity}%` }}
            ></div>
          </div>
        </div>

        {/* Bouton Actualiser */}
        <button
          type="button"
          className="btn-refresh"
          onClick={handleRefresh}
          disabled={loading}
          aria-label="Actualiser les données météo"
        >
          <svg
            className={`refresh-spinner ${loading ? 'spinning' : ''}`}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
          </svg>
          {loading ? 'Rechargement...' : 'Actualiser'}
        </button>
      </div>

      <footer className="app-footer">
        Dashboard Météo • Développé en <a href="https://react.dev/" target="_blank" rel="noopener noreferrer">React 19</a> &amp; <a href="https://vite.dev/" target="_blank" rel="noopener noreferrer">Vite</a>
      </footer>
    </div>
  );
}

export default App;
