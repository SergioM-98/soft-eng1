# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

- [Test Report](#test-report)
- [Contents](#contents)
- [Dependency graph](#dependency-graph)
- [Integration approach](#integration-approach)
- [Tests](#tests)
  - [Gateway tests tables](#gateway-tests-tables)
  - [Network tests tables](#network-tests-tables)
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

    Bottom up integration sequence for Gateways:

    step1: unit GatewaysRepository,
    
    step2: integration gatewayController + validationService + mapperService,

    step3: API testing gatewayRoutes + gatewayController + GatewayRepository,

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

## Network tests tables

| Test case name                                                        | Object(s) tested                                 | Test level   | Technique used        |
|-----------------------------------------------------------------------|--------------------------------------------------|--------------|----------------------|
| get all networks                                                      | NetworkRepository                                | Unit         | BB/eq partitioning   |
| get all networks: empty                                               | NetworkRepository                                | Unit         | BB/eq partitioning   |
| get network by code                                                   | NetworkRepository                                | Unit         | BB/eq partitioning   |
| get network by code: not found                                        | NetworkRepository                                | Unit         | BB/boundary          |
| create network                                                        | NetworkRepository                                | Unit         | BB/eq partitioning   |
| create network: conflict                                              | NetworkRepository                                | Unit         | BB/eq partitioning   |
| update network                                                        | NetworkRepository                                | Unit         | BB/eq partitioning   |
| update network: not found                                             | NetworkRepository                                | Unit         | BB/boundary          |
| update network: conflict                                              | NetworkRepository                                | Unit         | BB/eq partitioning   |
| delete network                                                        | NetworkRepository                                | Unit         | BB/eq partitioning   |
| delete network: not found                                             | NetworkRepository                                | Unit         | BB/boundary          |
| get all networks integration: validationService, mapperService        | networkController, validationService, mapperService | Integration  | BB/eq partitioning   |
| create network integration: validationService                         | networkController, validationService             | Integration  | BB/eq partitioning   |
| update network integration: validationService                         | networkController, validationService             | Integration  | BB/eq partitioning   |
| delete network integration: validationService                         | networkController, validationService             | Integration  | BB/eq partitioning   |
| get all networks (API)                                                | NetworkRepository, networkController, networkRoutes | System     | BB/eq partitioning   |
| get all networks, 404 error                                           | NetworkRepository, networkController, networkRoutes | System     | BB/boundary          |
| create a network (API)                                                | NetworkRepository, networkController, networkRoutes | System     | BB/eq partitioning   |
| create a network, 400 error, invalid Input Body                       | NetworkRepository, networkController, networkRoutes | System     | BB/boundary          |
| create a network, 409 error, network already exists                   | NetworkRepository, networkController, networkRoutes | System     | BB/eq partitioning   |
| get a network by code (API)                                           | NetworkRepository, networkController, networkRoutes | System     | BB/eq partitioning   |
| get a network by code, 404 error                                      | NetworkRepository, networkController, networkRoutes | System     | BB/boundary          |
| update a network (API)                                                | NetworkRepository, networkController, networkRoutes | System     | BB/eq partitioning   |
| update a network, 400 error, invalid Input Body                       | NetworkRepository, networkController, networkRoutes | System     | BB/boundary          |
| update a network, 404 error, network not found                        | NetworkRepository, networkController, networkRoutes | System     | BB/boundary          |
| update a network, 409 error, code already exists                      | NetworkRepository, networkController, networkRoutes | System     | BB/eq partitioning   |
| delete a network (API)                                                | NetworkRepository, networkController, networkRoutes | System     | BB/eq partitioning   |
| delete a network, 404 error                                           | NetworkRepository, networkController, networkRoutes | System     | BB/boundary          |

# Coverage

## Coverage of FR

<Report in the following table the coverage of functional requirements and scenarios(from official requirements) >

| Functional Requirement or scenario | Test(s) |
| :--------------------------------: | :-----: |
|                FRx                 |         |
|                FRy                 |         |
|                ...                 |         |

## Coverage white box

Report here the screenshot of coverage values obtained with jest-- coverage
