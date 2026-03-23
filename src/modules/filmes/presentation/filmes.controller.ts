import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { FilmesService } from '../application/filmes.service';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Filmes')
@Controller('filmes')
export class FilmesController {
    constructor(private readonly service: FilmesService) { }

    @Post()
    @ApiOperation({ summary: 'Cadastrar filme' })
    create(@Body() dto: CreateFilmeDto) {
        return this.service.create(dto);
    }

    @Get()
    @ApiOperation({ summary: 'Listar filmes' })
    findAll() {
        return this.service.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar filme por ID' })
    findOne(@Param('id') id: string) {
        return this.service.findOne(Number(id));
    }

    @Put(':id')
    @ApiOperation({ summary: 'Atualizar filme' })
    update(@Param('id') id: string, @Body() dto: CreateFilmeDto) {
        return this.service.update(Number(id), dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Remover filme' })
    remove(@Param('id') id: string) {
        return this.service.remove(Number(id));
    }
}
