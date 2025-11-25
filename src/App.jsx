import React, { useState, useEffect } from 'react';
import './styles/App.css';

// Mock data generators
const generateStocks = () => {
  const sectors = ['Technology', 'Healthcare', 'Financial', 'Energy', 'Consumer', 'Industrial'];
  
  return [
    { symbol: 'AAPL', name: 'Apple Inc', sector: 'Technology', price: 150.25, volume: 15678900, marketCap: 2350000, historicalData: { '1D': [0.5, -0.2, 0.8, -0.1, 0.3, 0.6, -0.4, 0.2] } },
    { symbol: 'GOOGL', name: 'Alphabet Inc', sector: 'Technology', price: 138.75, volume: 2876543, marketCap: 1750000, historicalData: { '1D': [0.2, 0.4, -0.3, 0.6, -0.1, 0.3, 0.1, -0.2] } },
    { symbol: 'MSFT', name: 'Microsoft Corp', sector: 'Technology', price: 330.45, volume: 19876543, marketCap: 2460000, historicalData: { '1D': [-0.1, 0.3, 0.5, -0.2, 0.4, -0.3, 0.6, 0.1] } },
    { symbol: 'TSLA', name: 'Tesla Inc', sector: 'Automotive', price: 245.60, volume: 45678901, marketCap: 780000, historicalData: { '1D': [0.8, -0.4, 0.2, 0.6, -0.3, 0.7, -0.2, 0.4] } },
    { symbol: 'AMZN', name: 'Amazon.com Inc', sector: 'Retail', price: 145.75, volume: 5678901, marketCap: 1480000, historicalData: { '1D': [0.1, 0.2, -0.1, 0.3, 0.4, -0.2, 0.1, 0.5] } },
    { symbol: 'NVDA', name: 'NVIDIA Corp', sector: 'Technology', price: 475.30, volume: 34567890, marketCap: 1170000, historicalData: { '1D': [0.6, -0.2, 0.4, 0.1, -0.1, 0.3, 0.5, -0.3] } },
    { symbol: 'META', name: 'Meta Platforms', sector: 'Technology', price: 325.15, volume: 23456789, marketCap: 830000, historicalData: { '1D': [0.3, 0.1, -0.2, 0.5, 0.2, -0.4, 0.3, 0.1] } },
    { symbol: 'JPM', name: 'JPMorgan Chase', sector: 'Financial', price: 168.90, volume: 12345678, marketCap: 485000, historicalData: { '1D': [-0.2, 0.1, 0.3, -0.1, 0.2, 0.1, -0.3, 0.4] } },
    { symbol: 'JNJ', name: 'Johnson & Johnson', sector: 'Healthcare', price: 155.80, volume: 8765432, marketCap: 380000, historicalData: { '1D': [0.1, -0.1, 0.2, 0.1, -0.2, 0.3, 0.1, -0.1] } },
    { symbol: 'XOM', name: 'Exxon Mobil', sector: 'Energy', price: 102.45, volume: 15432109, marketCap: 410000, historicalData: { '1D': [-0.1, 0.2, -0.3, 0.1, 0.4, -0.2, 0.1, 0.2] } }
  ];
};

