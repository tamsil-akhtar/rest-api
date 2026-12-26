import { Router } from "express";
import * as Controller from "../controllers/owner.controller.js"
import validate from "../../../common/middleware/validate.middleware.js";
import getallowners from "../dto/owner/getallownersdto.js";
import registerOwnerDto from "../dto/owner/owner.dto.js";
import getOwnerDto from "../dto/owner/getowner.dto.js";
import updateOwnerdto from "../dto/owner/updateownerdto.js";

const ownerrouter=Router();
//Create a new owner
ownerrouter.post("/register",validate(registerOwnerDto,"body"),Controller.createOwner)
//Get all owners
ownerrouter.get("/owner",validate(getallowners,"query"),Controller.getallowners)
//get owner 
ownerrouter.get("/:id",validate(getOwnerDto,"params"),Controller.getownerById)
//update owner
ownerrouter.put("/:id",validate(getOwnerDto,"params"),validate(updateOwnerdto,"body"),Controller.updateOwner)
//delete owner
ownerrouter.delete("/:id",validate(getOwnerDto,"params"),Controller.deleteOwner)

export default ownerrouter