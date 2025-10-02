import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MysqlDataSource} from '../datasources';
import { Produtc, ProdutcRelations} from '../models';

export class ProdutcRepository extends DefaultCrudRepository<
  Produtc,
  typeof Produtc.prototype.id,
  ProdutcRelations
> {
  constructor(
    @inject('datasources.mysql') dataSource: MysqlDataSource,
  ) {
    super(Produtc, dataSource);
  }
}
