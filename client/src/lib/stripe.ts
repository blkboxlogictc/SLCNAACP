import { loadStripe } from '@stripe/stripe-js';

// This will be your Stripe publishable key - replace with actual key when available
// Using a fake but valid-format key as fallback to prevent crashes
const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_51234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789';

// Initialize Stripe
let stripePromise: ReturnType<typeof loadStripe>;

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(stripePublishableKey);
  }
  return stripePromise;
};

// Membership price mapping for Stripe
export const membershipPrices = {
  'regular-adult': { 
    amount: 30, 
    description: 'Regular Adult (Ages 21 & older)',
    stripePriceId: 'price_YOUR_STRIPE_PRICE_ID_HERE' // Replace with actual Stripe Price ID
  },
  'youth-with-crisis': { 
    amount: 15, 
    description: 'Youth with Crisis Magazine (Ages 20 & under)',
    stripePriceId: 'price_YOUR_STRIPE_PRICE_ID_HERE'
  },
  'youth-without-crisis': { 
    amount: 10, 
    description: 'Youth without Crisis Magazine (Ages 17 & under)',
    stripePriceId: 'price_YOUR_STRIPE_PRICE_ID_HERE'
  },
  'annual-corporate': { 
    amount: 5000, 
    description: 'Annual Corporate',
    stripePriceId: 'price_YOUR_STRIPE_PRICE_ID_HERE'
  },
  'junior-life': { 
    amount: 25, 
    description: 'Junior Life (minimum annual installment)',
    stripePriceId: 'price_YOUR_STRIPE_PRICE_ID_HERE'
  },
  'bronze-life': { 
    amount: 50, 
    description: 'Bronze Life (minimum annual installment)',
    stripePriceId: 'price_YOUR_STRIPE_PRICE_ID_HERE'
  },
  'silver-life': { 
    amount: 75, 
    description: 'Silver Life (minimum annual installment)',
    stripePriceId: 'price_YOUR_STRIPE_PRICE_ID_HERE'
  },
  'gold-life': { 
    amount: 150, 
    description: 'Gold Life (minimum installment)',
    stripePriceId: 'price_YOUR_STRIPE_PRICE_ID_HERE'
  },
  'diamond-life': { 
    amount: 250, 
    description: 'Diamond Life (minimum installment)',
    stripePriceId: 'price_YOUR_STRIPE_PRICE_ID_HERE'
  }
};

export interface MembershipData {
  title: string;
  firstName: string;
  middleInitial: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  unitAffiliation: string;
  currentMembershipNo: string;
  phoneNo: string;
  emailAddress: string;
  registeredVoter: string;
  membershipType: string;
  dateOfBirth: string;
}

// Function to redirect to Stripe Checkout
export const redirectToStripeCheckout = async (membershipType: string, membershipData: MembershipData) => {
  const stripe = await getStripe();
  
  if (!stripe) {
    throw new Error('Stripe failed to initialize');
  }

  const priceInfo = membershipPrices[membershipType as keyof typeof membershipPrices];
  
  if (!priceInfo) {
    throw new Error('Invalid membership type');
  }

  // In a production environment, you would call your backend API to create a checkout session
  // For now, we'll use a placeholder that shows the intended flow
  
  try {
    // This would typically be a call to your backend API
    // const response = await fetch('/api/create-checkout-session', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     priceId: priceInfo.stripePriceId,
    //     membershipData: membershipData,
    //     membershipType: membershipType
    //   }),
    // });
    
    // const session = await response.json();
    
    // const result = await stripe.redirectToCheckout({
    //   sessionId: session.id,
    // });
    
    // For demonstration purposes, we'll show an alert with the integration details
    alert(`
Stripe Integration Ready!

When you have your Stripe API keys:
1. Replace VITE_STRIPE_PUBLISHABLE_KEY in environment variables
2. Replace stripePriceId values in /client/src/lib/stripe.ts
3. Create backend endpoint at /api/create-checkout-session
4. Uncomment the actual Stripe checkout code in this function

Current setup:
- Membership: ${priceInfo.description}
- Amount: $${priceInfo.amount}
- Customer: ${membershipData.firstName} ${membershipData.lastName}
- Email: ${membershipData.emailAddress}

This would redirect to Stripe Checkout for payment processing.
    `);
    
    // Simulate successful payment for demo
    // In production, this would be handled by Stripe webhooks
    // window.location.href = '/payment-success';
    
  } catch (error) {
    console.error('Error redirecting to checkout:', error);
    throw error;
  }
};