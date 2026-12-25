import type { IncomingMessage, ServerResponse } from "node:http";

import type { ProblemDetails } from "@truthprint/contracts";

import { ApplicationError } from "./errors.js";

const MAX_JSON_BODY_BYTES = 1_048_576;

export async function readJsonBody(request: IncomingMessage): Promise<unknown> {
  const declaredLength = Number(request.headers["content-length"] ?? 0);

  if (declaredLength > MAX_JSON_BODY_BYTES) {
    throw new ApplicationError({
      code: "payload_too_large",
      detail: "The request body exceeds the 1 MiB profile limit.",
      status: 413,
      title: "Payload too large"
    });
  }

  const chunks: Buffer[] = [];
  let receivedBytes = 0;

  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    receivedBytes += buffer.length;

    if (receivedBytes > MAX_JSON_BODY_BYTES) {
      throw new ApplicationError({
        code: "payload_too_large",
        detail: "The request body exceeds the 1 MiB profile limit.",
        status: 413,
        title: "Payload too large"
      });
    }

    chunks.push(buffer);
  }

  const rawBody = Buffer.concat(chunks).toString("utf8");

  if (rawBody.length === 0) {
    throw new ApplicationError({
      code: "invalid_json",
      detail: "A JSON request body is required.",
      status: 400,
      title: "Invalid request body"
    });
  }

  try {
    return JSON.parse(rawBody) as unknown;
  } catch {
    throw new ApplicationError({
      code: "invalid_json",
      detail: "The request body must contain valid JSON.",
      status: 400,
      title: "Invalid request body"
    });
  }
}

export function sendJson(response: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}): void {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    ...headers
  });
  response.end(JSON.stringify(body));
}

export function sendProblem(response: ServerResponse, body: ProblemDetails): void {
  response.writeHead(body.status, {
    "content-type": "application/problem+json; charset=utf-8",
    "cache-control": "no-store"
  });
  response.end(JSON.stringify(body));
}
