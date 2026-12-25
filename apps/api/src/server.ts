import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";

import type { ProblemDetails } from "@truthprint/contracts";

import { InMemoryMasterVaultRepository } from "./modules/profile/adapters/in-memory-vault.repo.js";
import { handleProfileRequest } from "./modules/profile/adapters/http.controller.js";
import { MasterVaultService } from "./modules/profile/application/vault.service.js";
import { ApplicationError, toProblemDetails } from "./shared/errors.js";
import { sendJson, sendProblem } from "./shared/http.js";

export type ApiDependencies = {
  vaultService?: MasterVaultService;
};

function setCorsHeaders(request: IncomingMessage, response: ServerResponse): void {
  const allowedOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";

  if (request.headers.origin === allowedOrigin) {
    response.setHeader("access-control-allow-origin", allowedOrigin);
    response.setHeader("access-control-allow-headers", "content-type, if-match, x-truthprint-dev-user-id");
    response.setHeader("access-control-allow-methods", "GET, PUT, OPTIONS");
    response.setHeader("vary", "origin");
  }
}

function unknownErrorProblem(): ProblemDetails {
  return {
    type: "https://truthprint.dev/problems/internal_error",
    title: "Unexpected server error",
    status: 500,
    detail: "The request could not be completed. No resume content was recorded in the error log.",
    code: "internal_error"
  };
}

export function createApiServer(dependencies: ApiDependencies = {}): Server {
  const vaultService = dependencies.vaultService ?? new MasterVaultService(new InMemoryMasterVaultRepository());

  return createServer(async (request, response) => {
    setCorsHeaders(request, response);

    if (request.method === "OPTIONS") {
      response.writeHead(204);
      response.end();
      return;
    }

    try {
      const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);

      if (request.method === "GET" && url.pathname === "/health") {
        sendJson(response, 200, { status: "ok" });
        return;
      }

      const handled = await handleProfileRequest({ request, response, service: vaultService, url });

      if (!handled) {
        throw new ApplicationError({
          code: "route_not_found",
          detail: "The requested API route does not exist.",
          status: 404,
          title: "Route not found"
        });
      }
    } catch (error) {
      if (error instanceof ApplicationError) {
        sendProblem(response, toProblemDetails(error));
        return;
      }

      // Deliberately avoid logging the request body because it may contain resume PII.
      sendProblem(response, unknownErrorProblem());
    }
  });
}
