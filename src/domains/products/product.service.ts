import { Injectable } from '@nestjs/common';

import { CreateProductDTO } from './dtos/input/create-product.dto';
import { UpdateProductDTO } from './dtos/input/update-product.dto';
import { ProductRepository } from './product.repository';
import { Product } from './product';

@Injectable()
export class ProductService {
  constructor(private readonly repository: ProductRepository) {}

  public async create(input: CreateProductDTO) {
    const record = await this.repository.persist(
      Product.create({
        name: input.name,
        price: input.price,
      }),
    );

    return record;
  }

  public async update(id: string, input: UpdateProductDTO) {
    return await this.repository.update(id, input);
  }

  public async delete(id: string) {
    return await this.repository.delete(id);
  }
}
