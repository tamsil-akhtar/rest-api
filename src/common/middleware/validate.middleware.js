import ApiError from "../utils/api.error.js";

const validate=(DtoClass,source="body") =>{
    return (req,res,next)=>{
        const {errors,value}=DtoClass.validate(req[source])
        if(errors)
            throw ApiError.badRequest(errors.join(";"))
        req.body=value
        next()
    }
}

export default validate