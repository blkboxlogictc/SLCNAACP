# Stripe Payment Integration Setup

This document provides instructions for setting up Stripe payment processing for the NAACP Saint Lucie County Branch membership application.

## Overview

The membership application has been updated to include:
- Removed solicitor's name and campaign fields
- Made unit affiliation and current membership number optional
- Replaced payment section with payment options page
- Integrated Stripe payment processing framework

## Files Created/Modified

### New Files:
- `client/src/pages/payment-options.tsx` - Payment selection page
- `client/src/pages/payment-success.tsx` - Payment confirmation page  
- `client/src/lib/stripe.ts` - Stripe integration utilities

### Modified Files:
- `client/src/pages/membership-application.tsx` - Removed payment section, updated form validation
- `client/src/App.tsx` - Added new routes for payment pages

## Stripe Setup Instructions

### 1. Create Stripe Account
1. Go to https://stripe.com and create an account
2. Complete account verification
3. Get your API keys from the Stripe Dashboard

### 2. Environment Variables
Create a `.env` file in the project root and add:
```
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
```

### 3. Create Stripe Products and Prices
In your Stripe Dashboard, create products for each membership type:

#### Regular Annual Membership:
- Regular Adult (Ages 21 & older) - $30
- Youth with Crisis Magazine (Ages 20 & under) - $15  
- Youth without Crisis Magazine (Ages 17 & under) - $10
- Annual Corporate - $5,000

#### Lifetime Membership:
- Junior Life (minimum annual installment) - $25
- Bronze Life (minimum annual installment) - $50
- Silver Life (minimum annual installment) - $75
- Gold Life (minimum installment) - $150
- Diamond Life (minimum installment) - $250

### 4. Update Price IDs
In `client/src/lib/stripe.ts`, replace the placeholder `stripePriceId` values with your actual Stripe Price IDs from step 3.

### 5. Backend Integration
Create a backend endpoint to handle Stripe checkout sessions:

```typescript
// server/routes/stripe.ts (example)
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

export async function createCheckoutSession(req: Request, res: Response) {
  try {
    const { priceId, membershipData, membershipType } = req.body;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${req.headers.origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/payment-options`,
      customer_email: membershipData.emailAddress,
      metadata: {
        membershipType,
        firstName: membershipData.firstName,
        lastName: membershipData.lastName,
        // Add other relevant metadata
      },
    });

    res.json({ id: session.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
```

### 6. Webhook Setup
Set up webhooks to handle successful payments:

1. In Stripe Dashboard, go to Webhooks
2. Add endpoint: `https://yourdomain.com/webhook/stripe`
3. Select events: `checkout.session.completed`
4. Handle the webhook to process membership data

### 7. Production Deployment
1. Replace test API keys with live keys
2. Update webhook endpoints
3. Test payment flow thoroughly

## Testing

### Test Cards (Stripe Test Mode):
- Success: 4242 4242 4242 4242
- Decline: 4000 0000 0000 0002
- Requires Authentication: 4000 0025 0000 3155

## Current Implementation Status

✅ **Completed:**
- Membership form updated (removed solicitor/campaign fields)
- Unit affiliation and membership number made optional
- Payment options page created
- Stripe integration framework implemented
- Success page created
- Routing updated

🔄 **Ready for Configuration:**
- Stripe API keys need to be added
- Price IDs need to be updated
- Backend checkout endpoint needs implementation
- Webhook handler needs implementation

## Support

For Stripe-specific questions, refer to:
- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Checkout Guide](https://stripe.com/docs/payments/checkout)
- [Stripe Webhooks Guide](https://stripe.com/docs/webhooks)