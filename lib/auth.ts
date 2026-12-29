import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";

import { prisma } from "@/lib/db/prisma";

const baseUrl =
  process.env.BETTER_AUTH_URL ??
  process.env.NEXT_PUBLIC_APP_URL ??
  "http://localhost:3000";

const secret = process.env.BETTER_AUTH_SECRET ?? process.env.AUTH_SECRET;

export const auth = betterAuth({
  baseURL: baseUrl,
  secret,
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    autoSignIn: true,
  },
  user: {
    additionalFields: {
      onboardingCompleted: {
        type: "boolean",
        required: false,
        defaultValue: false,
      },
      role: {
        type: "string",
        required: false,
        defaultValue: "USER",
      },
    },
  },
  advanced: {
    database: {
      // Matches @db.Uuid primary keys in prisma/schema.prisma
      generateId: "uuid",
    },
  },
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          // Initialize empty CandidateProfile and FREE Subscription for every new user
          await prisma.candidateProfile.upsert({
            where: { userId: user.id },
            update: {},
            create: {
              userId: user.id,
              fullName: user.name ?? "",
              email: user.email,
              completionScore: 0,
            },
          });

          await prisma.subscription.upsert({
            where: { userId: user.id },
            update: {},
            create: {
              userId: user.id,
              plan: "FREE",
              status: "ACTIVE",
            },
          });
        },
      },
    },
  },
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
