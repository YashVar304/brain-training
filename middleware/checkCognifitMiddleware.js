const  registerCognifitUser  = require('../cognifitFunctions/registerCognifitUser');


const checkCognifitMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        // const { user_token } = req.user.cognifit;
        if (!req?.user?.cognifit && !req?.user?.congnifit?.user_token) {
            const response = await registerCognifitUser(token);
           if(response.status===200){
            req.user.cognifit = response.data;
            }
            else{
                return res.status(401).json({ message: 'Already registered' });
            }
        }
        console.log(req.user.cognifit);
        next();
    }
    catch(error){
        console.log(error)
        return res.status(401).json({ message: 'Invalid authentication token' });
    }
};

module.exports=checkCognifitMiddleware
