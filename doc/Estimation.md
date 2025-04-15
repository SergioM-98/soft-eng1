# Project Estimation

Date: 15/04/2025

Version: 1.0.0

# Estimation approach

Consider the GeoControl project as described in the swagger, assume that you are going to develop the project INDEPENDENT of the deadlines of the course, and from scratch

# Estimate by size

###

|                                                                                                         | Estimate |
| ------------------------------------------------------------------------------------------------------- | -------- |
| NC = Estimated number of classes to be developed                                                        |    10    |
| A = Estimated average size per class, in LOC                                                            |    200   |
| S = Estimated size of project, in LOC (= NC \* A)                                                       |   2000 LOC   |
| E = Estimated effort, in person hours (here use productivity 10 LOC per person hour)                    |  200 ph    |
| C = Estimated cost, in euro (here use 1 person hour cost = 30 euro)                                     |    6000 €    |
| Estimated calendar time, in calendar weeks (Assume team of 4 people, 8 hours per day, 5 days per week ) |    1.25 weeks |

# Estimate by product decomposition

###

| component name       | Estimated effort (person hours) |
| -------------------- | ------------------------------- |
| requirement document |                50               |
| design document      |                10               |
| code                 |               100               |
| unit tests           |                21               |
| api tests            |                81               |
| management documents |                10               |

<!-- 
    Code -> 2000 LOC and productivity considerated 20 LOC per person hour
    Unit tests -> Number of Unit (7) * 3ph
    Api tests -> Number of routes (27) * 3ph 
-->

# Estimate by activity decomposition

###

| Activity name | Estimated effort (person hours) |
| ------------- | ------------------------------- |
| Requirement document | 50 |
| Design document | 10 |
| Creation user model  | 8 |
| Creation network model  | 6 |
| Creation gateway model  | 6 |
| Creation sensor model  | 4 |
| Creation measurements model  | 8 |
| Creation stats model  | 4 |
| Creation and setup of database | 10 |
| Implementation controller for users management   | 11 |   
| Implementation controller for authentication   | 10 |
| Implementation controller for sensors management   | 10 |
| Implementation controller for gateways management   | 10 |
| Implementation controller for networks management   | 10 |
| Implementation controller for mesaurements and statistics management | 13ph |
| Units test| 28 |
| Authentication api test| 10 |
| Users api test| 12 |
| Networks api test| 15 |
| Gateways api test| 15 |
| Sensors api test| 15 |
| Mesaurements api test| 21 |
| Management documents| 10 |

<!-- 
    design -> 2ph * entities number (5)

    code -> 
        creation model -> 4-6-8ph (based on difficulty: easy/medium/hard)            
        validations -> 3ph per model
        Models management (CRUD operations, validation, errors management)
            -> 3-5ph for controller + 2-3ph for validations data + 2-4ph errors management
            -> // + // + 3ph token management (for authentication)
        Creation repository DB -> 2ph * 5 models

    unit test -> 4ph * unit 
    api test -> 2ph * routes 
-->

###

Insert here Gantt chart with above activities

![Diagramma Gantt](./images/gantt.jpeg "Diagramma Gantt")

# Summary

Report here the results of the three estimation approaches. The estimates may differ. Discuss here the possible reasons for the difference

|                                    | __Estimated effort__ | __Estimated duration__ |
| ---------------------------------- | ---------------- | ------------------ |
| estimate by size                   | 200 person hours | 1.25 weeks |
| estimate by product decomposition  | 272 person hours | 1.7 weeks  |
| estimate by activity decomposition | 296 person hours | 1.85 weeks |

Size estimation assumes uniform productivity (10 LOC per person-hour), which simplifies the real variability of effort per component (e.g. writing a complex controller versus a simple model). It is a crude estimate and usually underestimates the effort for testing, debugging and documentation.

Estimation by product decomposition includes unit tests, API tests, documentation, giving a better picture of the complexity of the project. The estimated effort is higher than the size-based estimation because it includes tests and documentation that are not reflected in the LOC.

Estimation by activity breakdown is the most accurate and detailed. It divides the work into specific tasks and considers different levels of complexity for each component (e.g. controller difficulty, validation logic, etc.).
