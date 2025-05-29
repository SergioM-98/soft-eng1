# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

- [Test Report](#test-report)
- [Contents](#contents)
- [Dependency graph](#dependency-graph)
- [Integration approach](#integration-approach)
- [Tests](#tests)
  - [Gateway tests tables](#gateway-tests-tables)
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

## Gateway tests tables

| Test case name                                                        | Object(s) tested                                 | Test level   | Technique used        |
|-----------------------------------------------------------------------|--------------------------------------------------|--------------|----------------------|
| get all gateways                                                      | GatewayRepository                                | Unit         | BB/eq partitioning   |
| get all gateways: no gateway                                          | GatewayRepository                                | Unit         | BB/eq partitioning   |
| get all gateways: networkCode undefined                               | GatewayRepository                                | Unit         | BB/boundary          |
| get all gateways: networkCode empty                                   | GatewayRepository                                | Unit         | BB/boundary          |
| get all gateways: networkCode null                                    | GatewayRepository                                | Unit         | BB/boundary          |
| get gateway by mac address                                            | GatewayRepository                                | Unit         | BB/eq partitioning   |
| get gateway by mac address: not found                                 | GatewayRepository                                | Unit         | BB/eq partitioning   |
| get gateway by mac address: not found (macAddress null)               | GatewayRepository                                | Unit         | BB/boundary          |
| get gateway by mac address: not found (macAddress empty)              | GatewayRepository                                | Unit         | BB/boundary          |
| get gateway by mac address: not found (networkCode undefined)         | GatewayRepository                                | Unit         | BB/boundary          |
| get gateway by mac address: not found (networkCode null)              | GatewayRepository                                | Unit         | BB/boundary          |
| get gateway by mac address: not found (networkCode empty)             | GatewayRepository                                | Unit         | BB/boundary          |
| get gateway by mac address: not found (macAddress undefined)          | GatewayRepository                                | Unit         | BB/boundary          |
| create gateway                                                        | GatewayRepository                                | Unit         | BB/eq partitioning   |
| create gateway: conflict                                              | GatewayRepository                                | Unit         | BB/eq partitioning   |
| create gateway: bad request if macAddress is undefined                | GatewayRepository                                | Unit         | BB/boundary          |
| create gateway: bad request if macAddress is null                     | GatewayRepository                                | Unit         | BB/boundary          |
| create gateway: bad request if name is undefined                      | GatewayRepository                                | Unit         | BB/boundary          |
| create gateway: bad request if name is null                           | GatewayRepository                                | Unit         | BB/boundary          |
| create gateway: bad request if description is undefined               | GatewayRepository                                | Unit         | BB/boundary          |
| create gateway: bad request if description is null                    | GatewayRepository                                | Unit         | BB/boundary          |
| create gateway: bad request if macAddress is empty                    | GatewayRepository                                | Unit         | BB/eq partitioning          |
| update gateway                                                        | GatewayRepository                                | Unit         | BB/eq partitioning   |
| update gateway: conflict (duplicate macAddress)                       | GatewayRepository                                | Unit         | BB/boundary   |
| update gateway: macAddressBody empty                                  | GatewayRepository                                | Unit         | BB/boundary          |
| update gateway: name empty                                            | GatewayRepository                                | Unit         | BB/boundary          |
| update gateway: description empty                                     | GatewayRepository                                | Unit         | BB/boundary          |
| update gateway: not found                                             | GatewayRepository                                | Unit         | BB/boundary          |
| update gateway: macAddressBody undefined                              | GatewayRepository                                | Unit         | BB/boundary          |
| update gateway: name undefined                                        | GatewayRepository                                | Unit         | BB/boundary          |
| update gateway: description undefined                                 | GatewayRepository                                | Unit         | BB/boundary          |
| update gateway: macAddressBody null                                   | GatewayRepository                                | Unit         | BB/boundary          |
| update gateway: name null                                             | GatewayRepository                                | Unit         | BB/boundary          |
| update gateway: description null                                      | GatewayRepository                                | Unit         | BB/eq partitioning         |
| delete gateway                                                        | GatewayRepository                                | Unit         | BB/eq partitioning   |
| delete gateway: not found                                             | GatewayRepository                                | Unit         | BB/boundary   |
| delete gateway: macAddress undefined                                  | GatewayRepository                                | Unit         | BB/boundary          |
| delete gateway: macAddress null                                       | GatewayRepository                                | Unit         | BB/boundary          |
| delete gateway: macAddress empty                                      | GatewayRepository                                | Unit         | BB/boundary          |
| delete gateway: networkCode undefined                                 | GatewayRepository                                | Unit         | BB/boundary          |
| delete gateway: networkCode null                                      | GatewayRepository                                | Unit         | BB/boundary          |
| delete gateway: networkCode empty                                     | GatewayRepository                                | Unit         | BB/boundary          |
| get all Gateways integration: validationService, mapperService        | gatewayController, validationService, mapperService | Integration  | BB/eq partitioning        |
| get all Gateways throws NotFoundError if Networks doesn't exist       | gatewayController, validationService                | Integration  | BB/eq partitioning         |
| create Gateway integration: validationService                         | gatewayController, validationService                | Integration  | BB/eq partitioning        |
| create Gateway throws not found error if Network doesn't exist        | gatewayController, validationService                | Integration  | BB/eq partitioning      |
| get Gateway by MacAddress, integration: validationService, mapperService | gatewayController, validationService, mapperService | Integration  | BB/eq partitioning       |
| getGatewayByMacAddress throws if checkNetworkExistence throws         | gatewayController, validationService                | Integration  | BB/eq partitioning          |
| update Gateway calls checkNetworkExistence and repository with correct params | gatewayController, validationService                | Integration  |BB/eq partitioning  |
| update Gateway throws if checkNetworkExistence throws                 | gatewayController, validationService                | Integration  | BB/eq partitioning       |
| deleteGateway calls checkNetworkExistence and repository with correct params | gatewayController, validationService                | Integration  | BB/eq partitioning   |
| deleteGateway throws if checkNetworkExistence throws                  | gatewayController, validationService                | Integration  | BB/eq partitioning         |
| get all gateways of a network                              | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning |
| get all gateways, 404 error, network not found             | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning |
| create a gateway                                           | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning  |
| create a gateway, 400 error, invalid Input Body            | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/boundary  |
| create a gateway, 403 error, Viewer not authorized         | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/boundary  |
| create a gateway, 404 error, network not found             | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/boundary  |
| create a gateway, 409 error, gateway already exists        | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning  |
| get a gateway by MAC address                                         | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning  |
| get a gateway by MAC address, created by test                        | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning  |
| get a gateway by MAC address, 404 error, network not found           | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning |
| get a gateway by MAC address, 404 error, gateway not found           | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning |
| update a gateway                                                     | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning |
| update a gateway, 400 error, invalid Input Body                      | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/boundary   |
| update a gateway, 403 error, Viewer not authorized                   | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/boundary   |
| update a gateway, 404 error, network not found                       | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning  |
| update a gateway, 404 error, gateway not found                       | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning  |
| update a gateway, 409 error, gateway already exists                  | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning |
| delete a gateway                                                     | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning  |
| delete a gateway, 403 error, Viewer not authorized                   | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/boundary   |
| delete a gateway, 404 error, network not found                       | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning  |
| delete a gateway, 404 error, gateway not found                       | GatewayRepository, gatewayController, gatewayRoutes | System       | BB/eq partitioning  |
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
