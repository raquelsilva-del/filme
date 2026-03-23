import { Injectable, Inject } from '@nestjs/common';
import type { FilmesRepositoryPort } from './ports/filmes.repository.port';
import { CreateFilmeDto } from '../presentation/dto/create-filme.dto';

// Use a token for dependency injection
export const FILMES_REPOSITORY_PORT = 'FILMES_REPOSITORY_PORT';

@Injectable()
export class FilmesService {
    constructor(
        @Inject(FILMES_REPOSITORY_PORT)
        private readonly repository: FilmesRepositoryPort,
    ) { }

    create(dto: CreateFilmeDto) {
        return this.repository.save(dto);
    }

    findAll() {
        return this.repository.findAll();
    }

    findOne(id: number) {
        return this.repository.findById(id);
    }

    update(id: number, dto: CreateFilmeDto) {
        return this.repository.update(id, dto);
    }

    remove(id: number) {
        return this.repository.delete(id);
    }
}
