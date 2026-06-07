import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { db } from "./db";
import { nextCookies } from "better-auth/next-js";
import { sendVerificationEmail } from "./send-verification-email";
import { admin, twoFactor } from "better-auth/plugins";
import { sendOTPEmail } from "./send-otp-email";
import { sendResetPasswordEmail } from "./send-reset-password-email";
import { ac,roles } from "./permissions";

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,

    sendResetPassword: async ({ user, url }) => {
      void sendResetPasswordEmail({
        to: user.email,
        subject: "Reset your password",
        url,
      });
    },
  },

  rateLimit: {
    enabled: true,
    window: 20,
    max: 2,
    customRules: {
      "/sign-in/email": {
        window: 20,
        max: 2,
      },
      "/sign-up/email": {
        window: 20,
        max: 2,
      },
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendVerificationEmail({
        to: process.env.EMAIL_TO!,
        verificationURL: url,
        userName: user.name,
      });
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      prompt: "select_account",
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },

  plugins: [
    admin({
      ac,
      roles,
      defaultRole: "user",
      adminRoles: ["admin", "superadmin"],
    }),
    nextCookies(),
    twoFactor({
      skipVerificationOnEnable: true,
      totpOptions: {
        disable: true,
      },
      otpOptions: {
        async sendOTP({ otp }) {
          await sendOTPEmail({ to: process.env.EMAIL_TO!, otp });
        },
      },
    }),
  ],
});
