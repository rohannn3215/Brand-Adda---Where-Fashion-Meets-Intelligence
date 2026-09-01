const { z } = require('zod');

const aiStylistSchema = z.object({
  message: z.string().min(3, 'Message must be at least 3 characters').max(500, 'Message too long'),
  preferences: z.object({
    occasion: z.string().optional(),
    style: z.string().optional(),
    budget: z.number().optional()
  }).optional()
});

const aiSearchSchema = z.object({
  query: z.string().min(2, 'Query must be at least 2 characters').max(300, 'Query too long')
});

module.exports = {
  aiStylistSchema,
  aiSearchSchema
};
