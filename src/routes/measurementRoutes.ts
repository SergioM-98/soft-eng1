import { Router } from "express";
import {
  storeMeasurements,
  getMeasurementsBySensor,
  getStatsBySensor,
  getOutliersBySensor,
  getMeasurementsByNetwork,
  getStatsByNetwork,
  getOutliersByNetwork,
} from "../controllers/measurementController";

const router = Router();

// SENSOR LEVEL
router.post(
  "/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements",
  storeMeasurements
);

router.get(
  "/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements",
  getMeasurementsBySensor
);

router.get(
  "/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/stats",
  getStatsBySensor
);

router.get(
  "/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/outliers",
  getOutliersBySensor
);

// NETWORK LEVEL
router.get(
  "/networks/:networkCode/measurements",
  getMeasurementsByNetwork
);

router.get(
  "/networks/:networkCode/stats",
  getStatsByNetwork
);

router.get(
  "/networks/:networkCode/outliers",
  getOutliersByNetwork
);

export default router;
