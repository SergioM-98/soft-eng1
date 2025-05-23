import {
  initializeTestDataSource,
  closeTestDataSource
} from "@test/setup/test-datasource";
import { UserRepository } from "@repositories/UserRepository";
import { UserType } from "@models/UserType";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { SensorRepository } from "@repositories/SensorRepository";

export const TEST_USERS = {
  admin: { username: "admin", password: "adminpass", type: UserType.Admin },
  operator: {
    username: "operator",
    password: "operatorpass",
    type: UserType.Operator
  },
  viewer: { username: "viewer", password: "viewerpass", type: UserType.Viewer }
};

export const TEST_SENSORS = {
  sensor1: {
    macAddress: "00:00:00:00:00:01",
    name: "Sensor 1",
    description: "Description 1",
    varoabòe: "variable1",
    unit: "unit1",
    gatewayMacAddress: "00:00:00:00:00:04"
  },
  sensor2: {
    macAddress: "00:00:00:00:00:02",
    name: "Sensor 2",
    description: "Description 2",
    varoabòe: "variable2",
    unit: "unit2",
    gatewayMacAddress: "00:00:00:00:00:04"
  },
  sensor3: {
    macAddress: "00:00:00:00:00:03",
    name: "Sensor 3",
    description: "Description 3",
    varoabòe: "variable3",
    unit: "unit3",
    gatewayMacAddress: "00:00:00:00:00:05"
  }
}
export const TEST_GATEWAYS = {
  gateway1: {
    networkCode: "network1",
    macAddress: "00:00:00:00:00:04",
    name: "Gateway 1",
    description: "Description 1"
  },
  gateway2: {
    networkCode: "network1",
    macAddress: "00:00:00:00:00:05",
    name: "Gateway 2",
    description: "Description 2"
  },
  gateway3: {
    networkCode: "network1",
    macAddress: "00:00:00:00:00:06",
    name: "Gateway 3",
    description: "Description 3"
  }
}

export const TEST_NETWORKS = {
  network1: {
    code: "network1",
    name: "Network 1",
    description: "Description 1"
  },
  network2: {
    code: "network2",
    name: "Network 2",
    description: "Description 2"
  },
  network3: {
    code: "network3",
    name: "Network 3",
    description: "Description 3"
  }
};

export async function beforeAllE2e() {
  await initializeTestDataSource();
  const networkRepo = new NetworkRepository();
  await networkRepo.createNetwork(
    TEST_NETWORKS.network1.code,
    TEST_NETWORKS.network1.name,
    TEST_NETWORKS.network1.description
  );
  await networkRepo.createNetwork(
    TEST_NETWORKS.network2.code,
    TEST_NETWORKS.network2.name,
    TEST_NETWORKS.network2.description
  );
  await networkRepo.createNetwork(
    TEST_NETWORKS.network3.code,
    TEST_NETWORKS.network3.name,
    TEST_NETWORKS.network3.description
  );
  const gatewayRepo = new GatewayRepository();
  await gatewayRepo.createGateway(
    TEST_GATEWAYS.gateway1.networkCode,
    TEST_GATEWAYS.gateway1.macAddress,
    TEST_GATEWAYS.gateway1.name,
    TEST_GATEWAYS.gateway1.description
  );
  await gatewayRepo.createGateway(
    TEST_GATEWAYS.gateway2.networkCode,
    TEST_GATEWAYS.gateway2.macAddress,
    TEST_GATEWAYS.gateway2.name,
    TEST_GATEWAYS.gateway2.description
  );
  await gatewayRepo.createGateway(
    TEST_GATEWAYS.gateway3.networkCode,
    TEST_GATEWAYS.gateway3.macAddress,
    TEST_GATEWAYS.gateway3.name,
    TEST_GATEWAYS.gateway3.description
  );
  const sensorRepo = new SensorRepository();
  await sensorRepo.createSensor(
    TEST_SENSORS.sensor1.name,
    TEST_SENSORS.sensor1.macAddress,
    TEST_SENSORS.sensor1.description,
    TEST_SENSORS.sensor1.varoabòe,
    TEST_SENSORS.sensor1.unit,
    TEST_SENSORS.sensor1.gatewayMacAddress
  );
  await sensorRepo.createSensor(
    TEST_SENSORS.sensor2.name,
    TEST_SENSORS.sensor2.macAddress,
    TEST_SENSORS.sensor2.description,
    TEST_SENSORS.sensor2.varoabòe,
    TEST_SENSORS.sensor2.unit,
    TEST_SENSORS.sensor2.gatewayMacAddress
  );
  await sensorRepo.createSensor(
    TEST_SENSORS.sensor3.name,
    TEST_SENSORS.sensor3.macAddress,
    TEST_SENSORS.sensor3.description,
    TEST_SENSORS.sensor3.varoabòe,
    TEST_SENSORS.sensor3.unit,
    TEST_SENSORS.sensor3.gatewayMacAddress
  );
  const userRepo = new UserRepository();
  await userRepo.createUser(
    TEST_USERS.admin.username,
    TEST_USERS.admin.password,
    TEST_USERS.admin.type
  );
  await userRepo.createUser(
    TEST_USERS.operator.username,
    TEST_USERS.operator.password,
    TEST_USERS.operator.type
  );
  await userRepo.createUser(
    TEST_USERS.viewer.username,
    TEST_USERS.viewer.password,
    TEST_USERS.viewer.type
  );
}
export async function afterAllE2e() {
  await closeTestDataSource();
}
