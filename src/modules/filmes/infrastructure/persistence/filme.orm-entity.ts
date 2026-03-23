import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('filme') // Explicitly naming the table is a good practice, but we'll stick to 'filme' or just @Entity() as it was
export class FilmeOrmEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    titulo: string;

    @Column()
    genero: string;

    @Column()
    ano: number;
}
