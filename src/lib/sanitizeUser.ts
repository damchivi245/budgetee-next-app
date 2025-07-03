import { User } from "@clerk/nextjs/server";

export const sanitizeUser = (user: User | null) => {
  if (!user) return null;

  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.emailAddresses?.[0]?.emailAddress,
    imageUrl: user.imageUrl,
    fullName: user.fullName,
    lastActiveAt: user.lastActiveAt,
    lastSignInAt: user.lastSignInAt,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};
