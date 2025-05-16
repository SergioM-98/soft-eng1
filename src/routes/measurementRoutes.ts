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
import { CONFIG } from "../config/config";

const router = Router();

// SENSOR ROUTES
router.post(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/measurements",
  storeMeasurements
);

router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/measurements",
  getMeasurementsBySensor
);

router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/stats",
  getStatsBySensor
);

router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/outliers",
  getOutliersBySensor
);

// NETWORK ROUTES
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/measurements",
  getMeasurementsByNetwork
);

router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/stats",
  getStatsByNetwork
);

router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/outliers",
  getOutliersByNetwork
);

export default router;
