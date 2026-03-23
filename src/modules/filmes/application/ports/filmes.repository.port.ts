import { FilmeOrmEntity } from '../../infrastructure/persistence/filme.orm-entity';
import { CreateFilmeDto } from '../../presentation/dto/create-filme.dto';

export interface FilmesRepositoryPort {
    save(dto: CreateFilmeDto): Promise<FilmeOrmEntity>;
    findAll(): Promise<FilmeOrmEntity[]>;
    findById(id: number): Promise<FilmeOrmEntity | null>;
    update(id: number, dto: CreateFilmeDto): Promise<any>;
    delete(id: number): Promise<any>;
}
