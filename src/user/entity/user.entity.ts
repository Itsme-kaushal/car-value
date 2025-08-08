import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity() // This decorator marks the class as a table in the database
export class User {
  @PrimaryGeneratedColumn('increment') // Auto-incrementing primary key
  id: number;

  @Column() // Define a column in the table
  name: string;

  @Column()
  email: string;

  @Column()
  password: string;
  
}
