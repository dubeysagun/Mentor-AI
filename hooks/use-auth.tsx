// hooks/use-auth.ts
export const useAuth = () => {
  // Your authentication logic here
  return {
    has: async ({ plan }: { plan: string }) => {
      // Example stub for subscription check
      // Replace with real logic
      return true;
    }
  };
};
