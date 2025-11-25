import React, { useMemo, useState } from 'react';
import { formatPrice, formatPercent, calculateChange } from '../utils/formatters.js';

const StockGrid = ({ stocks, timeframe, filters }) => {
  const [selectedStock, setSelectedStock] = useState(null);

  const filteredStocks = useMemo(() => {
    return stocks.filter(stock => {
      if (filters.sectors.length > 0 && !filters.sectors.includes(stock.sector)) {
        return false;
      }
      return true;
    });
  }, [stocks, filters]);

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
      
      {selectedStock && (
        <div className="stock-detail-modal">
          <div className="modal-content">
            <h3>{selectedStock.name} ({selectedStock.symbol})</h3>
            <div className="detail-price">{formatPrice(selectedStock.price)}</div>
            <button onClick={() => setSelectedStock(null)}>Close</button>
          </div>
        </div>
      )}
      
      <div className="stock-grid">
        {filteredStocks.map(stock => {
          const change = calculateChange(stock, timeframe);
          
          return (
            <div 
              key={stock.symbol} 
              className="stock-card"
              onClick={() => setSelectedStock(stock)}
            >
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
                  <span className="value">{stock.volume.toLocaleString()}</span>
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
                      height: `${Math.abs(point) * 20 + 5}px`,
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

export default StockGrid;