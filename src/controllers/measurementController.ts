import { Request, Response, NextFunction } from "express";
import { MeasurementsRepository } from "@repositories/MeasurementsRepository";
import { computeStats, filterOutliers } from "@utils";
import { mapMeasurementDAOToDTO } from "@services/mapperService";
import { BadRequest } from "../models/errors/BadRequestError";

export async function storeMeasurements(req: Request, res: Response, next: NextFunction) {
  const { networkCode, gatewayMac, sensorMac } = req.params;
  const body = req.body;
  const repo = new MeasurementsRepository();

  if (!Array.isArray(body) || body.length === 0) {
    return res.status(400).json({
      code: 400,
      name: "BadRequest",
      message: "Request body must be a non-empty array",
    });
  }

  try {
    await repo.saveMeasurements(networkCode, gatewayMac, sensorMac, body);
    res.status(201).json({ message: "Measurements saved" });
  } catch (err) {
    next(err);
  }
}

export async function getMeasurementsBySensor(req: Request, res: Response, next: NextFunction) {
  const repo = new MeasurementsRepository();
  try {
    const { networkCode, gatewayMac, sensorMac } = req.params;
    const { startDate, endDate } = req.query;

    if ((startDate && typeof startDate !== "string") || (endDate && typeof endDate !== "string")) {
      throw new BadRequest("request/query/startDate and endDate must be string in ISO 8601 format");
    }

    const measurements = await repo.findMeasurementsBySensor(
      networkCode,
      gatewayMac,
      sensorMac,
      startDate as string,
      endDate as string
    );
    const values = measurements.map(m => m.value);
    const stats = computeStats(values, startDate as string, endDate as string);

    res.json({
      sensorMacAddress: sensorMac,
      stats,
      measurements: measurements.map(mapMeasurementDAOToDTO),
    });
  } catch (err) {
    next(err);
  }
}

export async function getStatsBySensor(req: Request, res: Response, next: NextFunction) {
  const repo = new MeasurementsRepository();
  try {
    const { networkCode, gatewayMac, sensorMac } = req.params;
    const { startDate, endDate } = req.query;

    if ((startDate && typeof startDate !== "string") || (endDate && typeof endDate !== "string")) {
      throw new BadRequest("request/query/startDate and endDate must be string in ISO 8601 format");
    }

    const measurements = await repo.findMeasurementsBySensor(
      networkCode,
      gatewayMac,
      sensorMac,
      startDate as string,
      endDate as string
    );
    const values = measurements.map(m => m.value);
    const stats = computeStats(values, startDate as string, endDate as string);

    res.json(stats);
  } catch (err) {
    next(err);
  }
}

export async function getOutliersBySensor(req: Request, res: Response, next: NextFunction) {
  const repo = new MeasurementsRepository();
  try {
    const { networkCode, gatewayMac, sensorMac } = req.params;
    const { startDate, endDate } = req.query;

    if ((startDate && typeof startDate !== "string") || (endDate && typeof endDate !== "string")) {
      throw new BadRequest("request/query/startDate and endDate must be string in ISO 8601 format");
    }

    const measurements = await repo.findMeasurementsBySensor(
      networkCode,
      gatewayMac,
      sensorMac,
      startDate as string,
      endDate as string
    );
    const values = measurements.map(m => m.value);
    const stats = computeStats(values, startDate as string, endDate as string);
    const outliers = filterOutliers(measurements, stats);

    res.json({
      sensorMacAddress: sensorMac,
      stats,
      measurements: outliers.map(mapMeasurementDAOToDTO),
    });
  } catch (err) {
    next(err);
  }
}

export async function getMeasurementsByNetwork(req: Request, res: Response, next: NextFunction) {
  const repo = new MeasurementsRepository();
  const { networkCode } = req.params;
  const { sensorMacs, startDate, endDate } = req.query;

  if (!startDate || !endDate || typeof startDate !== "string" || typeof endDate !== "string") {
    return res.status(400).json({
      code: "400",
      name: "BadRequest",
      message: "Valid startDate and endDate are required",
    });
  }

  try {
    const results = await repo.findMeasurementsByNetwork(
      networkCode,
      sensorMacs as string,
      startDate as string,
      endDate as string
    );

    const grouped: { [mac: string]: any[] } = {};
    results.forEach((m) => {
      if (!grouped[m.sensorMacAddress]) grouped[m.sensorMacAddress] = [];
      grouped[m.sensorMacAddress].push(m);
    });

    const response = Object.entries(grouped).map(([sensorMacAddress, measures]) => {
      const values = measures.map((m: any) => m.value);
      const stats = computeStats(values, startDate as string, endDate as string);
      return {
        sensorMacAddress,
        stats,
        measurements: measures.map(mapMeasurementDAOToDTO),
      };
    });

    res.status(200).json(response);
  } catch (err) {
    next(err);
  }
}

export async function getStatsByNetwork(req: Request, res: Response, next: NextFunction) {
  const repo = new MeasurementsRepository();
  const { networkCode } = req.params;
  const { sensorMacs, startDate, endDate } = req.query;

  if (!startDate || !endDate || typeof startDate !== "string" || typeof endDate !== "string") {
    return res.status(400).json({
      code: "400",
      name: "BadRequest",
      message: "Valid startDate and endDate are required",
    });
  }

  try {
    const results = await repo.findMeasurementsByNetwork(
      networkCode,
      sensorMacs as string,
      startDate as string,
      endDate as string
    );

    const grouped: { [mac: string]: any[] } = {};
    results.forEach((m) => {
      if (!grouped[m.sensorMacAddress]) grouped[m.sensorMacAddress] = [];
      grouped[m.sensorMacAddress].push(m);
    });

    const response = Object.entries(grouped).map(([sensorMacAddress, measures]) => {
      const values = measures.map((m: any) => m.value);
      const stats = computeStats(values, startDate as string, endDate as string);
      return {
        sensorMacAddress,
        stats,
      };
    });

    res.status(200).json(response);
  } catch (err) {
    next(err);
  }
}

export async function getOutliersByNetwork(req: Request, res: Response, next: NextFunction) {
  const repo = new MeasurementsRepository();
  const { networkCode } = req.params;
  const { sensorMacs, startDate, endDate } = req.query;

  if (!startDate || !endDate || typeof startDate !== "string" || typeof endDate !== "string") {
    return res.status(400).json({
      code: "400",
      name: "BadRequest",
      message: "Valid startDate and endDate are required",
    });
  }

  try {
    const results = await repo.findMeasurementsByNetwork(
      networkCode,
      sensorMacs as string,
      startDate as string,
      endDate as string
    );

    const grouped: { [mac: string]: any[] } = {};
    results.forEach((m) => {
      if (!grouped[m.sensorMacAddress]) grouped[m.sensorMacAddress] = [];
      grouped[m.sensorMacAddress].push(m);
    });

    const response = Object.entries(grouped).map(([sensorMacAddress, measures]) => {
      const values = measures.map((m: any) => m.value);
      const stats = computeStats(values, startDate as string, endDate as string);
      const outliers = filterOutliers(measures, stats);
      return {
        sensorMacAddress,
        stats,
        measurements: outliers.map(mapMeasurementDAOToDTO),
      };
    });

    res.status(200).json(response);
  } catch (err) {
    next(err);
  }
}