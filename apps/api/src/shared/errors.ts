import type { FieldError, ProblemDetails } from "@truthprint/contracts";
import type { ZodError } from "zod";

export class ApplicationError extends Error {
  public readonly code: string;
  public readonly fieldErrors: FieldError[] | undefined;
  public readonly status: number;
  public readonly title: string;

  public constructor(input: {
    code: string;
    detail: string;
    fieldErrors?: FieldError[];
    status: number;
    title: string;
  }) {
    super(input.detail);
    this.code = input.code;
    this.fieldErrors = input.fieldErrors;
    this.status = input.status;
    this.title = input.title;
  }
}

export function validationError(error: ZodError): ApplicationError {
  return new ApplicationError({
    code: "validation_failed",
    detail: "The request does not match the canonical resume schema.",
    fieldErrors: error.issues.map((issue) => ({
      path: issue.path.length > 0 ? issue.path.join(".") : "body",
      message: issue.message
    })),
    status: 422,
    title: "Validation failed"
  });
}

export function toProblemDetails(error: ApplicationError): ProblemDetails {
  return {
    type: `https://truthprint.dev/problems/${error.code}`,
    title: error.title,
    status: error.status,
    detail: error.message,
    code: error.code,
    ...(error.fieldErrors === undefined ? {} : { errors: error.fieldErrors })
  };
}
