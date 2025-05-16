import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../database/connection";
import { Measurement } from "../models/dao/Measurement";
import { Measurements } from "../models/dao/Measurements";
import { parseISO, isValid } from "date-fns";
import { Between } from "typeorm";
import { computeStats } from "../utils";

// POST /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements
export const storeMeasurements = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { networkCode, gatewayMac, sensorMac } = req.params;
  const body = req.body;

  if (!body || !body.stats || !Array.isArray(body.measurements)) {
    res.status(400).json({
      code: "400",
      name: "BadRequest",
      message: "Body must contain stats and measurements array",
    });
    return;
  }

  try {
    const measurementRepo = AppDataSource.getRepository(Measurement);
    const statsRepo = AppDataSource.getRepository(Measurements);

    const { stats, measurements } = body;

    // Salva stats
    const statsEntity = statsRepo.create({
      sensorMacAddress: body.sensorMacAddress,
      ...stats,
    });
    await statsRepo.save(statsEntity);

    // Salva misurazioni
    const measurementEntities = measurements.map((entry: any) => {
      const date = parseISO(entry.createdAt);

      if (!isValid(date) || typeof entry.value !== "number") {
        throw new Error("Invalid measurement format");
      }

      return measurementRepo.create({
        networkCode,
        gatewayMac,
        sensorMac,
        createdAt: date,
        value: entry.value,
        isOutlier: entry.isOutlier ?? false,
      });
    });

    await measurementRepo.save(measurementEntities);

    res.status(201).json({ message: "Measurements and stats saved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      code: "500",
      name: "InternalServerError",
      message: "Internal server error",
    });
  }
};

// GET /sensors/:sensorMac/measurements
export const getMeasurementsBySensor = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { sensorMac } = req.params;
  const { startDate, endDate } = req.query;

  const start = new Date(startDate as string);
  const end = new Date(endDate as string);

  if (!startDate || !endDate || isNaN(start.getTime()) || isNaN(end.getTime())) {
    res.status(400).json({
      code: "400",
      name: "BadRequest",
      message: "startDate and endDate are required",
    });
    return;
  }

  try {
    const repo = AppDataSource.getRepository(Measurement);
    const data = await repo.find({
      where: {
        sensorMac,
        createdAt: Between(start, end),
      },
    });

    const values = data.map((m) => m.value);
    const stats = computeStats(values, start, end);

    res.status(200).json({
      sensorMacAddress: sensorMac,
      stats,
      measurements: data.map((m) => ({
        createdAt: m.createdAt.toISOString(),
        value: m.value,
        isOutlier: m.isOutlier,
      })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      code: "500",
      name: "InternalServerError",
      message: "Internal server error",
    });
  }
};

// GET /sensors/:sensorMac/stats
export const getStatsBySensor = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { sensorMac } = req.params;
  const { startDate, endDate } = req.query;

  const start = new Date(startDate as string);
  const end = new Date(endDate as string);

  if (!startDate || !endDate || isNaN(start.getTime()) || isNaN(end.getTime())) {
    res.status(400).json({
      code: "400",
      name: "BadRequest",
      message: "Valid startDate and endDate are required",
    });
    return;
  }

  try {
    const repo = AppDataSource.getRepository(Measurement);
    const data = await repo.find({
      where: {
        sensorMac,
        createdAt: Between(start, end),
      },
    });

    const values = data.map((m) => m.value);
    const stats = computeStats(values, start, end);

    res.status(200).json(stats);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      code: "500",
      name: "InternalServerError",
      message: "Internal server error",
    });
  }
};

