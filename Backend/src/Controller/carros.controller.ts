//controller
import { type Request, type Response } from "express";
import type { CreateCarros } from "../Types/carros.types.js";
import { carrosService } from '../Services/carro.service.js'

class CarrosController {
    async getAll(req: Request, res: Response) {
        try {
            const carros = await carrosService.getAll()
            return res.json(carros)
        } catch (error) {
            console.error(error);
            return res.json({message: "Erro interno do servidor"})
        }
    }
    async getById(req: Request<{id: string}>, res: Response) {
        try {
            const carros = await carrosService.getById(req.params.id)
            return res.json(carros)
        } catch (error) {
            console.error(error);
            return res.json({message: "Erro interno do servidor"})
        }
    }
    async create(req: Request<CreateCarros>, res: Response) {
        try {
            const carros = await carrosService.create(req.body)
            return res.json(carros)
        } catch (error) {
            console.error(error);
            return res.json({message: "Erro interno do servidor"})
        }
    }
    async update(req: Request<{id: string},CreateCarros> , res: Response) {
        try {
            const carroasAtualizado = await carrosService.update(req.params.id, req.body)
            return res.json(carrosAtualizado)
        } catch (error) {
            console.error(error);
            return res.json({message: "Erro interno do servidor"})
        }
    }
    async delete(req: Request<{id: string}>, res: Response) {
        try {
            const carrosDeletado = await carrosService.delete(req.params.id)
            return res.json(carrosDeletado)
        } catch (error) {
            console.error(error);
            return res.json({message: "Erro interno do servidor"})
        }
    }
}

export const carrosController = new CarrosController