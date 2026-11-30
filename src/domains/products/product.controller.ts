import {
  Body,
  ConflictException,
  Controller,
  Delete,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Post,
  Version,
} from '@nestjs/common';

import { RecordInUseException } from '@/shared/exceptions/record-in-use.exception';
import { RecordNotFoundException } from '@/shared/exceptions/record-not-found.exception';
import { ZodValidationPipe } from '@/shared/pipes/zod-validation.pipe';

import {
  createProductSchema,
  type CreateProductDTO,
} from './dtos/input/create-product.dto';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
  constructor(private readonly service: ProductService) {}

  @Post()
  @Version('1')
  public async createOrder(
    @Body(new ZodValidationPipe(createProductSchema)) body: CreateProductDTO,
  ) {
    try {
      const record = await this.service.create(body);

      return {
        details: record,
        message: 'Product created successfully',
      };
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException({
        error: {
          details: error as Error,
        },
      });
    }
  }

  @Delete(':id')
  @Version('1')
  public async deleteProduct(@Param('id') id: string) {
    try {
      const record = await this.service.delete(id);

      return {
        details: record,
        message: 'Product deleted successfully',
      };
    } catch (error) {
      if (error instanceof RecordNotFoundException) {
        throw new NotFoundException(error.message);
      }

      if (error instanceof RecordInUseException) {
        throw new ConflictException(error.message);
      }

      throw new InternalServerErrorException({
        error: {
          details: error as Error,
        },
      });
    }
  }
}
