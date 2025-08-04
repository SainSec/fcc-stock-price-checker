const mongoose = require('mongoose');
const crypto = require('crypto');

// In-memory storage for testing when MongoDB is not available
let inMemoryStocks = new Map();

const StockSchema = new mongoose.Schema({
  stock: {
    type: String,
    required: true,
    uppercase: true
  },
  likes: {
    type: Number,
    default: 0
  },
  ips: [{
    type: String
  }]
});

// Method to anonymize IP address
StockSchema.methods.anonymizeIP = function(ip) {
  // Hash the IP address to anonymize it
  return crypto.createHash('sha256').update(ip).digest('hex').substring(0, 8);
};

// Method to add a like from an IP address
StockSchema.methods.addLike = function(ip) {
  const anonymizedIP = this.anonymizeIP(ip);
  
  // Check if this IP has already liked this stock
  if (!this.ips.includes(anonymizedIP)) {
    this.likes += 1;
    this.ips.push(anonymizedIP);
    return true;
  }
  return false;
};

// Static method to find or create stock (with fallback to in-memory)
StockSchema.statics.findOrCreateStock = async function(symbol) {
  try {
    // Check if mongoose is connected
    if (mongoose.connection.readyState !== 1) {
      throw new Error('MongoDB not connected');
    }
    
    let stock = await this.findOne({ stock: symbol.toUpperCase() });
    if (!stock) {
      stock = new this({ stock: symbol.toUpperCase() });
    }
    return stock;
  } catch (error) {
    // Fallback to in-memory storage if MongoDB is not available
    console.log('Using in-memory storage for stock:', symbol);
    if (!inMemoryStocks.has(symbol.toUpperCase())) {
      inMemoryStocks.set(symbol.toUpperCase(), {
        stock: symbol.toUpperCase(),
        likes: 0,
        ips: [],
        addLike: function(ip) {
          const anonymizedIP = crypto.createHash('sha256').update(ip).digest('hex').substring(0, 8);
          if (!this.ips.includes(anonymizedIP)) {
            this.likes += 1;
            this.ips.push(anonymizedIP);
            return true;
          }
          return false;
        },
        save: function() {
          return Promise.resolve();
        }
      });
    }
    return inMemoryStocks.get(symbol.toUpperCase());
  }
};

module.exports = mongoose.model('Stock', StockSchema); 