// lib/prisma/client.ts - DEBUG VERSION
import { PrismaClient } from '@prisma/client';

// Only run on server side
if (typeof window !== 'undefined') {
  throw new Error('Prisma client should only be used on the server side');
}

console.log('🔧 Creating Prisma client...');

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let prisma: PrismaClient;

try {
  if (process.env.NODE_ENV === 'production') {
    console.log('🔧 Production mode: Creating new Prisma client');
    prisma = new PrismaClient();
  } else {
    console.log('🔧 Development mode: Using global Prisma client');
    if (!globalForPrisma.prisma) {
      console.log('🔧 Creating new global Prisma client');
      globalForPrisma.prisma = new PrismaClient({
        log: ['error', 'warn'], // Add logging for debugging
      });
    }
    prisma = globalForPrisma.prisma;
  }
  
  console.log('✅ Prisma client created successfully');
  
  // Test the connection
  prisma.$connect()
    .then(() => console.log('✅ Prisma database connection successful'))
    .catch((error) => console.error('❌ Prisma database connection failed:', error));
    
} catch (error) {
  console.error('❌ Prisma client creation failed:', error);
  throw error;
}

export default prisma;