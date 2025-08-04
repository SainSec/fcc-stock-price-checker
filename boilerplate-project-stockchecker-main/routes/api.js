'use strict';

const fetch = require('node-fetch');
const Stock = require('../models/Stock');

module.exports = function (app) {

  app.route('/api/stock-prices')
    .get(async function (req, res){
      try {
        const { stock, like } = req.query;
        
        // Handle single stock
        if (typeof stock === 'string') {
          const stockData = await getStockData(stock, like === 'true', req.ip);
          return res.json({ stockData });
        }
        
        // Handle multiple stocks
        if (Array.isArray(stock)) {
          const stockData = await Promise.all(
            stock.map(async (s) => {
              return await getStockData(s, like === 'true', req.ip);
            })
          );
          
          // Calculate relative likes
          const likes = stockData.map(s => s.likes);
          const maxLikes = Math.max(...likes);
          
          const stockDataWithRelLikes = stockData.map(s => ({
            stock: s.stock,
            price: s.price,
            rel_likes: s.likes - maxLikes
          }));
          
          return res.json({ stockData: stockDataWithRelLikes });
        }
        
        res.status(400).json({ error: 'Invalid stock parameter' });
        
      } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });
    
};

async function getStockData(symbol, like, ip) {
  // Get stock price from the proxy API
  const price = await getStockPrice(symbol);
  
  // Find or create stock document using the new method
  const stockDoc = await Stock.findOrCreateStock(symbol);
  
  // Add like if requested
  if (like) {
    stockDoc.addLike(ip);
  }
  
  await stockDoc.save();
  
  return {
    stock: symbol.toUpperCase(),
    price: price,
    likes: stockDoc.likes
  };
}

async function getStockPrice(symbol) {
  try {
    const response = await fetch(`https://stock-price-checker-proxy.freecodecamp.rocks/v1/stock/${symbol}/quote`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data === 'Invalid symbol') {
      throw new Error('Invalid stock symbol');
    }
    
    return data.latestPrice;
    
  } catch (error) {
    console.error('Error fetching stock price:', error);
    throw new Error('Failed to fetch stock price');
  }
}
