import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FilmesController } from './presentation/filmes.controller';
import { FilmesService, FILMES_REPOSITORY_PORT } from './application/filmes.service';
import { FilmeOrmEntity } from './infrastructure/persistence/filme.orm-entity';
import { FilmesTypeOrmRepository } from './infrastructure/persistence/typeorm/filmes.typeorm.repository';

@Module({
    imports: [TypeOrmModule.forFeature([FilmeOrmEntity])],
    controllers: [FilmesController],
    providers: [
        FilmesService,
        {
            provide: FILMES_REPOSITORY_PORT,
            useClass: FilmesTypeOrmRepository,
        },
    ],
})
export class FilmesModule { }
