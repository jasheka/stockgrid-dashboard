import React, { useState } from 'react';
import StockGrid from './StockGrid.jsx';
import PortfolioMatrix from './PortfolioMatrix.jsx';
import MarketHeatmap from './MarketHeatmap.jsx';
import SectorPerformance from './SectorPerformance.jsx';
import Watchlist from './Watchlist.jsx';
import TimeframeSelector from './Controls/TimeframeSelector.jsx';
import FilterPanel from './Controls/FilterPanel.jsx';
import ViewToggle from './Controls/ViewToggle.jsx';

const Dashboard = ({ stockData, portfolioData }) => {
  const [timeframe, setTimeframe] = useState('1D');
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({
    sectors: [],
    marketCap: 'all',
    volatility: 'all'
  });

  // Use data from props with fallbacks
  const { stocks = [], loading = false } = stockData || {};
  const { portfolio = [], portfolioValue = 0, allocation = {} } = portfolioData || {};

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading market data...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>StockGrid Analytics</h1>
          <div className="market-status">
            <span className="status-indicator live"></span>
            Live Market Data
          </div>
        </div>
        <div className="header-right">
          <div className="portfolio-summary">
            <span>Portfolio Value: </span>
            <strong>${portfolioValue.toLocaleString()}</strong>
          </div>
          <TimeframeSelector timeframe={timeframe} onTimeframeChange={setTimeframe} />
          <ViewToggle viewMode={viewMode} onViewModeChange={setViewMode} />
        </div>
      </header>

      <div className="dashboard-controls">
        <FilterPanel filters={filters} onFiltersChange={setFilters} />
      </div>

      <div className="dashboard-grid">
        <div className="main-view">
          {viewMode === 'grid' ? (
            <StockGrid stocks={stocks} timeframe={timeframe} filters={filters} />
          ) : (
            <MarketHeatmap stocks={stocks} timeframe={timeframe} />
          )}
        </div>

        <div className="sidebar">
          <PortfolioMatrix portfolio={portfolio} allocation={allocation} portfolioValue={portfolioValue} />
          <SectorPerformance stocks={stocks} />
          <Watchlist stocks={stocks} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;