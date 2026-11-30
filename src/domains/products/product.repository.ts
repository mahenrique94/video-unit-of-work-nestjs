import { randomUUID } from 'node:crypto';

import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@/shared/infrastructure/database/prisma.service';

import { UpdateProductDTO } from './dtos/input/update-product.dto';
import { Product } from './product';
import { RecordInUseException } from '@/shared/exceptions/record-in-use.exception';
import { RecordNotFoundException } from '@/shared/exceptions/record-not-found.exception';

@Injectable()
export class ProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  public async persist(input: Product) {
    const record = await this.prisma.instance().product.create({
      data: {
        id: input.id,
        name: input.name,
        price: input.price,
        quantity: input.quantity,
      },
    });

    return Product.restore(record);
  }

  public async get(id: string) {
    const record = await this.prisma.instance().product.findFirst({
      where: {
        id,
      },
    });

    if (!record) {
      throw new RecordNotFoundException(`Product with id ${id} not found`);
    }

    return Product.restore(record);
  }

  public async update(id: string, input: UpdateProductDTO) {
    try {
      const record = await this.prisma.instance().product.update({
        where: {
          id,
        },
        data: {
          id: randomUUID(),
          name: input.name,
          price: input.price,
        },
      });

      return Product.restore(record);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new RecordNotFoundException(`Product with id ${id} not found`);
      }

      throw error;
    }
  }

  public async delete(id: string) {
    try {
      const record = await this.prisma.instance().product.delete({
        where: {
          id,
        },
      });

      return Product.restore(record);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new RecordNotFoundException(`Product with id ${id} not found`);
      }

      if (this.isForeignKeyViolation(error)) {
        throw new RecordInUseException(
          `Product with id ${id} is in use by one or more orders`,
        );
      }

      throw error;
    }
  }

  private isForeignKeyViolation(error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return error.code === 'P2003';
    }

    // Newer PostgreSQL versions report ON DELETE RESTRICT violations as 23001
    // instead of 23503. Prisma doesn't map 23001 to P2003, so it's only
    // available in the error message.
    return (
      error instanceof Prisma.PrismaClientUnknownRequestError &&
      error.message.includes('code: "23001"')
    );
  }
}
