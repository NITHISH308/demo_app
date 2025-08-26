import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css'; // Assuming you've styled the page here

const HomePage = () => {
  const [stockData, setStockData] = useState([
    { symbol: 'AAPL', change: '+1.23%' },
    { symbol: 'MSFT', change: '-0.45%' },
    { symbol: 'TSLA', change: '+2.56%' },
    { symbol: 'AMZN', change: '-1.12%' },
  ]);

  // Simulate fetching stock data
  useEffect(() => {
    const updateStockData = () => {
      const updatedData = stockData.map(stock => ({
        ...stock,
        change: ${((Math.random() * 4) - 2).toFixed(2)}%,
      }));
      setStockData(updatedData);
    };

    const intervalId = setInterval(updateStockData, 10000);
    return () => clearInterval(intervalId);
  }, [stockData]);

  return (
    <div className="home-container">
      <header className="home-header">
        <h1 className="home-title">Nathish Stock Associates</h1>
        {/* <div className="header-contact">
          <a href="mailto:support@nathishstock.com" className="header-email">Email Us</a>
          <span className="header-phone">Call Us: 1-800-123-4567</span>
        </div> */}
      </header>
      <div className="ticker-container">
        <div className="ticker" id="stock-ticker">
          {stockData.map(stock => (
            <span key={stock.symbol} className={ticker-item ${stock.change.includes('-') ? 'negative' : 'positive'}}>
              {stock.symbol} {stock.change} |
            </span>
          ))}
        </div>
      </div>
      <main className="home-main">
        <section className="home-welcome">
          <h2 className="welcome-title">Welcome to Your Stock Management System</h2>
          <p className="welcome-message">
            Manage your stocks, view market trends, and stay updated with the latest news.
          </p>
          <div className="ai-search">
            <input type="text" placeholder="Search for stocks or news..." className="search-input" />
            <button className="search-button">Search</button>
          </div>
        </section>
        <section className="home-sections">
          <div className="home-section">
            <h3 className="section-title">Stock News</h3>
            <p className="section-description">Get the latest news impacting stock markets worldwide.</p>
            <Link to="/news" className="home-link">Read News</Link>
          </div>
          <div className="home-section">
            <h3 className="section-title">Market Summary</h3>
            <p className="section-description">View an overview of the market's performance.</p>
            <Link to="/summary" className="home-link">Market Summary</Link>
          </div>
          <div className="home-section">
            <h3 className="section-title">Trending Stocks</h3>
            <p className="section-description">Discover which stocks are trending today.</p>
            <Link to="/trending" className="home-link">Trending Stocks</Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
