import Joi from "joi";
import BaseDto from "../../../../common/dto/base.dto.js";

class RegisterTeamDto extends BaseDto {
    static schema = Joi.object({
        name: Joi.string().trim().min(3).max(20).required(),
        ownerId: Joi.string().hex().length(24).required()
    });
}

export default RegisterTeamDto;