const useStockData = () => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setStocks(generateStocks());
      setLoading(false);
    }, 1500);

    // Real-time updates
    const interval = setInterval(() => {
      setStocks(prevStocks => 
        prevStocks.map(stock => {
          const changePercent = (Math.random() - 0.5) * 0.02;
          const newPrice = stock.price * (1 + changePercent);
          return {
            ...stock,
            price: parseFloat(newPrice.toFixed(2)),
            volume: stock.volume + Math.floor(Math.random() * 100000) - 50000
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return { stocks, loading };
};

const usePortfolio = () => {
  const portfolio = [
    { symbol: 'AAPL', shares: 10, avgPrice: 150.25 },
    { symbol: 'GOOGL', shares: 5, avgPrice: 138.75 },
    { symbol: 'MSFT', shares: 8, avgPrice: 330.45 },
    { symbol: 'TSLA', shares: 15, avgPrice: 245.60 }
  ];

  const portfolioValue = portfolio.reduce((total, holding) => 
    total + (holding.shares * holding.avgPrice), 0
  );
  
  const allocation = {
    'Technology': 68,
    'Automotive': 22,
    'Financial': 6,
    'Healthcare': 4
  };

  return { portfolio, portfolioValue, allocation };
};

// Simple formatters
const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(price);
};

const formatPercent = (percent) => {
  const sign = percent >= 0 ? '+' : '';
  return `${sign}${(percent * 100).toFixed(2)}%`;
};

const calculateChange = (stock, timeframe) => {
  if (!stock.historicalData || !stock.historicalData[timeframe]) {
    return (Math.random() - 0.5) * 0.1;
  }
  const changes = stock.historicalData[timeframe];
  return changes.reduce((sum, change) => sum + change, 0) / changes.length;
};

// Stock Grid Component
const StockGrid = ({ stocks, timeframe, filters }) => {
  const filteredStocks = stocks.filter(stock => {
    if (filters.sectors.length > 0 && !filters.sectors.includes(stock.sector)) {
      return false;
    }
    return true;
  });

  const getTrendIcon = (change) => {
    if (change > 0) return '↗';
    if (change < 0) return '↘';
    return '→';
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'positive';
    if (change < 0) return 'negative';
    return 'neutral';
  };

  return (
    <div className="stock-grid-container">
      <div className="grid-header">
        <h2>Stock Matrix</h2>
        <span className="stock-count">{filteredStocks.length} stocks</span>
      </div>
      
      <div className="stock-grid">
        {filteredStocks.map(stock => {
          const change = calculateChange(stock, timeframe);
          
          return (
            <div key={stock.symbol} className="stock-card">
              <div className="stock-header">
                <div className="stock-symbol">{stock.symbol}</div>
                <div className="stock-name">{stock.name}</div>
              </div>
              
              <div className="stock-price">
                {formatPrice(stock.price)}
              </div>
              
              <div className={`stock-change ${getChangeColor(change)}`}>
                <span className="trend-icon">{getTrendIcon(change)}</span>
                {formatPercent(change)}
              </div>
              
              <div className="stock-metrics">
                <div className="metric">
                  <span className="label">Volume:</span>
                  <span className="value">{(stock.volume / 1000000).toFixed(1)}M</span>
                </div>
                <div className="metric">
                  <span className="label">Market Cap:</span>
                  <span className="value">${(stock.marketCap / 1000).toFixed(1)}B</span>
                </div>
              </div>
              
              <div className="stock-chart-mini">
                {stock.historicalData?.[timeframe]?.map((point, index) => (
                  <div
                    key={index}
                    className="chart-bar"
                    style={{
                      height: `${Math.abs(point) * 15 + 5}px`,
                      backgroundColor: point >= 0 ? '#10b981' : '#ef4444'
                    }}
                  />
                ))}
              </div>
              
              <div className="stock-sector">
                <span className="sector-tag">{stock.sector}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Portfolio Component
const PortfolioMatrix = ({ portfolio, portfolioValue, allocation }) => {
  const pieData = Object.entries(allocation).map(([sector, value]) => ({
    name: sector,
    value: value
  }));

  return (
    <div className="portfolio-matrix">
      <h3>Portfolio Allocation</h3>
      
      <div className="portfolio-overview">
        <div className="portfolio-value">
          <span className="label">Total Value</span>
          <span className="value">{formatPrice(portfolioValue)}</span>
        </div>
        
        <div className="portfolio-change">
          <span className="label">Today's Change</span>
          <span className="value positive">+$1,234.56</span>
        </div>
      </div>

      <div className="allocation-chart">
        <div className="chart-placeholder">
          <div className="pie-chart-simple">
            {pieData.map((item, index) => (
              <div 
                key={item.name}
                className="pie-segment"
                style={{
                  backgroundColor: ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'][index],
                  transform: `rotate(${index * 90}deg)`
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      <div className="holdings-grid">
        <div className="holdings-header">
          <span>Symbol</span>
          <span>Shares</span>
          <span>Value</span>
        </div>
        
        {portfolio.map(holding => (
          <div key={holding.symbol} className="holding-row">
            <span className="symbol">{holding.symbol}</span>
            <span className="shares">{holding.shares}</span>
            <span className="value">{formatPrice(holding.shares * holding.avgPrice)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Dashboard
const Dashboard = () => {
  const stockData = useStockData();
  const portfolioData = usePortfolio();
  const [timeframe, setTimeframe] = useState('1D');
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({
    sectors: [],
    marketCap: 'all'
  });

  const { stocks, loading } = stockData;
  const { portfolio, portfolioValue, allocation } = portfolioData;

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
            <strong>{formatPrice(portfolioValue)}</strong>
          </div>
          <div className="timeframe-selector">
            <select 
              value={timeframe} 
              onChange={(e) => setTimeframe(e.target.value)}
            >
              <option value="1D">1 Day</option>
              <option value="1W">1 Week</option>
              <option value="1M">1 Month</option>
            </select>
          </div>
        </div>
      </header>

      <div className="dashboard-grid">
        <div className="main-view">
          <StockGrid stocks={stocks} timeframe={timeframe} filters={filters} />
        </div>

        <div className="sidebar">
          <PortfolioMatrix 
            portfolio={portfolio} 
            allocation={allocation} 
            portfolioValue={portfolioValue} 
          />
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <Dashboard />
    </div>
  );
}

export default App;