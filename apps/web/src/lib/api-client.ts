import { ProblemDetailsSchema, ProfileSnapshotSchema, type ProblemDetails, type ProfileSnapshot } from "@truthprint/contracts";
import type { z } from "zod";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001";

export class ApiClientError extends Error {
  public readonly problem: ProblemDetails;

  public constructor(problem: ProblemDetails) {
    super(problem.detail ?? problem.title);
    this.name = "ApiClientError";
    this.problem = problem;
  }
}

type ProfileResponse = {
  etag: string | undefined;
  snapshot: ProfileSnapshot;
};

async function readResponse<TSchema extends z.ZodTypeAny>(response: Response, schema: TSchema): Promise<z.output<TSchema>> {
  const body: unknown = await response.json().catch(() => undefined);

  if (!response.ok) {
    const parsedProblem = ProblemDetailsSchema.safeParse(body);
    throw new ApiClientError(
      parsedProblem.success
        ? parsedProblem.data
        : {
            type: "https://truthprint.dev/problems/invalid_api_response",
            title: "Unexpected API response",
            status: response.status,
            detail: "The server returned an invalid error response.",
            code: "invalid_api_response"
          }
    );
  }

  return schema.parse(body);
}

export async function getProfile(signal?: AbortSignal): Promise<ProfileResponse> {
  const response = await fetch(`${apiBaseUrl}/v1/profile`, {
    cache: "no-store",
    headers: { accept: "application/json" },
    ...(signal === undefined ? {} : { signal })
  });

  return {
    etag: response.headers.get("etag") ?? undefined,
    snapshot: await readResponse(response, ProfileSnapshotSchema)
  };
}

export async function putProfile(input: { data: ProfileSnapshot["data"]; etag: string | undefined }): Promise<ProfileResponse> {
  const response = await fetch(`${apiBaseUrl}/v1/profile`, {
    body: JSON.stringify(input.data),
    cache: "no-store",
    headers: {
      "content-type": "application/json",
      ...(input.etag === undefined ? {} : { "if-match": input.etag })
    },
    method: "PUT"
  });

  return {
    etag: response.headers.get("etag") ?? undefined,
    snapshot: await readResponse(response, ProfileSnapshotSchema)
  };
}
