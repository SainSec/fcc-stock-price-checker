# FCC Stock Price Checker

A full-stack JavaScript application that allows users to check stock prices and like their favorite stocks. Built as part of the freeCodeCamp Information Security certification.

## Features

- ✅ **Real-time Stock Prices** - Get up-to-date stock prices using the freeCodeCamp proxy API
- ✅ **Like System** - Like stocks (one like per IP address)
- ✅ **Stock Comparison** - Compare multiple stocks with relative likes
- ✅ **Security Features** - IP anonymization and Content Security Policy
- ✅ **Database Integration** - MongoDB with in-memory fallback
- ✅ **Privacy Compliant** - IP addresses are hashed before storage

## API Endpoints

### Single Stock
```
GET /api/stock-prices?stock=GOOG
```
Response:
```json
{
  "stockData": {
    "stock": "GOOG",
    "price": 1234.56,
    "likes": 5
  }
}
```

### Single Stock with Like
```
GET /api/stock-prices?stock=GOOG&like=true
```

### Multiple Stocks
```
GET /api/stock-prices?stock=GOOG&stock=MSFT
```
Response:
```json
{
  "stockData": [
    {
      "stock": "GOOG",
      "price": 1234.56,
      "rel_likes": 1
    },
    {
      "stock": "MSFT",
      "price": 234.56,
      "rel_likes": -1
    }
  ]
}
```

### Multiple Stocks with Likes
```
GET /api/stock-prices?stock=GOOG&stock=MSFT&like=true
```

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/fcc-stock-price-checker.git
   cd fcc-stock-price-checker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/stockchecker
   ```

4. **Start the application**
   ```bash
   npm start
   ```

5. **Run tests**
   ```bash
   NODE_ENV=test npm start
   ```

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Security**: Helmet.js, Content Security Policy
- **Testing**: Mocha, Chai, Chai-HTTP
- **Frontend**: HTML, CSS, JavaScript

## Security Features

- **Content Security Policy (CSP)** - Restricts resource loading to same origin
- **IP Anonymization** - SHA-256 hashing of IP addresses for privacy
- **Helmet.js** - Security headers and protection against common vulnerabilities
- **Input Validation** - Proper handling of user inputs

## Project Structure

```
fcc-stock-price-checker/
├── models/
│   └── Stock.js          # MongoDB schema and methods
├── public/
│   ├── script.js         # Frontend JavaScript
│   └── style.css         # Styles
├── routes/
│   ├── api.js           # Main API endpoints
│   └── fcctesting.js    # FCC testing routes
├── tests/
│   └── 2_functional-tests.js  # Functional tests
├── views/
│   └── index.html       # Main page
├── server.js            # Express server setup
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## Testing

The application includes comprehensive functional tests:

1. Viewing one stock
2. Viewing one stock and liking it
3. Viewing the same stock and liking it again
4. Viewing two stocks
5. Viewing two stocks and liking them

Run tests with:
```bash
NODE_ENV=test npm start
```

## Privacy Considerations

This application complies with data privacy laws by:
- Anonymizing IP addresses using SHA-256 hashing
- Only storing necessary data
- Implementing proper security measures

## License

MIT License - see LICENSE file for details

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Acknowledgments

- Built for freeCodeCamp Information Security certification
- Uses freeCodeCamp's stock price proxy API
- Inspired by real-world stock tracking applications
