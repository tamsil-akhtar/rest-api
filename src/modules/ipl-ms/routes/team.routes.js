import { Router } from "express";
import * as TeamController from "../controllers/team.controller.js"
import validate from "../../../common/middleware/validate.middleware.js"
import RegisterTeamDto from "../dto/team/registerteam.dto.js";
import getTeamDto from "../dto/team/getTeam.dto.js";
import UpdateTeamDto from "../dto/team/updateTeam.dto.js";
import deleteTeamDto from "../dto/team/deleteTeam.dto.js";
const teamRouter=Router()

teamRouter.post("/register",validate(RegisterTeamDto,"body"),TeamController.createTeam)
teamRouter.get("/teams",TeamController.getTeams)
teamRouter.get("/:id",validate(getTeamDto,"params"),TeamController.getTeam)
teamRouter.put("/:id",validate(getTeamDto,"params"),validate(UpdateTeamDto,"body"),TeamController.updateTeam)
teamRouter.delete("/:id",validate(deleteTeamDto,"params"),TeamController.deleteTeam)

export default teamRouter