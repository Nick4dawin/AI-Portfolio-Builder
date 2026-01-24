import Razorpay from 'razorpay'

// Initialize Razorpay client
// These keys should be in your .env.local file
export const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || '',
    key_secret: process.env.RAZORPAY_KEY_SECRET || '',
})
