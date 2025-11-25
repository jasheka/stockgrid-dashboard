import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const PortfolioMatrix = ({ portfolio, portfolioValue, allocation }) => {
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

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
          <span className="value">${portfolioValue.toLocaleString()}</span>
        </div>
        
        <div className="portfolio-change">
          <span className="label">Today's Change</span>
          <span className="value positive">+$1,234.56</span>
        </div>
      </div>

      <div className="allocation-chart">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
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
            <span className="value">${(holding.shares * holding.avgPrice).toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioMatrix;