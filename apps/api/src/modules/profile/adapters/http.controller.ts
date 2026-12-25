import type { IncomingMessage, ServerResponse } from "node:http";

import { resolveCurrentUser } from "../../../shared/auth.js";
import { ApplicationError } from "../../../shared/errors.js";
import { readJsonBody, sendJson } from "../../../shared/http.js";
import { formatProfileEtag } from "../domain/master-vault.js";
import type { MasterVaultService } from "../application/vault.service.js";

export async function handleProfileRequest(input: {
  request: IncomingMessage;
  response: ServerResponse;
  service: MasterVaultService;
  url: URL;
}): Promise<boolean> {
  if (input.url.pathname !== "/v1/profile") {
    return false;
  }

  const user = resolveCurrentUser(input.request);

  if (input.request.method === "GET") {
    const profile = await input.service.getProfile(user.id);

    if (profile === undefined) {
      throw new ApplicationError({
        code: "profile_not_found",
        detail: "Create your Master Vault before requesting it.",
        status: 404,
        title: "Master Vault not found"
      });
    }

    sendJson(input.response, 200, profile, { etag: formatProfileEtag(profile.version) });
    return true;
  }

  if (input.request.method === "PUT") {
    const data = await readJsonBody(input.request);
    const ifMatch = input.request.headers["if-match"];
    const header = Array.isArray(ifMatch) ? ifMatch[0] : ifMatch;
    const result = await input.service.replaceProfile({ data, ifMatch: header, userId: user.id });

    sendJson(input.response, 200, result.snapshot, { etag: result.etag });
    return true;
  }

  throw new ApplicationError({
    code: "method_not_allowed",
    detail: "Only GET and PUT are available for /v1/profile.",
    status: 405,
    title: "Method not allowed"
  });
}
