//repository
import { db } from "../Database/knex.js"
import type { CreateCarros } from '../Types/carros.types.js'

class CarrosRepository {
    async getAll(){
        const carros = await db('carros').select('*').returning('*')
        return carros
    }
    async getById(id: string){
        const [carros] = await db('carros').where({ id }).select('*').returning('*')
        return carros
    }
    async update(id: string, dados: CreateCarros){
        const [carrosAtualizado] = await db('carros').where({ id }).update(dados).returning('*')
        return carrosAtualizado
    }
    async create(dados: CreateCarros){
        const [carros] = await db('carros').insert(dados).returning('*')
        return carros
    }
     async delete(id: string){
        const [carrosDeletado] = await db('carros').where({id}).delete().returning('*')
        return {
            carro_Deletado: {
                status: 'ok',
                message: 'carro deletado',
                carrosDeletado
            }
        }
    }
}

export const carrosRepository = new CarrosRepository