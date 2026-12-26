import { Router } from "express";
import * as Controller from "../controllers/owner.controller.js"
const ownerrouter=Router();

//Create a new owner
ownerrouter.post("/register",Controller.createOwner)
//Get all owners
ownerrouter.get("/owner",Controller.getallowners)
//get owner 
ownerrouter.get("/:id",Controller.getownerById)
//update owner
ownerrouter.put("/:id",Controller.updateOwner)
//delete owner
ownerrouter.delete("/:id",Controller.deleteOwner)

export default ownerrouter