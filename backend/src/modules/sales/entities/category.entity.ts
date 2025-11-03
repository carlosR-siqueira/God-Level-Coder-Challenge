// src/modules/categories/entities/category.entity.ts

import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity('categories')
export class Category {
    @PrimaryGeneratedColumn()
    id: number;

    @Column ()
    name: string;

    @Column ('text', { nullable: true })
    description: string;        

    @Column ({default: true })
    active: boolean;    

}