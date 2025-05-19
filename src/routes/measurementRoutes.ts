import AppError from "@models/errors/AppError";
import { Router } from "express";
import { authenticateUser } from "@middlewares/authMiddleware";

const router = Router();

// SENSOR LEVEL
router.post(
  "/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements",
  authenticateUser(),
  (req, res, next) => {
    throw new AppError("Method not implemented", 500);
  }
);

router.get(
  "/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements",
  authenticateUser(),
  (req, res, next) => {
    throw new AppError("Method not implemented", 500);
  }
);

router.get(
  "/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/stats",
  authenticateUser(),
  (req, res, next) => {
    throw new AppError("Method not implemented", 500);
  }
);

router.get(
  "/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/outliers",
  authenticateUser(),
  (req, res, next) => {
    throw new AppError("Method not implemented", 500);
  }
);

// NETWORK LEVEL
router.get(
  "/networks/:networkCode/measurements",
  authenticateUser(),
  (req, res, next) => {
    throw new AppError("Method not implemented", 500);
  }
);

router.get(
  "/networks/:networkCode/stats",
  authenticateUser(),
  (req, res, next) => {
    throw new AppError("Method not implemented", 500);
  }
);

router.get(
  "/networks/:networkCode/outliers",
  authenticateUser(),
  (req, res, next) => {
    throw new AppError("Method not implemented", 500);
  }
);

export default router;
