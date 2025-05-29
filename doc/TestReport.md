# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

- [Test Report](#test-report)
- [Contents](#contents)
- [Dependency graph](#dependency-graph)
- [Integration approach](#integration-approach)
- [Tests](#tests)
  - [Gateway tests table](#gateway-tests-table)
  - [Users tests table](#users-tests-table)
  - [Authentication tests table](#authentication-tests-table)
- [Coverage](#coverage)
  - [Coverage of FR](#coverage-of-fr)
  - [Coverage white box](#coverage-white-box)

# Dependency graph

     <report the here the dependency graph of EzElectronics>

# Integration approach

    <Write here the integration sequence you adopted, in general terms (top down, bottom up, mixed) and as sequence

    (ex: step1: unit A, step 2: unit A+B, step 3: unit A+B+C, etc)>

    <Some steps may correspond to unit testing (ex step1 in ex above)>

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


# Tests

<in the table below list the test cases defined For each test report the object tested, the test level (API, integration, unit) and the technique used to define the test case (BB/ eq partitioning, BB/ boundary, WB/ statement coverage, etc)> <split the table if needed>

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
| User Repository (DB in memory) | UserRepository | Unit | 6 test WB/ path coverage, 7 test WB/ decision coverage|
| User Controller (repository mocked) | userController, authService, mapperService | Integration | 4 test WB/path coverage | 
| User Routes (controller mocked) | userRoutes | Integration | 1 test WB/path coverage, 3 test WB/decision coverage |
| User Routes e2e (DB in memory) | userRoutes, userController, userRepository | System | 4 test BB/eq partitioning, 5 test BB/boundary |

## Authentication tests table

| Test suite name                                                        | Object(s) tested                                 | Test level   | Technique used       |
|-----------------------------------------------------------------------|--------------------------------------------------|--------------|----------------------|
| Authentication Controller | authController, authService, mapperService | Integration | 1 test WB/path coverage, 1 test WB/decision coverage | 
| Authentication Routes e2e (DB in memory) | userRoutes, userController, userRepository | System | 1 test BB/eq partitioning, 2 test BB/boundary |

| **Sensor Repository (mock)**                                            |                                 |              |                                                   |
| create a new sensor                                        | SensorRepository (mock) | Unit         | WB/Path Coverage     |
| create sensor: BadRequestError                             | SensorRepository (mock) | Unit         | WB/Decision Coverage |
| create sensor: ConflictError                               | SensorRepository (mock) | Unit         | WB/Decision Coverage |
| should return all sensors for a gateway                    | SensorRepository (mock)| Unit         | WB/Path Coverage     |
| should return a sensor by MAC address                      | SensorRepository (mock) | Unit   | WB/Path Coverage     |
| should throw NotFoundError when sensor does not exist      | SensorRepository (mock) | Unit   | WB/Decision Coverage |
| should handle multiple sensors with same MAC but different gateways | SensorRepository (mock) | Unit   | WB/Decision Coverage |
| should update sensor properties                        | SensorRepository (mock) | Unit         | WB/Path Coverage     |
| should throw NotFoundError when updating a non-existent sensor | SensorRepository (mock) | Unit         | WB/Decision Coverage |
| should throw ConflictError when new MAC address already exists | SensorRepository (mock) | Unit         | WB/Decision Coverage |
| should keep original values when empty strings are provided | SensorRepository (mock) | Unit         | WB/Decision Coverage |
| should delete a sensor                                     | SensorRepository (mock) | Unit         | WB/Path Coverage     |
| should throw NotFoundError when deleting a non-existent sensor | SensorRepository (mock) | Unit         | WB/Decision Coverage |
| **Sensor Repository (db-test)**                                            |                                 |               |                                 |
| should create a new sensor                                 | SensorRepository (db-test) | Unit   | WB/Path Coverage                |
| should throw ConflictError if sensor already exists        | SensorRepository (db-test) | Unit   | WB/Decision Coverage            |
| should throw BadRequestError if required fields are missing| SensorRepository (db-test) | Unit   | WB/Decision Coverage            |
| should get a sensor by MAC address                         | SensorRepository (db-test) | Unit   | WB/Path Coverage                |
| should throw NotFoundError if sensor does not exist        | SensorRepository (db-test) | Unit   | WB/Decision Coverage            |
| should get all sensors for a gateway                       | SensorRepository (db-test)| Unit   | WB/Path Coverage                |
| should return an empty array if no sensors exist           | SensorRepository (db-test)| Unit   | WB/Path Coverage                |
| should update sensor properties                                     | SensorRepository (db-test) | Unit   | WB/Path Coverage                |
| should throw NotFoundError if sensor does not exist        | SensorRepository (db-test) | Unit   | WB/Decision Coverage            |
| should throw ConflictError if new MAC address already exists | SensorRepository (db-test) | Unit   | WB/Decision Coverage            |
| should keep the original properties if not updated         | SensorRepository (db-test) | Unit   | WB/Decision Coverage            |
| should delete a sensor                                     | SensorRepository (db-test) | Unit   | WB/Path Coverage                |
| **Sensor Controller + validationService + mapperService** |  |  | |
| createSensor - should create a sensor                   | sensorController + validationService + mapperService| Integration  | WB/Statement Coverage  |
| createSensor - should throw NotFound error if network does not exist | sensorController + validationService + mapperService| Integration  | WB/Decision Coverage   |
| createSensor - should throw NotFound error if gateway does not exist | sensorController + validationService + mapperService| Integration  | WB/Decision Coverage   |
| getAllSensors - should get all sensors                  | sensorController + validationService + mapperService| Integration  | WB/Statement Coverage  |
| getSensor - should get a specific sensor                | sensorController + validationService + mapperService| Integration  | WB/Statement Coverage  |
| sensorUpdate - should update a sensor                   | sensorController + validationService + mapperService| Integration  | WB/Statement Coverage  |
| deleteSensor - should delete a sensor via controller    | sensorController + validationService + mapperService| Integration  | WB/Statement Coverage  |
| **Sensor Routes**                                                 |  |  |         |
| `GET` - should return all sensors                                     | sensorRoutes  | API        | WB/Statement Coverage  |
| `GET` - should return NotFoundError if the gateway macAddress not exists | sensorRoutes  | API        | WB/Decision Coverage   |
| `POST` - should create a sensor                                       | sensorRoutes  | API        | WB/Statement Coverage  |
| `POST` - should return InsufficientRightsError for viewers users        | sensorRoutes  | API        | WB/Decision Coverage   |
| `POST` - should return ConflictError if the sensor already exists       | sensorRoutes  | API        | WB/Decision Coverage   |
| `GET` - should return a sensor                                        | sensorRoutes  | API        | WB/Statement Coverage  |
| `GET` - should return NotFoundError if the sensor macAddress not exists | sensorRoutes  | API        | WB/Decision Coverage   |
| `PATCH` - should update a sensor                                      | sensorRoutes  | API        | WB/Statement Coverage  |
| `PATCH` - should return InsufficientRightsError for viewers users       | sensorRoutes  | API        | WB/Decision Coverage   |
| `PATCH` - should return NotFoundError if the network is not found     | sensorRoutes  | API        | WB/Decision Coverage   |
| `PATCH` - should return ConflictError if the sensor macAddress already exists | sensorRoutes  | API        | WB/Decision Coverage   |
| `DELETE` - should delete a sensor                                     | sensorRoutes  | API        | WB/Statement Coverage  |
| `DELETE` - should return InsufficientRightsError for viewers users      | sensorRoutes  | API        | WB/Decision Coverage   |
| `DELETE` - should return NotFoundError if the sensor is not found     | sensorRoutes  | API        | WB/Decision Coverage   |
| **System**                                               |  |  |          |
| `GET` - should return empty array if no sensors exist               | System        | E2E        | WB/Statement Coverage  |
| `GET` - should return 200 and an array of sensors                   | System        | E2E        | WB/Statement Coverage  |
| `GET` - should return UnauthorizedError for no provided token       | System        | E2E        | WB/Decision Coverage   |
| `GET` - should return NotFoundError if network does not exist       | System        | E2E        | WB/Decision Coverage   |
| `GET` - should return 200 and the sensor details                    | System        | E2E        | WB/Statement Coverage  |
| `GET` - should return NotFoundError if sensor does not exist        | System        | E2E        | WB/Decision Coverage   |
| `GET` - should return UnauthorizedError for unauthenticated users   | System        | E2E        | WB/Decision Coverage   |
| `GET` - should allow access for operators/viewers                   | System        | E2E        | WB/Statement Coverage  |
| `POST` - should create a sensor and return 201                      | System        | E2E        | WB/Statement Coverage  |
| `POST` - should return BadRequest if required fields are missing    | System        | E2E        | WB/Decision Coverage   |
| `POST` - should return ConflictError if sensor already exists       | System        | E2E        | WB/Decision Coverage   |
| `POST` - should return InsufficientRightsError for viewer users     | System        | E2E        | WB/Decision Coverage   |
| `PATCH` - should update a sensor and return 204                     | System        | E2E        | WB/Statement Coverage  |
| `PATCH` - should return NotFoundError if sensor does not exist      | System        | E2E        | WB/Decision Coverage   |
| `PATCH` - should return ConflictError if new MAC address already exists | System        | E2E        | WB/Decision Coverage   |
| `PATCH` - should return InsufficientRightsError for viewer users    | System        | E2E        | WB/Decision Coverage   |
| `DELETE` - should delete a sensor and return 204                    | System        | E2E        | WB/Statement Coverage  |
| `DELETE` - should return NotFoundError if sensor does not exist     | System        | E2E        | WB/Decision Coverage   |
| `DELETE` - should return InsufficientRightsError for viewer users   | System        | E2E        | WB/Decision Coverage   |
# Coverage

## Coverage of FR

<Report in the following table the coverage of functional requirements and scenarios(from official requirements) >

| Functional Requirement or scenario | Test(s) |
| :--------------------------------: | :-----: |
| **FR1 Authentication**                                                   |         |
| FR1.1 Authenticate user                                                  |     **E2E** <br> GET - should return UnauthorizedError for no provided token <br> GET - should return UnauthorizedError for unauthenticated users <br> POST - should return InsufficientRightsError for viewer users <br> PATCH - should return InsufficientRightsError for viewer users <br> DELETE - should return InsufficientRightsError for viewer users <br>**API** <br> POST - should return InsufficientRightsError for viewers users <br> PATCH - should return InsufficientRightsError for viewers users <br> DELETE - should return InsufficientRightsError for viewers users <br> |
| **FR2 Manage users**                                                     |         |
| FR2.1 Retrieve all users                                                 |         |
| FR2.2 Create a new user                                                  |         |
| FR2.3 Retrieve a specific user                                           |         |
| FR2.4 Delete a specific user                                             |         |
| **FR3 Manage networks**                                                  |         |
| FR3.1 Retrieve all networks                                              |         |
| FR3.2 Create a new network                                               |         |
| FR3.3 Retrieve a specific network                                        |         |
| FR3.4 Update a network                                                   |         |
| FR3.5 Delete a specific network                                          |         |
| **FR4 Manage gateways**                                                  |         |
| FR4.1 Retrieve all gateways of a network                                 |         |
| FR4.2 Create a new gateway for a network                                 |         |
| FR4.3 Retrieve a specific gateway                                        |         |
| FR4.4 Update a gateway                                                   |         |
| FR4.5 Delete a specific gateway                                          |         |
| **FR5 Manage sensors**                                                   |         |
| FR5.1 Retrieve all sensors of a gateway                                  |    **Unit**<br>  should return all sensors for a gateway (SensorRepository (mock))<br>  should get all sensors for a gateway (SensorRepository (db-test))<br>  should return an empty array if no sensors exist (SensorRepository (db-test))<br> **Integration**<br>  getAllSensors - should get all sensors <br> **API**<br>  GET - should return all sensors <br>  GET - should return NotFoundError if the gateway macAddress not exists <br> **E2E**<br>  GET - should return empty array if no sensors exist <br>  GET - should return 200 and an array of sensors <br>  GET - should return NotFoundError if network does not exist      |
| FR5.2 Create a new sensor for a gateway                                  |    **Unit**<br>  create a new sensor <br>  create sensor: BadRequestError<br>  create sensor: ConflictError<br>  should create a new sensor<br>  should throw ConflictError if sensor already exists<br>  should throw BadRequestError if required fields are missing<br> **Integration**<br>  createSensor - should create a sensor<br>  createSensor - should throw NotFound error if network does not exist<br>  createSensor - should throw NotFound error if gateway does not exist<br> **API**<br>  POST - should create a sensor<br>  POST - should return ConflictError if the sensor already exists<br>  **E2E**<br>  POST - should create a sensor and return 201<br>  POST - should return BadRequest if required fields are missing<br>  POST - should return ConflictError if sensor already exists     |
| FR5.3 Retrieve a specific sensor                                         |     **Unit**<br> should return a sensor by MAC address<br> should throw NotFoundError when sensor does not exist<br> should handle multiple sensors with same MAC but different gateways<br> should get a sensor by MAC address<br> should throw NotFoundError if sensor does not exist<br> **Integration**<br> getSensor - should get a specific sensor<br> **API**<br> GET - should return a sensor<br> GET - should return NotFoundError if the sensor macAddress not exists<br>  **E2E**<br> GET - should return 200 and the sensor details<br> GET - should return NotFoundError if sensor does not exist<br> GET - should allow access for operators/viewers     |
| FR5.4 Update a sensor                                                    |     **Unit**<br> should update sensor properties (SensorRepository (mock))<br> should throw NotFoundError when updating a non-existent sensor (SensorRepository (mock))<br> should throw ConflictError when new MAC address already exists (SensorRepository (mock))<br> should keep original values when empty strings are provided (SensorRepository (mock))<br> should update sensor properties (SensorRepository (db-test))<br> should throw NotFoundError if sensor does not exist (SensorRepository (db-test))<br> should throw ConflictError if new MAC address already exists (SensorRepository (db-test))<br> should keep the original properties if not updated (SensorRepository (db-test))<br> **Integration**<br> sensorUpdate - should update a sensor <br> **API**<br> PATCH - should update a sensor<br> PATCH - should return NotFoundError if the network is not found<br> PATCH - should return ConflictError if the sensor macAddress already exists<br>  **E2E**<br> PATCH - should update a sensor and return 204<br> PATCH - should return NotFoundError if sensor does not exist<br> PATCH - should return ConflictError if new MAC address already exists     |
| FR5.5 Delete a specific sensor                                           |     **Unit**<br> should delete a sensor<br> should throw NotFoundError when deleting a non-existent sensor<br> should delete a sensor<br> **Integration**<br> deleteSensor - should delete a sensor via controller<br> **API**<br> DELETE - should delete a sensor<br> DELETE - should return NotFoundError if the sensor is not found<br>  **E2E**<br> DELETE - should delete a sensor and return 204<br> DELETE - should return NotFoundError if sensor does not exist     |
| **FR6 Manage measurements**                                              |         |
| FR6.1 Retrieve measurements for a set of sensors of a specific network |         |
| FR6.2 Retrieve statistics for a set of sensors of a specific network   |         |
| FR6.3 Retrieve outliers for a set of sensors of a specific network     |         |
| FR6.4 Store measurements for a specific sensor                           |         |
| FR6.5 Retrieve measurements for a specific sensor                        |         |
| FR6.6 Retrieve statistics for a specific sensor                          |         |
| FR6.7 Retrieve outliers for a specific sensor                            |         |

## Coverage white box

Report here the screenshot of coverage values obtained with jest-- coverage
