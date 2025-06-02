import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";
import { BadRequest } from "@models/errors/BadRequestError";
import { isValid, parseISO } from "date-fns";
import { MeasurementDAO } from "./models/dao/MeasurementDAO";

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
//  e chiamo errore 400 che sta in utils.ts // se mi da undefined e se le date sono inserite in modo sequenziale
export function  throwBadRequestIfInvalidDate(
  start?: string,
  end?: string,
): void {
  if (start !== undefined) {
    const startDate = parseISO(decodeURIComponent(start));
  }
  if (end !== undefined) {
    const endDate = parseISO(decodeURIComponent(end));
    }
  }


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
  if (missingFields.length > 0 || object["macAddress"] === "") {
    object["macAddress"] === "" && missingFields.unshift("macAddress");
    throw new BadRequest(
      missingFields
      .map((field) => `'/body/${field}' must have required property '${field}'`)
      .join(", ")
    );
  }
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

/**
 * Calcola media, varianza, soglie e restituisce oggetto stats.
 * startDate e endDate devono essere già stringhe ISO valide.
 */
export function computeStats(
  values: number[],
  startDate: string,
  endDate: string
) {
  // Ensure dates are in ISO UTC format
  const startDateUtc = startDate ? new Date(decodeURIComponent(startDate)).toISOString() : startDate;
  const endDateUtc = endDate ? new Date(decodeURIComponent(endDate)).toISOString() : endDate;

  if (!values.length) {
    return {
      startDate: startDateUtc,
      endDate: endDateUtc,
      mean: 0,
      variance: 0,
      upperThreshold: 0,
      lowerThreshold: 0,
    };
  }
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance =
    values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) /
    values.length;
  const stdDev = Math.sqrt(variance);

  return {
    startDate: startDateUtc,
    endDate: endDateUtc,
    mean: parseFloat(mean.toFixed(2)),
    variance: parseFloat(variance.toFixed(2)),
    upperThreshold: parseFloat((mean + 2 * stdDev).toFixed(2)),
    lowerThreshold: parseFloat((mean - 2 * stdDev).toFixed(2)),
  };
}


/// Restituisce true se la misurazione è un outlier rispetto alle soglie.
export function isOutlier(
  measurement: MeasurementDAO,
  stats: { upperThreshold: number; lowerThreshold: number }
){
  return (
    measurement.value > stats.upperThreshold ||
    measurement.value < stats.lowerThreshold
  );
}

