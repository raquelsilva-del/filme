import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FilmeOrmEntity } from '../filme.orm-entity';
import { FilmesRepositoryPort } from '../../../application/ports/filmes.repository.port';
import { CreateFilmeDto } from '../../../presentation/dto/create-filme.dto';

@Injectable()
export class FilmesTypeOrmRepository implements FilmesRepositoryPort {
    constructor(
        @InjectRepository(FilmeOrmEntity)
        private readonly repository: Repository<FilmeOrmEntity>,
    ) {}

    async save(dto: CreateFilmeDto): Promise<FilmeOrmEntity> {
        const filme = this.repository.create(dto);
        return this.repository.save(filme);
    }

    async findAll(): Promise<FilmeOrmEntity[]> {
        return this.repository.find();
    }

    async findById(id: number): Promise<FilmeOrmEntity | null> {
        return this.repository.findOneBy({ id });
    }

    async update(id: number, dto: CreateFilmeDto): Promise<any> {
        return this.repository.update(id, dto);
    }

    async delete(id: number): Promise<any> {
        return this.repository.delete(id);
    }
}
