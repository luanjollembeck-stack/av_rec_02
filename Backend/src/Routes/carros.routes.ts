//routes
import { Router } from "express";
import { carrosController } from "../Controller/carros.controller.js";

export const carrosRouter = Router()

carrosRouter.post("/", carrosController.create)
carrosRouter.get("/", carrosController.getAll)
carrosRouter.get("/:id", carrosController.getById)
carrosRouter.patch("/:id", carrosController.update)
carrosRouter.delete("/:id", carrosController.delete)