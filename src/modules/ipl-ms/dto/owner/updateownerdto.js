import joi from "joi"
import BaseDto from "../../../../common/dto/base.dto.js";

class updateOwnerdto extends BaseDto{
    static schema=joi.object({
        name:joi.string().trim().min(2).max(20),
        company:joi.string().trim().min(3).max(70)
    }).min(1)
}

export default updateOwnerdto