const { z } = require('zod');

const productSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(2, 'Category is required'),
  price: z.number().min(0, 'Price must be non-negative'),
  compareAtPrice: z.number().optional(),
  images: z.array(z.string()).min(1, 'At least one image is required'),
  colors: z.array(z.object({
    name: z.string(),
    hex: z.string().optional()
  })).optional(),
  sizes: z.array(z.string()).min(1, 'At least one size is required'),
  variants: z.array(z.object({
    color: z.string(),
    size: z.string(),
    stock: z.number().min(0)
  })).optional(),
  tags: z.array(z.string()).optional(),
  material: z.string().optional(),
  fit: z.string().optional(),
  occasion: z.array(z.string()).optional(),
  gender: z.enum(['men', 'women', 'unisex']).optional(),
  stock: z.number().min(0).optional(),
  isFeatured: z.boolean().optional(),
  isNewArrival: z.boolean().optional(),
  isBestSeller: z.boolean().optional()
});

module.exports = {
  productSchema
};
