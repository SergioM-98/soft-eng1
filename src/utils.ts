import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";
import { BadRequest } from "@models/errors/BadRequestError";
import { isValid, parseISO } from "date-fns";

export function findOrThrowNotFound<T>(
  array: T[],
  predicate: (item: T) => boolean,
  errorMessage: string
): T {
  const item = array.find(predicate);
  if (!item) {
    throw new NotFoundError(errorMessage);
  }
  return item;
}

export function throwConflictIfFound<T>(
  array: T[],
  predicate: (item: T) => boolean,
  errorMessage: string
): void {
  if (array.find(predicate)) {
    throw new ConflictError(errorMessage);
  }
}

// Funzione utils... data ( controlla se è una data valida ) e la converte in UTC
//  e chiamo errore in models error.

export function throwBadRequestIfMissingFields<T>(
  object: T,
  predicate: (item: T) => boolean,
  requiredFields: string[],
): void {

  // Check if any required fields is missing
  const missingFields = requiredFields
    .filter((field) => predicate(object[field]) === false);

  // If any required fields is missing, throw a BadRequest error
  // with a message indicating which fields are missing
  if (missingFields.length > 0) {
    throw new BadRequest(
      missingFields
      .map((field) => `'/body/${field}' must have required property '${field}'`)
      .join(", ")
    );
  }
}

export function parseISODateParamToUTC(param: unknown): Date | undefined {
  if (typeof param !== "string") return undefined;

  const date = parseISO(decodeURIComponent(param));
  return isValid(date) ? new Date(date.getTime()) : undefined;
}

export function parseStringArrayParam(param?: unknown): string[] | undefined {
  if (Array.isArray(param)) {
    return param
      .map((s) => (typeof s === "string" ? s.trim() : ""))
      .join(",")
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s !== "");
  }

  if (typeof param === "string") {
    return param
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s !== "");
  }

  return undefined;
}

export function computeStats(values: number[], start: Date, end: Date) {
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((acc, val) => acc + (val - mean) ** 2, 0) / values.length;
  const stdDev = Math.sqrt(variance);

  return {
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    mean: parseFloat(mean.toFixed(2)),
    variance: parseFloat(variance.toFixed(2)),
    upperThreshold: parseFloat((mean + 2 * stdDev).toFixed(2)),
    lowerThreshold: parseFloat((mean - 2 * stdDev).toFixed(2)),
  };
}

