import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68a6eaa3d501eb4fbc022660", 
  requiresAuth: true // Ensure authentication is required for all operations
});
