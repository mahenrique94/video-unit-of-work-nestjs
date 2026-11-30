import { z } from 'zod';

export const updateProductSchema = z.object({
  name: z.string().min(2).max(255).optional(),
  price: z.number().min(0.01).optional(),
});

export type UpdateProductDTO = z.infer<typeof updateProductSchema>;
