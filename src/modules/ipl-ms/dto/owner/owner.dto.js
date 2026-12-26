import joi from "joi"
import BaseDto from "../../../../common/dto/base.dto.js";
class registerOwnerDto extends  BaseDto{
    static schema=joi.object({
        name:joi.string().trim().required().min(2).max(20),
        company:joi.string().trim().required().min(3).max(70)
    })
}

export default registerOwnerDto