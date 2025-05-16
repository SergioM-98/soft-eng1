import { Request, Response, RequestHandler } from "express";
import { AppDataSource } from "../database/connection";
import { Measurement } from "../models/dao/Measurement";
import { computeStats, filterOutliers } from "../utils";
import { BadRequest } from "../models/errors/BadRequestError";
import { Between } from "typeorm";

// POST /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements
export const storeMeasurements: RequestHandler = async (req, res) => {
  const { networkCode, gatewayMac, sensorMac } = req.params;
  const body = req.body;

  if (!Array.isArray(body) || body.length === 0) {
    res.status(400).json({
      code: 400,
      name: "BadRequest",
      message: "Request body must be a non-empty array",
    });
    return;
  }

  try {
    const repo = AppDataSource.getRepository(Measurement);
    const measurements = body.map((entry) => ({
      networkCode,
      gatewayMac,
      sensorMacAddress: sensorMac,
      createdAt: entry.createdAt,
      value: entry.value,
      isOutlier: false,
    }));
    await repo.save(measurements);
    res.status(201).json({ message: "Measurements saved" });
  } catch (err) {
    res.status(500).json({
      code: 500,
      name: "InternalServerError",
      message: "Internal server error",
    });
  }
};

// GET /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements
export const getMeasurementsBySensor: RequestHandler = async (req, res, next) => {
  try {
    const { networkCode, gatewayMac, sensorMac } = req.params;
    const { startDate, endDate } = req.query;

    if ((startDate && typeof startDate !== "string") || (endDate && typeof endDate !== "string")) {
      throw new BadRequest("request/query/startDate and endDate must be string in ISO 8601 format");
    }

    const repo = AppDataSource.getRepository(Measurement);
    const where: any = { networkCode, gatewayMac, sensorMacAddress: sensorMac };

    if (startDate && endDate) {
      where.createdAt = Between(startDate, endDate);
    }

    const measurements = await repo.find({ where });
    const values = measurements.map(m => m.value);
    const stats = computeStats(values, startDate as string, endDate as string);

    res.json({
      sensorMacAddress: sensorMac,
      stats,
      measurements,
    });
  } catch (err) {
    next(err);
  }
};

// GET /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/stats
export const getStatsBySensor: RequestHandler = async (req, res, next) => {
  try {
    const { networkCode, gatewayMac, sensorMac } = req.params;
    const { startDate, endDate } = req.query;

    if ((startDate && typeof startDate !== "string") || (endDate && typeof endDate !== "string")) {
      throw new BadRequest("request/query/startDate and endDate must be string in ISO 8601 format");
    }

    const repo = AppDataSource.getRepository(Measurement);
    const where: any = { networkCode, gatewayMac, sensorMacAddress: sensorMac };

    if (startDate && endDate) {
      where.createdAt = Between(startDate, endDate);
    }

    const measurements = await repo.find({ where });
    const values = measurements.map(m => m.value);
    const stats = computeStats(values, startDate as string, endDate as string);

    res.json(stats);
  } catch (err) {
    next(err);
  }
};

// GET /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/outliers
export const getOutliersBySensor: RequestHandler = async (req, res, next) => {
  try {
    const { networkCode, gatewayMac, sensorMac } = req.params;
    const { startDate, endDate } = req.query;

    if ((startDate && typeof startDate !== "string") || (endDate && typeof endDate !== "string")) {
      throw new BadRequest("request/query/startDate and endDate must be string in ISO 8601 format");
    }

    const repo = AppDataSource.getRepository(Measurement);
    const where: any = { networkCode, gatewayMac, sensorMacAddress: sensorMac };

    if (startDate && endDate) {
      where.createdAt = Between(startDate, endDate);
    }

    const measurements = await repo.find({ where });
    const values = measurements.map(m => m.value);
    const stats = computeStats(values, startDate as string, endDate as string);
    const outliers = filterOutliers(measurements, stats);

    res.json({
      sensorMacAddress: sensorMac,
      stats,
      measurements: outliers,
    });
  } catch (err) {
    next(err);
  }
};

