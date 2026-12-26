import joi from "joi"
import BaseDto from "../../../../common/dto/base.dto.js";

class getOwnerDto extends BaseDto{
    static getOwnerDto=joi.object({
        id:joi.string().hex().length(44).required()
    });
}

export default getOwnerDto