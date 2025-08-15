import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from './kv_store.tsx';

const app = new Hono();

// CORS configuration
app.use('*', cors({
  origin: ['*'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Industries configuration
const INDUSTRIES = [
  { id: 'health-insurance', name: 'Health Insurance' },
  { id: 'ecommerce', name: 'eCommerce' },
  { id: 'social-media', name: 'Social Media' },
  { id: 'cities', name: 'Smart Cities' },
  { id: 'search-engines', name: 'Search Engines' },
  { id: 'computer-hardware', name: 'Computer Hardware' }
];

// Initialize industry counters if they don't exist
async function initializeCounters() {
  try {
    for (const industry of INDUSTRIES) {
      const existing = await kv.get(`industry_count_${industry.id}`);
      if (existing === null) {
        await kv.set(`industry_count_${industry.id}`, '0');
        console.log(`Initialized counter for ${industry.name}`);
      }
    }
  } catch (error) {
    console.log(`Error initializing counters: ${error}`);
  }
}

// Initialize counters on startup
initializeCounters();

// Get all industry signup counts
app.get('/make-server-fd345a44/industries', async (c) => {
  try {
    const counts = await Promise.all(
      INDUSTRIES.map(async (industry) => {
        const count = await kv.get(`industry_count_${industry.id}`);
        return {
          id: industry.id,
          name: industry.name,
          signups: parseInt(count || '0', 10)
        };
      })
    );

    return c.json({ industries: counts });
  } catch (error) {
    console.log(`Error fetching industry counts: ${error}`);
    return c.json({ error: 'Failed to fetch industry counts' }, 500);
  }
});

// Sign up for an industry
app.post('/make-server-fd345a44/signup', async (c) => {
  try {
    const { email, industry } = await c.req.json();

    if (!email || !industry) {
      return c.json({ error: 'Email and industry are required' }, 400);
    }

    // Validate industry
    const validIndustry = INDUSTRIES.find(ind => ind.id === industry);
    if (!validIndustry) {
      return c.json({ error: 'Invalid industry' }, 400);
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return c.json({ error: 'Invalid email format' }, 400);
    }

    // Check if user already signed up for this industry
    const existingSignup = await kv.get(`signup_${email}_${industry}`);
    if (existingSignup) {
      return c.json(
        { error: `You've already signed up to support ${validIndustry.name}` }, 
        409
      );
    }

    // Store the signup
    const signupData = {
      email,
      industry,
      industryName: validIndustry.name,
      timestamp: new Date().toISOString()
    };

    await kv.set(`signup_${email}_${industry}`, JSON.stringify(signupData));

    // Increment industry counter
    const currentCount = await kv.get(`industry_count_${industry}`);
    const newCount = parseInt(currentCount || '0', 10) + 1;
    await kv.set(`industry_count_${industry}`, newCount.toString());

    console.log(`New signup: ${email} for ${validIndustry.name}. Total: ${newCount}`);

    return c.json({ 
      success: true, 
      message: `Thank you for supporting ${validIndustry.name}!`,
      newCount 
    });

  } catch (error) {
    console.log(`Error processing signup: ${error}`);
    return c.json({ error: 'Failed to process signup' }, 500);
  }
});

// Get user's signups
app.get('/make-server-fd345a44/user-signups/:email', async (c) => {
  try {
    const email = c.req.param('email');
    
    if (!email) {
      return c.json({ error: 'Email is required' }, 400);
    }

    const signups = [];
    for (const industry of INDUSTRIES) {
      const signup = await kv.get(`signup_${email}_${industry.id}`);
      if (signup) {
        signups.push(JSON.parse(signup));
      }
    }

    return c.json({ signups });
  } catch (error) {
    console.log(`Error fetching user signups: ${error}`);
    return c.json({ error: 'Failed to fetch user signups' }, 500);
  }
});

// Health check
app.get('/make-server-fd345a44/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);