import { CONFIG } from "@config";
import AppError from "@models/errors/AppError";
import { Router } from "express";
import { authenticateUser } from "@middlewares/authMiddleware";
import { UserType } from "@models/UserType";
import {
  storeMeasurements,
  getMeasurementsBySensor,
  getStatsBySensor,
  getOutliersBySensor,
  getMeasurementsByNetwork,
  getStatsByNetwork,
  getOutliersByNetwork
} from "@controllers/measurementController";

const router = Router();

// Get all measurements for a sensor (Any authenticated user)
router.get(
  "/:networkCode/:gatewayMac/:sensorMac/measurements",
  authenticateUser(),
  async (req, res, next) => {
    try {
      const data = await getMeasurementsBySensor(
        req.params.networkCode,
        req.params.gatewayMac,
        req.params.sensorMac,
        req.query.startDate as string,
        req.query.endDate as string
      );
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }
);

// Store measurements for a sensor (Admin & Operator)
router.post(
  "/:networkCode/:gatewayMac/:sensorMac/measurements",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      await storeMeasurements(
        req.params.networkCode,
        req.params.gatewayMac,
        req.params.sensorMac,
        req.body
      );
      res.status(201).send();
    } catch (error) {
      next(error);
    }
  }
);

// Get statistics for a sensor
router.get(
  "/:networkCode/:gatewayMac/:sensorMac/stats",
  authenticateUser(),
  async (req, res, next) => {
    try {
      const data = await getStatsBySensor(
        req.params.networkCode,
        req.params.gatewayMac,
        req.params.sensorMac,
        req.query.startDate as string,
        req.query.endDate as string
      );
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }
);

// Get outliers for a sensor
router.get(
  "/:networkCode/:gatewayMac/:sensorMac/outliers",
  authenticateUser(),
  async (req, res, next) => {
    try {
      const data = await getOutliersBySensor(
        req.params.networkCode,
        req.params.gatewayMac,
        req.params.sensorMac,
        req.query.startDate as string,
        req.query.endDate as string
      );
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }
);

// Get all measurements for a network
router.get(
  "/:networkCode/measurements",
  authenticateUser(),
  async (req, res, next) => {
    try {
      const data = await getMeasurementsByNetwork(
        req.params.networkCode,
        req.query.sensorMacs as string,
        req.query.startDate as string,
        req.query.endDate as string
      );
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }
);

// Get statistics for a network
router.get(
  "/:networkCode/stats",
  authenticateUser(),
  async (req, res, next) => {
    try {
      const data = await getStatsByNetwork(
        req.params.networkCode,
        req.query.sensorMacs as string,
        req.query.startDate as string,
        req.query.endDate as string
      );
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }
);

// Get outliers for a network
router.get(
  "/:networkCode/outliers",
  authenticateUser(),
  async (req, res, next) => {
    try {
      const data = await getOutliersByNetwork(
        req.params.networkCode,
        req.query.sensorMacs as string,
        req.query.startDate as string,
        req.query.endDate as string
      );
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }
);

export default router;
