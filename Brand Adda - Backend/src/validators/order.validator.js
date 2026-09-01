const { z } = require('zod');

const orderSchema = z.object({
  shippingAddress: z.object({
    name: z.string().min(2, 'Recipient name is required'),
    phone: z.string().min(10, 'Valid phone number is required'),
    street: z.string().min(5, 'Street address is required'),
    city: z.string().min(2, 'City is required'),
    state: z.string().min(2, 'State is required'),
    pincode: z.string().min(6, 'Valid pincode is required'),
    country: z.string().optional()
  }),
  coupon: z.string().optional(),
  paymentMethod: z.enum(['razorpay', 'cod']).optional()
});

module.exports = {
  orderSchema
};
