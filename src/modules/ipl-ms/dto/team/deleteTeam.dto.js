import joi from "joi"
import BaseDto from "../../../../common/dto/base.dto.js";

class deleteTeamDto extends BaseDto{
    static schema=joi.object({
        id:joi.string().hex().length(24).required()
    })
}

export default deleteTeamDto