// GET /networks/:networkCode/measurements
export const getMeasurementsByNetwork = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { networkCode } = req.params;
  const { sensorMacs, startDate, endDate } = req.query;

  if (!startDate || !endDate || typeof startDate !== "string" || typeof endDate !== "string") {
    res.status(400).json({
      code: "400",
      name: "BadRequest",
      message: "Valid startDate and endDate are required",
    });
    return;
  }

  try {
    const repo = AppDataSource.getRepository(Measurement);

    let query = repo
      .createQueryBuilder("m")
      .where("m.networkCode = :networkCode", { networkCode })
      .andWhere("m.createdAt BETWEEN :start AND :end", { start: startDate, end: endDate });

    if (sensorMacs) {
      const macList = (sensorMacs as string).split(",");
      query = query.andWhere("m.sensorMacAddress IN (:...macList)", { macList });
    }

    const results = await query.getMany();

    const grouped: { [mac: string]: Measurement[] } = {};
    results.forEach((m) => {
      if (!grouped[m.sensorMacAddress]) grouped[m.sensorMacAddress] = [];
      grouped[m.sensorMacAddress].push(m);
    });

    const response = Object.entries(grouped).map(([sensorMacAddress, measures]) => {
      const values = measures.map((m) => m.value);
      const stats = computeStats(values, startDate as string, endDate as string);
      return {
        sensorMacAddress,
        stats,
        measurements: measures.map((m) => ({
          createdAt: m.createdAt,
          value: m.value,
          isOutlier: m.isOutlier,
        })),
      };
    });

    res.status(200).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      code: "500",
      name: "InternalServerError",
      message: "Internal server error",
    });
  }
};

// GET /networks/:networkCode/stats
export const getStatsByNetwork = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { networkCode } = req.params;
  const { sensorMacs, startDate, endDate } = req.query;

  if (!startDate || !endDate || typeof startDate !== "string" || typeof endDate !== "string") {
    res.status(400).json({
      code: "400",
      name: "BadRequest",
      message: "Valid startDate and endDate are required",
    });
    return;
  }

  try {
    const repo = AppDataSource.getRepository(Measurement);

    let query = repo
      .createQueryBuilder("m")
      .where("m.networkCode = :networkCode", { networkCode })
      .andWhere("m.createdAt BETWEEN :start AND :end", { start: startDate, end: endDate });

    if (sensorMacs) {
      const macList = (sensorMacs as string).split(",");
      query = query.andWhere("m.sensorMacAddress IN (:...macList)", { macList });
    }

    const results = await query.getMany();

    const grouped: { [mac: string]: Measurement[] } = {};
    results.forEach((m) => {
      if (!grouped[m.sensorMacAddress]) grouped[m.sensorMacAddress] = [];
      grouped[m.sensorMacAddress].push(m);
    });

    const response = Object.entries(grouped).map(([sensorMacAddress, measures]) => {
      const values = measures.map((m) => m.value);
      const stats = computeStats(values, startDate as string, endDate as string);
      return {
        sensorMacAddress,
        stats,
      };
    });

    res.status(200).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      code: "500",
      name: "InternalServerError",
      message: "Internal server error",
    });
  }
};

// GET /networks/:networkCode/outliers
export const getOutliersByNetwork = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { networkCode } = req.params;
  const { sensorMacs, startDate, endDate } = req.query;

  if (!startDate || !endDate || typeof startDate !== "string" || typeof endDate !== "string") {
    res.status(400).json({
      code: "400",
      name: "BadRequest",
      message: "Valid startDate and endDate are required",
    });
    return;
  }

  try {
    const repo = AppDataSource.getRepository(Measurement);

    let query = repo
      .createQueryBuilder("m")
      .where("m.networkCode = :networkCode", { networkCode })
      .andWhere("m.createdAt BETWEEN :start AND :end", { start: startDate, end: endDate });

    if (sensorMacs) {
      const macList = (sensorMacs as string).split(",");
      query = query.andWhere("m.sensorMacAddress IN (:...macList)", { macList });
    }

    const results = await query.getMany();

    const grouped: { [mac: string]: Measurement[] } = {};
    results.forEach((m) => {
      if (!grouped[m.sensorMacAddress]) grouped[m.sensorMacAddress] = [];
      grouped[m.sensorMacAddress].push(m);
    });

    const response = Object.entries(grouped).map(([sensorMacAddress, measures]) => {
      const values = measures.map((m) => m.value);
      const stats = computeStats(values, startDate as string, endDate as string);

      const outliers = filterOutliers(measures, stats);

      return {
        sensorMacAddress,
        stats,
        measurements: outliers.map((m) => ({
          createdAt: m.createdAt,
          value: m.value,
          isOutlier: true,
        })),
      };
    });

    res.status(200).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      code: "500",
      name: "InternalServerError",
      message: "Internal server error",
    });
  }
};
