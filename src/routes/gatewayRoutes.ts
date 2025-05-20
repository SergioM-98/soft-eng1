import AppError from "@models/errors/AppError";
import { Router } from "express";
import { get } from "http";
import { getAllGateways, createGateway, deleteGateway, getGatewayByMacAddress, updateGateway } from "@controllers/gatewayController";
import { authenticateUser } from "@middlewares/authMiddleware";
import { UserType } from "@models/UserType";
import { GatewayFromJSON } from "@models/dto/Gateway";

const router = Router({ mergeParams: true });

// Get all gateways (Any authenticated user)
router.get("", authenticateUser([]),async (req, res, next) => {
  try {
    const networkCode = req.params.networkCode;
    res.status(200).json(await getAllGateways(networkCode));
  } catch (error) {
    next(error);
  }
});

// Get a specific gateway (Any authenticated user)
router.get("/:gatewayMac", authenticateUser([]) ,async (req, res, next) => {
  try {
    res.status(200).json(await getGatewayByMacAddress(req.params.networkCode,req.params.gatewayMac));
  } catch (error) {
    next(error);
  }
});

// Create a new gateway (Admin & Operator)
router.post("", authenticateUser([UserType.Admin, UserType.Operator]), async (req, res, next) => {
  try {
    const networkCode = req.params.networkCode;
    await createGateway(networkCode, GatewayFromJSON(req.body));
    res.status(201).send();
  } catch (error) {
    next(error);
  }
});

// Update a gateway (Admin & Operator)
router.patch("/:gatewayMac", authenticateUser([UserType.Admin, UserType.Operator]) ,async (req, res, next) => {
  try {

    await updateGateway(req.params.networkCode,req.params.gatewayMac,GatewayFromJSON(req.body));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Delete a gateway (Admin & Operator)
router.delete("/:gatewayMac", authenticateUser([UserType.Admin, UserType.Operator]), async(req, res, next) => {
  try {
    await deleteGateway(req.params.networkCode,req.params.gatewayMac);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
