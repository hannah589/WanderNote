// Generates a 512-bit HMAC secret.private key that you can use for JWT authentication, to verify the user after login

// bring in crypto module
const crypto = require('crypto');

// use the generateKey method
// specify 'hmac' and length 
// generate hexidecimal, secret string
crypto.generateKey('hmac', { length: 512 }, (err, key) => {
  if (err) throw err;
  console.log(key.export().toString('hex'));
});

// run node key.js in terminal
// paste secret key into jwt_secret in .env