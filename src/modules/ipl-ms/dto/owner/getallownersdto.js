import joi from "joi"
import BaseDto from "../../../../common/dto/base.dto.js";

class getallowners extends BaseDto{
    static schema=joi.object({
        page:joi.number().integer().min(1).default(1),
        limit:joi.number().integer().min(1).max(100).default(10)
    })
}

export default getallowners