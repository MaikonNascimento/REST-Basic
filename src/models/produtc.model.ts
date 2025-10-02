import {Entity, Model, model, property} from '@loopback/repository';

@model()
export class Produtc extends  Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: true,
  })
  name: string;

  @property({
    type: 'number',
    default: 0,
  })
  cost?: number;

  @property({
    type: 'number',
    required: true,
  })
  price: number;


  constructor(data?: Partial<Produtc>) {
    super(data);
  }
}

export interface ProdutcRelations {
  // describe navigational properties here
}

export type ProdutcWithRelations = Produtc & ProdutcRelations;
