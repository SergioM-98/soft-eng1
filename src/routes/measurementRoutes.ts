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
} from "@controllers/measurementsController";

const router = Router();

// Retrieve measurements for a specific sensor
router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/measurements",
  authenticateUser(),
  async (req, res, next) => {
    try {
      res.status(200).json(await getMeasurementsBySensor(
        req.params.networkCode,
        req.params.gatewayMac,
        req.params.sensorMac,
        req.query.startDate as string,
        req.query.endDate as string
      ));
    } catch (error) {
      next(error);
    }
  }
);

// Store measurements for a sensor (Admin & Operator)
router.post(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/measurements",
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
router.get(CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/stats",
  authenticateUser(),
  async (req, res, next) => {
    try {
      res.status(200).json(await getStatsBySensor(
        req.params.networkCode,
        req.params.gatewayMac,
        req.params.sensorMac,
        req.query.startDate as string,
        req.query.endDate as string
      ));
    } catch (error) {
      next(error);
    }
  }
);

// Get outliers for a sensor
router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/outliers",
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
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/measurements",
  authenticateUser(),
  async (req, res, next) => {
    try {
      const data = await getMeasurementsByNetwork(
        req.params.networkCode,
        req.query.startDate as string,
        req.query.endDate as string,
        req.query.sensorMacs as string[]
      );
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }
);

// Get statistics for a network
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/stats",
  authenticateUser(),
  async (req, res, next) => {
    try {
      const data = await getStatsByNetwork(
        req.params.networkCode,
        req.query.startDate as string,
        req.query.endDate as string,
        req.query.sensorMacs as string[]
      );
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }
);

// Get outliers for a network
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/outliers",
  authenticateUser(),
  async (req, res, next) => {
    try {
      const data = await getOutliersByNetwork(
        req.params.networkCode,
        req.query.startDate as string,
        req.query.endDate as string,
        req.query.sensorMacs as string[]
      );
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }
);

export default router;
