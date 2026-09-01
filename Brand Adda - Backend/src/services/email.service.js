const nodemailer = require('nodemailer');
const env = require('../config/env');
const logger = require('../utils/logger');

class EmailService {
  constructor() {
    if (env.EMAIL_HOST && env.EMAIL_USER) {
      this.transporter = nodemailer.createTransport({
        host: env.EMAIL_HOST,
        port: env.EMAIL_PORT,
        auth: {
          user: env.EMAIL_USER,
          pass: env.EMAIL_PASSWORD
        }
      });
    }
  }

  async sendOrderConfirmation(to, orderDetails) {
    if (!this.transporter || env.NODE_ENV === 'test') {
      logger.info(`[Email Service Mock] Order Confirmation Email to ${to} for Order #${orderDetails._id}`);
      return;
    }

    try {
      await this.transporter.sendMail({
        from: env.EMAIL_FROM,
        to,
        subject: `Brand Adda — Order Confirmed #${orderDetails._id}`,
        html: `
          <h2>Thank you for shopping with Brand Adda!</h2>
          <p>Order ID: ${orderDetails._id}</p>
          <p>Total Amount: ₹${orderDetails.totalAmount}</p>
          <p>Status: Confirmed</p>
        `
      });
    } catch (error) {
      logger.error('Failed to send order email:', error.message);
    }
  }
}

module.exports = new EmailService();
