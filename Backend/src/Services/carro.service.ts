//service
import { carrosRepository } from "../Repository/carro.repository.js";
import type { CreateCarros } from "../Types/carros.types.js";

class CarrosService {
    async create(dados: CreateCarros) {
        return await carrosRepository.create(dados)
    }
    async getAll() {
        return await carrosRepository.getAll()
    }
    async getById(id:string) {
        return await carrosRepository.getById(id)
    }
    async update(id: string, dados: CreateCarros) {
        return await carrosRepository.update(id, dados)
    }
    async delete(id: string) {
        return await carrosRepository.delete(id)
    }
} 

export const carrosService = new CarrosService