// GET /sensors/:sensorMac/outliers
export const getOutliersBySensor = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { sensorMac } = req.params;
  const { startDate, endDate } = req.query;

  const start = new Date(startDate as string);
  const end = new Date(endDate as string);

  if (!startDate || !endDate || isNaN(start.getTime()) || isNaN(end.getTime())) {
    res.status(400).json({
      code: "400",
      name: "BadRequest",
      message: "Valid startDate and endDate are required",
    });
    return;
  }

  try {
    const repo = AppDataSource.getRepository(Measurement);
    const all = await repo.find({
      where: {
        sensorMac,
        createdAt: Between(start, end),
      },
    });

    const values = all.map((m) => m.value);
    const stats = computeStats(values, start, end);

    const outliers = all.filter(
      (m) => m.value > stats.upperThreshold || m.value < stats.lowerThreshold
    );

    res.status(200).json({
      sensorMacAddress: sensorMac,
      stats,
      measurements: outliers.map((m) => ({
        createdAt: m.createdAt.toISOString(),
        value: m.value,
        isOutlier: true,
      })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      code: "500",
      name: "InternalServerError",
      message: "Internal server error",
    });
  }
};

// GET /networks/:networkCode/measurements
export const getMeasurementsByNetwork = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { networkCode } = req.params;
  const { sensorMacs, startDate, endDate } = req.query;

  const start = new Date(startDate as string);
  const end = new Date(endDate as string);

  if (!startDate || !endDate || isNaN(start.getTime()) || isNaN(end.getTime())) {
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
      .andWhere("m.createdAt BETWEEN :start AND :end", { start, end });

    if (sensorMacs) {
      const macList = (sensorMacs as string).split(",");
      query = query.andWhere("m.sensorMac IN (:...macList)", { macList });
    }

    const results = await query.getMany();

    const grouped: { [mac: string]: Measurement[] } = {};
    results.forEach((m) => {
      if (!grouped[m.sensorMac]) grouped[m.sensorMac] = [];
      grouped[m.sensorMac].push(m);
    });

    const response = Object.entries(grouped).map(([sensorMac, measures]) => {
      const values = measures.map((m) => m.value);
      const stats = computeStats(values, start, end);
      return {
        sensorMacAddress: sensorMac,
        stats,
        measurements: measures.map((m) => ({
          createdAt: m.createdAt.toISOString(),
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

  const start = new Date(startDate as string);
  const end = new Date(endDate as string);

  if (!startDate || !endDate || isNaN(start.getTime()) || isNaN(end.getTime())) {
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
      .andWhere("m.createdAt BETWEEN :start AND :end", { start, end });

    if (sensorMacs) {
      const macList = (sensorMacs as string).split(",");
      query = query.andWhere("m.sensorMac IN (:...macList)", { macList });
    }

    const results = await query.getMany();

    const grouped: { [mac: string]: Measurement[] } = {};
    results.forEach((m) => {
      if (!grouped[m.sensorMac]) grouped[m.sensorMac] = [];
      grouped[m.sensorMac].push(m);
    });

    const response = Object.entries(grouped).map(([sensorMac, measures]) => {
      const values = measures.map((m) => m.value);
      const stats = computeStats(values, start, end);
      return {
        sensorMac,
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

  const start = new Date(startDate as string);
  const end = new Date(endDate as string);

  if (!startDate || !endDate || isNaN(start.getTime()) || isNaN(end.getTime())) {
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
      .andWhere("m.createdAt BETWEEN :start AND :end", { start, end });

    if (sensorMacs) {
      const macList = (sensorMacs as string).split(",");
      query = query.andWhere("m.sensorMac IN (:...macList)", { macList });
    }

    const results = await query.getMany();

    const grouped: { [mac: string]: Measurement[] } = {};
    results.forEach((m) => {
      if (!grouped[m.sensorMac]) grouped[m.sensorMac] = [];
      grouped[m.sensorMac].push(m);
    });

    const response = Object.entries(grouped).map(([sensorMac, measures]) => {
      const values = measures.map((m) => m.value);
      const stats = computeStats(values, start, end);

      const outliers = measures.filter(
        (m) => m.value > stats.upperThreshold || m.value < stats.lowerThreshold
      );

      return {
        sensorMac,
        stats,
        measurements: outliers.map((m) => ({
          createdAt: m.createdAt.toISOString(),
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
