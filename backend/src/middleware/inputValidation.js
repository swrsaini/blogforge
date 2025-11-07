
export const inputValidation = (schema) => (req,res,next)=>{
    const body = req.body;
    try{
        const result = schema.safeParse(body);
        if(!result.success){
            return res.status(400).json(result);
        } 
        next();
    }
    catch(err){
        console.error('error while input validation', err);
        return res.status(500).json({
            success: false,
            message: 'Server Error during Input Validation',
        })
    }
}