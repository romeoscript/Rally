// app/api/v1/invest/route.ts
import { investmentRoute } from '@/lib/api-security';
import prisma from '@/lib/prisma/client';

export const POST = investmentRoute(async (request, { user, data }) => {
  const { body } = data;
  
  // NO KYC CHECK - just record the commitment
  const investment = await prisma.investment.create({
    data: {
      userId: user.id,
      amount: body.amount,
      walletAddress: body.walletAddress,
      status: 'committed',
      createdAt: new Date(),
    },
  });

  return {
    investmentId: investment.id,
    amount: body.amount,
    status: 'committed',
    message: 'Investment commitment recorded. Sale details coming soon!'
  };
});