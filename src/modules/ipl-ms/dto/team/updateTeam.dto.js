import Joi from "joi";
import BaseDto from "../../../../common/dto/base.dto.js";

class UpdateTeamDto extends BaseDto {
    static schema = Joi.object({
        name: Joi.string().trim().min(3).max(100),
        ownerId: Joi.string().hex().length(24)
    }).min(1);
}

export default UpdateTeamDto;