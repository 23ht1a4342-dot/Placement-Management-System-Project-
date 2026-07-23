import jwt from "jsonwebtoken";

//Read authorization headers 
export const auth =(req,res,next)=>{
    try{
    //headers sent by react will in req.headers
    const authHeader = req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({
            success:false,
            message:"Access Denied"
        })
    }
    //Extract the token 
    const token = authHeader.split(" ")[1];

    //Bearer:"szruhzdfxdtyhfdnjutdehtdcuyejumydyudyu"
    
    //verifying the jwt token
    const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
    );
    //verifies signature
    //Expiry
    //secret key 

    //store the user information
    req.user = decoded 
    //Next passes the control to next middleware
    //or the controller
    next()
}catch(error){
    return res.status(401).json({
        success:false,
        message:"Invalid Expired Token"
    });
}
};
