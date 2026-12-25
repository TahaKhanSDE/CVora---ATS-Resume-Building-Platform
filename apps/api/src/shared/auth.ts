import type { IncomingMessage } from "node:http";

import { z } from "zod";

import { ApplicationError } from "./errors.js";

const UserIdSchema = z.string().uuid();
const DEVELOPMENT_USER_ID = "00000000-0000-7000-8000-000000000001";

export type AuthenticatedUser = {
  id: string;
};

/**
 * Deliberately limited development adapter. Production requests are rejected
 * until the identity team supplies an OIDC adapter for this integration point.
 */
export function resolveCurrentUser(request: IncomingMessage): AuthenticatedUser {
  if (process.env.NODE_ENV === "production") {
    throw new ApplicationError({
      code: "identity_not_configured",
      detail: "An OIDC authentication adapter must be configured before this API can serve production traffic.",
      status: 503,
      title: "Authentication unavailable"
    });
  }

  const headerValue = request.headers["x-truthprint-dev-user-id"];
  const candidate = Array.isArray(headerValue) ? headerValue[0] : headerValue;
  const parsed = UserIdSchema.safeParse(candidate ?? DEVELOPMENT_USER_ID);

  if (!parsed.success) {
    throw new ApplicationError({
      code: "invalid_development_user",
      detail: "x-truthprint-dev-user-id must be a UUID when supplied.",
      status: 400,
      title: "Invalid development identity"
    });
  }

  return { id: parsed.data };
}
