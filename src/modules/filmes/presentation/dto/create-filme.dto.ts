import { ApiProperty } from '@nestjs/swagger';

export class CreateFilmeDto {
    @ApiProperty()
    titulo: string;

    @ApiProperty()
    genero: string;

    @ApiProperty()
    ano: number;
}
