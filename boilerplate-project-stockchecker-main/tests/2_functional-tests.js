const chaiHttp = require('chai-http');
const chai = require('chai');
const assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

suite('Functional Tests', function() {
  
  // Increase timeout for all tests
  this.timeout(10000);
  
  test('Viewing one stock: GET request to /api/stock-prices/', function(done) {
    chai.request(server)
      .get('/api/stock-prices')
      .query({ stock: 'GOOG' })
      .end(function(err, res) {
        if (err) {
          console.error('Test error:', err);
          return done(err);
        }
        assert.equal(res.status, 200);
        assert.property(res.body, 'stockData');
        assert.property(res.body.stockData, 'stock');
        assert.property(res.body.stockData, 'price');
        assert.property(res.body.stockData, 'likes');
        assert.equal(res.body.stockData.stock, 'GOOG');
        assert.isNumber(res.body.stockData.price);
        assert.isNumber(res.body.stockData.likes);
        done();
      });
  });

  test('Viewing one stock and liking it: GET request to /api/stock-prices/', function(done) {
    chai.request(server)
      .get('/api/stock-prices')
      .query({ stock: 'AAPL', like: 'true' })
      .end(function(err, res) {
        if (err) {
          console.error('Test error:', err);
          return done(err);
        }
        assert.equal(res.status, 200);
        assert.property(res.body, 'stockData');
        assert.property(res.body.stockData, 'stock');
        assert.property(res.body.stockData, 'price');
        assert.property(res.body.stockData, 'likes');
        assert.equal(res.body.stockData.stock, 'AAPL');
        assert.isNumber(res.body.stockData.price);
        assert.isNumber(res.body.stockData.likes);
        assert.isAtLeast(res.body.stockData.likes, 1);
        done();
      });
  });

  test('Viewing the same stock and liking it again: GET request to /api/stock-prices/', function(done) {
    chai.request(server)
      .get('/api/stock-prices')
      .query({ stock: 'AAPL', like: 'true' })
      .end(function(err, res) {
        if (err) {
          console.error('Test error:', err);
          return done(err);
        }
        assert.equal(res.status, 200);
        assert.property(res.body, 'stockData');
        assert.property(res.body.stockData, 'stock');
        assert.property(res.body.stockData, 'price');
        assert.property(res.body.stockData, 'likes');
        assert.equal(res.body.stockData.stock, 'AAPL');
        assert.isNumber(res.body.stockData.price);
        assert.isNumber(res.body.stockData.likes);
        done();
      });
  });

  test('Viewing two stocks: GET request to /api/stock-prices/', function(done) {
    chai.request(server)
      .get('/api/stock-prices')
      .query({ stock: ['GOOG', 'MSFT'] })
      .end(function(err, res) {
        if (err) {
          console.error('Test error:', err);
          return done(err);
        }
        assert.equal(res.status, 200);
        assert.property(res.body, 'stockData');
        assert.isArray(res.body.stockData);
        assert.lengthOf(res.body.stockData, 2);
        
        const stock1 = res.body.stockData[0];
        const stock2 = res.body.stockData[1];
        
        assert.property(stock1, 'stock');
        assert.property(stock1, 'price');
        assert.property(stock1, 'rel_likes');
        assert.property(stock2, 'stock');
        assert.property(stock2, 'price');
        assert.property(stock2, 'rel_likes');
        
        assert.isNumber(stock1.price);
        assert.isNumber(stock1.rel_likes);
        assert.isNumber(stock2.price);
        assert.isNumber(stock2.rel_likes);
        
        done();
      });
  });

  test('Viewing two stocks and liking them: GET request to /api/stock-prices/', function(done) {
    chai.request(server)
      .get('/api/stock-prices')
      .query({ stock: ['GOOG', 'MSFT'], like: 'true' })
      .end(function(err, res) {
        if (err) {
          console.error('Test error:', err);
          return done(err);
        }
        assert.equal(res.status, 200);
        assert.property(res.body, 'stockData');
        assert.isArray(res.body.stockData);
        assert.lengthOf(res.body.stockData, 2);
        
        const stock1 = res.body.stockData[0];
        const stock2 = res.body.stockData[1];
        
        assert.property(stock1, 'stock');
        assert.property(stock1, 'price');
        assert.property(stock1, 'rel_likes');
        assert.property(stock2, 'stock');
        assert.property(stock2, 'price');
        assert.property(stock2, 'rel_likes');
        
        assert.isNumber(stock1.price);
        assert.isNumber(stock1.rel_likes);
        assert.isNumber(stock2.price);
        assert.isNumber(stock2.rel_likes);
        
        done();
      });
  });

});
