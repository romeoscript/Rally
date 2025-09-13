import { publicRoute } from '@/lib/api-security';
import { tokenSaleSchemas } from '@/lib/api-security';
import prisma from '@/lib/prisma/client';
import { createSecureRoute } from '@/lib/api-security';

export const POST = createSecureRoute({
  rateLimit: { requests: 5, windowSeconds: 60 },
  validate: { body: tokenSaleSchemas.whitelistApplication }
}, async (request, { data }) => {
  const { body } = data;
  
  // Check if email already whitelisted
  const existing = await prisma.whitelist.findUnique({
    where: { email: body.email },
  });

  if (existing) {
    return {
      message: 'Email already on whitelist',
      status: 'already_registered'
    };
  }

  const whitelist = await prisma.whitelist.create({
    data: {
      ...body,
      status: 'pending',
      createdAt: new Date(),
    },
  });

  return {
    whitelistId: whitelist.id,
    status: 'registered',
    message: 'Successfully added to whitelist. You will be notified when the sale begins.'
  };
});
