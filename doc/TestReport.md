# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

- [Test Report](#test-report)
- [Contents](#contents)
- [Dependency graph](#dependency-graph)
- [Integration approach](#integration-approach)
- [Tests](#tests)
  - [Service tests table](#service-tests-table)
  - [Gateway tests table](#gateway-tests-table)
  - [Users tests table](#users-tests-table)
  - [Authentication tests table](#authentication-tests-table)
  - [Sensor tests table](#sensor-tests-table)
  - [Network tests table](#network-tests-table)
  - [Measurement tests table](#measurement-tests-table)
- [Coverage](#coverage)
  - [Coverage of FR](#coverage-of-fr)
  - [Coverage white box](#coverage-white-box)

# Dependency graph

  ![Dependency Graph](./images/dependency-graph.png "Dependency Graph")

# Integration approach

<One step will correspond to API testing, or testing unit route.js>

  __Bottom up integration sequence for Gateways:__

    step1: unit (GatewaysRepository),
    
    step2: integration (gatewayController + validationService + mapperService),

    step3: system (gatewayRoutes + gatewayController + GatewayRepository)

  __Bottom up integration sequence for Sensor:__

    step1: unit (SensorRepository), 

    step2: integration (sensorController + validationService + mapperService,)

    step3: API testing (sensorRoutes) 

    step4: system (sensorRoutes + sensorController + SensorRepository)
  
  __Bottom up integration sequence for Users:__

    step1: unit (UserRepository)

    step2: integration (userController + mapperService)

    step3: API testing (userRoutes)

    step4: system (userRoutes + userController + SensorRepository)

  __Bottom up integration sequence for authentication__

    step1: integration (authController + mapperService + authService)

    step2: system (authRoutes + authController)

  __Bottom up integration sequence for Network:__

    step1: unit (NetworkRepository)

    step2: integration (networkController + validationService + mapperService)

    step3: API testing (networkRoutes)

    step4: system (networkRoutes + networkController + NetworkRepository)
  
  __Bottom up integration sequence for Measurements:__

    step1: unit (MeasurementRepository + MeasurementsRepository)

    step2: integration (measurementsController + validationService + mapperService)

    step3: API testing (measurementsRoutes)

    step4: system (measurementsRoutes + measurementsController + MeasurementsRepository + MeasurementRepository)


# Tests

<in the table below list the test cases defined For each test report the object tested, the test level (API, integration, unit) and the technique used to define the test case (BB/ eq partitioning, BB/ boundary, WB/ statement coverage, etc)> <split the table if needed>

## Service tests table

| Test suite name                                                        | Object(s) tested                                 | Test level   | Technique used       |
|-----------------------------------------------------------------------|--------------------------------------------------|--------------|----------------------|
| Auth Service (mock test) | authService | Unit | 3 WB/decision coverage |
| Error Service (mock test) | errorService| Unit | 1 WB/decision coverage|

_*test done just to have a full coverage_


## Gateway tests table

| Test suite name                                                        | Object(s) tested                                 | Test level   | Technique used       |
|-----------------------------------------------------------------------|--------------------------------------------------|--------------|----------------------|
| Gateway Repository (mock test) | GatewayRepository | Unit | 10 test BB/eq partitioning, 32 test BB/boundary |
| Gateway Controller (repository mocked) | gatewayController, validationService, mapperService | Integration | 10 BB/eq partitioning | 
| Gateway Routes e2e (DB in memory) | gatewayRoutes, gatewayController, GatewayRepository | System | 7 test BB/eq partitioning, 14 test BB/boundary |


## Users tests table

| Test suite name                                                        | Object(s) tested                                 | Test level   | Technique used       |
|-----------------------------------------------------------------------|--------------------------------------------------|--------------|----------------------|
| User Repository (mock test) | UserRepository | Unit | 4 test WB/Path coverage, 2 WB/decision coverage |
| User Repository (DB in memory) | UserRepository | Unit | 1 test WB/ path coverage, 2 test WB/ decision coverage|
| User Controller (repository mocked) | userController, mapperService | Integration | 4 test WB/path coverage | 
| User Routes (controller mocked) | userRoutes | Integration | 1 test WB/path coverage, 3 test WB/decision coverage |
| User Routes e2e (DB in memory) | userRoutes, userController, userRepository | System | 4 test BB/eq partitioning, 5 test BB/boundary |

## Authentication tests table

| Test suite name                                                        | Object(s) tested                                 | Test level   | Technique used       |
|-----------------------------------------------------------------------|--------------------------------------------------|--------------|----------------------|
| Authentication Controller | authController, authService, mapperService | Integration | 1 test WB/path coverage, 1 test WB/decision coverage | 
| Authentication Routes e2e (DB in memory) | userRoutes, userController, userRepository | System | 1 test BB/eq partitioning, 2 test BB/boundary |

## Sensor tests table

| Test case name                                                        | Object(s) tested                                 | Test level   | Technique used        |
|-----------------------------------------------------------------------|--------------------------------------------------|--------------|----------------------|
|Sensor Repository (mock test)|sensorRepository|Unit|5 test WB/Path Coverage, 8 test WB/Decision Coverage|
|Sensor Repository (db-in-memory)|sensorRepository|Unit|6 test WB/Path Coverage, 6 test WB/Decision Coverage|
|Sensor Controller (repository mocked)|sensorController, validationService, mapperService|Integration|5 test WB/Path Coverage, 2 test WB/Decision Coverage|
|Sensor Routes (controller mocked)|sensorRoutes|Integration|5 test WB/Path Coverage, 9 test WB/Decision Coverage|
|Sensor Routes e2e (db-in-memory)|sensorRoutes, sensorController, sensorRepository|System|7 test WB/Path Coverage, 12 test WB/Decision Coverage|

## Network tests table

| Test suite name                                   | Object(s) tested                                         | Test level   | Technique used                                 |
|---------------------------------------------------|----------------------------------------------------------|--------------|-----------------------------------------------|
| Network Repository (mock test)                    | NetworkRepository                                        | Unit         | 4 test WB/Path Coverage, 2 test WB/Decision Coverage |
| Network Repository (DB in memory)                 | NetworkRepository                                        | Unit         | 2 test WB/Path Coverage, 2 test WB/Decision Coverage |
| Network Controller (repository mocked)            | networkController, validationService, mapperService      | Integration  | 4 test WB/Path Coverage, 2 test WB/Decision Coverage |
| Network Routes (controller mocked)                | networkRoutes                                            | Integration  | 2 test WB/Path Coverage, 3 test WB/Decision Coverage |
| Network Routes e2e (DB in memory)                 | networkRoutes, networkController, NetworkRepository      | System       | 4 test BB/eq partitioning, 5 test BB/boundary |

## Measurement tests table

| Test case name                              | Object(s) tested                                                   | Test level  | Technique used                                         |
| ------------------------------------------- | ------------------------------------------------------------------ | ----------- | ------------------------------------------------------ |
| Measurement Repository (mock test)          | MeasurementRepository                                              | Unit        | 2 test WB/Path Coverage, 3 test WB/Decision Coverage   |
| Measurements Repository (mock test)         | MeasurementsRepository                                             | Unit        | 4 test WB/Path Coverage, 3 test WB/Decision Coverage   |
| Measurements Controller (repository mocked) | measurementsController, validationService, mapperService           | Integration |        7 testWB/Path Coverage, 8 test WB/Decision Coverage                                               |
| Measurement Routes (controller mocked)     | measurementRoutes                                                 | Integration | 7 test WB/Path Coverage, 22 test WB/Decision Coverage  |
| Measurements Routes e2e (db-in-memory)      | measurementRoutes, measurementsController, MeasurementsRepository, MeasurementRepository | System      | 16 test WB/Path Coverage, 22 test WB/Decision Coverage |
# Coverage

## Coverage of FR

<Report in the following table the coverage of functional requirements and scenarios(from official requirements) >

| Functional Requirement or scenario | Test(s) |
| :--------------------------------: | :-----: |
| **FR1 Authentication**                                                   |         |
| FR1.1 Authenticate user                                                  |    13    |
| **FR2 Manage users**                                                     |         |
| FR2.1 Retrieve all users                                                 |    9    |
| FR2.2 Create a new user                                                  |    7    |
| FR2.3 Retrieve a specific user                                           |    6    |
| FR2.4 Delete a specific user                                             |    4    |
| **FR3 Manage networks**                                                  |         |
| FR3.1 Retrieve all networks                                              |    8    |
| FR3.2 Create a new network                                               |    14   |
| FR3.3 Retrieve a specific network                                        |    6    |
| FR3.4 Update a network                                                   |    8    |
| FR3.5 Delete a specific network                                          |    6    |
| **FR4 Manage gateways**                                                  |         |
| FR4.1 Retrieve all gateways of a network                                 |    9    |
| FR4.2 Create a new gateway for a network                                 |    16   |
| FR4.3 Retrieve a specific gateway                                        |    14   |
| FR4.4 Update a gateway                                                   |    20   |
| FR4.5 Delete a specific gateway                                          |    14   |
| **FR5 Manage sensors**                                                   |         |
| FR5.1 Retrieve all sensors of a gateway                                  |    9     |
| FR5.2 Create a new sensor for a gateway                                  |     16    |
| FR5.3 Retrieve a specific sensor                                         |    11     |
| FR5.4 Update a sensor                                                    |    15     |
| FR5.5 Delete a specific sensor                                           |    8     |
| **FR6 Manage measurements**                                              |         |
| FR6.1 Retrieve measurements for a set of sensors of a specific network |  14      |
| FR6.2 Retrieve statistics for a set of sensors of a specific network   |     10    |
| FR6.3 Retrieve outliers for a set of sensors of a specific network     |      9   |
| FR6.4 Store measurements for a specific sensor                           |   22     |
| FR6.5 Retrieve measurements for a specific sensor                        |    14    |
| FR6.6 Retrieve statistics for a specific sensor                          |    14    |
| FR6.7 Retrieve outliers for a specific sensor                            |      13   |

there are more test than in this table, because some are used to have a better coverage, but don't have FR associated to it

## Coverage white box

Report here the screenshot of coverage values obtained with jest-- coverage
