// authTokenValidationMiddleware.js

const axios = require('axios')

 const authCheckMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]; // Bearer ${auth}
    
    if (!token) {
      return res.status(401).json({ message: 'No authentication token provided' });
    }

    // Verify the token with the URL
    const response = await axios.get('https://tj-server.moved.edvantalabs.com/auth/me', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (response.status === 200) {
      req.user = response.data;
      console.log(req.user) // Assuming the response contains user information
      next(); // Proceed to the next middleware or request handler
    } else {
      return res.status(401).json({ message: 'Invalid authentication token' });
    }
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports=authCheckMiddleware