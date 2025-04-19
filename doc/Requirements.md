# Requirements Document - GeoControl

Date: 18/04/2025

Version: V1 - description of Geocontrol as described in the swagger

| Version number | Change |
| :------------: | :----: |
| 1.0 | Added first draft of Business model and Stakeholder |
| 1.1 | Added Context diagram and interfaces |
| 1.2 | Added a refined description of Business Model |
| 1.3 | Added Personas, Functional and Non Functional Requirements |
| 1.4 | Added a list of Use Cases |
| 1.4.1 | Business model and Functional Requirement fix |
| 1.4.2 | Added Descriptions and Scenarios of Use Cases from 14 to 26 |
| 1.4.3 | Added Descriptions and Scenarios of Use Cases from 1 to 13 |
| 1.5 | Added Glossary, System and Deploymeny Diagrams |
| 1.5.1 | Added Glossary Terms, Review Document and fixes use cases  |
| 1.6 | Added use case diagram |
| 1.6.1 | Fixed grammatical errors |

# Contents

- [Requirements Document - GeoControl](#requirements-document---geocontrol)
- [Contents](#contents)
- [Informal description](#informal-description)
- [Business Model](#business-model)
- [Stakeholders](#stakeholders)
- [Context Diagram and interfaces](#context-diagram-and-interfaces)
  - [Context Diagram](#context-diagram)
  - [Interfaces](#interfaces)
- [Stories and personas](#stories-and-personas)
- [Functional and non functional requirements](#functional-and-non-functional-requirements)
  - [Functional Requirements](#functional-requirements)
  - [Non Functional Requirements](#non-functional-requirements)
- [Use case diagram and use cases](#use-case-diagram-and-use-cases)
  - [Use case diagram](#use-case-diagram)
    - [Use case 1, UC1 Login](#use-case-1-uc1-login)
      - [Scenario 1.1](#scenario-11)
      - [Scenario 1.2](#scenario-12)
      - [Scenario 1.3](#scenario-13)
      - [Scenario 1.4](#scenario-14)
    - [Use case 2, UC2 Create User](#use-case-2-uc2-create-user)
      - [Scenario 2.1](#scenario-21)
      - [Scenario 2.2](#scenario-22)
      - [Scenario 2.3](#scenario-23)
      - [Scenario 2.4](#scenario-24)
    - [Use case 3, UC3 View All User Details](#use-case-3-uc3-view-all-user-details)
      - [Scenario 3.1](#scenario-31)
      - [Scenario 3.2](#scenario-32)
    - [Use case 4, UC4 View User Details](#use-case-4-uc4-view-user-details)
      - [Scenario 4.1](#scenario-41)
      - [Scenario 4.2](#scenario-42)
      - [Scenario 4.3](#scenario-43)
    - [Use case 5, UC5 Delete User](#use-case-5-uc5-delete-user)
      - [Scenario 5.1](#scenario-51)
      - [Scenario 5.2](#scenario-52)
      - [Scenario 5.3](#scenario-53)
    - [Use case 6, UC6 View All Networks](#use-case-6-uc6-view-all-networks)
      - [Scenario 6.1](#scenario-61)
    - [Use case 7, UC7 View a Specific Network](#use-case-7-uc7-view-a-specific-network)
      - [Scenario 7.1](#scenario-71)
      - [Scenario 7.2](#scenario-72)
    - [Use case 8, UC8 Create a Network](#use-case-8-uc8-create-a-network)
      - [Scenario 8.1](#scenario-81)
      - [Scenario 8.2](#scenario-82)
      - [Scenario 8.3](#scenario-83)
      - [Scenario 8.4](#scenario-84)
    - [Use case 9, UC9 Update a Network](#use-case-9-uc9-update-a-network)
      - [Scenario 9.1](#scenario-91)
      - [Scenario 9.2](#scenario-92)
      - [Scenario 9.3](#scenario-93)
      - [Scenario 9.4](#scenario-94)
      - [Scenario 9.5](#scenario-95)
    - [Use case 10, UC10 Delete a Network](#use-case-10-uc10-delete-a-network)
      - [Scenario 10.1](#scenario-101)
      - [Scenario 10.2](#scenario-102)
      - [Scenario 10.3](#scenario-103)
    - [Use case 11, UC11 View all Gateways of a Network](#use-case-11-uc11-view-all-gateways-of-a-network)
      - [Scenario 11.1](#scenario-111)
      - [Scenario 11.2](#scenario-112)
    - [Use case 12, UC12 View a Gateway of a Network](#use-case-12-uc12-view-a-gateway-of-a-network)
      - [Scenario 12.1](#scenario-121)
      - [Scenario 12.2](#scenario-122)
    - [Use case 13, UC13 Delete a Gateway](#use-case-13-uc13-delete-a-gateway)
      - [Scenario 13.1](#scenario-131)
      - [Scenario 13.2](#scenario-132)
      - [Scenario 13.3](#scenario-133)
    - [Use case 14, UC14 Update a Gateway](#use-case-14-uc14-update-a-gateway)
      - [Scenario 14.1](#scenario-141)
      - [Scenario 14.2](#scenario-142)
      - [Scenario 14.3](#scenario-143)
      - [Scenario 14.4](#scenario-144)
    - [Use case 15, UC15 Create a Gateway](#use-case-15-uc15-create-a-gateway)
      - [Scenario 15.1](#scenario-151)
      - [Scenario 15.2](#scenario-152)
      - [Scenario 15.3](#scenario-153)
      - [Scenario 15.4](#scenario-154)
      - [Scenario 15.5](#scenario-155)
    - [Use case 16, UC16 View all Sensor of a Gateway](#use-case-16-uc16-view-all-sensor-of-a-gateway)
      - [Scenario 16.1](#scenario-161)
      - [Scenario 16.2](#scenario-162)
    - [Use case 17, UC17 View a Specific Sensor of a Gateway](#use-case-17-uc17-view-a-specific-sensor-of-a-gateway)
      - [Scenario 17.1](#scenario-171)
      - [Scenario 17.2](#scenario-172)
    - [Use case 18, UC18 Delete a Sensor](#use-case-18-uc18-delete-a-sensor)
      - [Scenario 18.1](#scenario-181)
      - [Scenario 18.2](#scenario-182)
      - [Scenario 18.3](#scenario-183)
    - [Use case 19, UC19 Update a Sensor](#use-case-19-uc19-update-a-sensor)
      - [Scenario 19.1](#scenario-191)
      - [Scenario 19.2](#scenario-192)
      - [Scenario 19.3](#scenario-193)
      - [Scenario 19.4](#scenario-194)
      - [Scenario 19.5](#scenario-195)
    - [Use case 20, UC20 Create a Sensor](#use-case-20-uc20-create-a-sensor)
      - [Scenario 20.1](#scenario-201)
      - [Scenario 20.2](#scenario-202)
      - [Scenario 20.3](#scenario-203)
      - [Scenario 20.4](#scenario-204)
      - [Scenario 20.5](#scenario-205)
    - [Use case 21, UC21 View Measurements of a Sensor](#use-case-21-uc21-view-measurements-of-a-sensor)
      - [Scenario 21.1](#scenario-211)
      - [Scenario 21.2](#scenario-212)
      - [Scenario 21.3](#scenario-213)
    - [Use case 22, UC22 View Outliers of a Sensor](#use-case-22-uc22-view-outliers-of-a-sensor)
      - [Scenario 22.1](#scenario-221)
      - [Scenario 22.2](#scenario-222)
      - [Scenario 22.3](#scenario-223)
    - [Use case 23, UC23 View All Stats of a Sensor](#use-case-23-uc23-view-all-stats-of-a-sensor)
      - [Scenario 23.1](#scenario-231)
      - [Scenario 23.2](#scenario-232)
      - [Scenario 23.3](#scenario-233)
    - [Use case 24, UC24 View Measurements of a Network](#use-case-24-uc24-view-measurements-of-a-network)
      - [Scenario 24.1](#scenario-241)
      - [Scenario 24.2](#scenario-242)
      - [Scenario 24.3](#scenario-243)
    - [Use case 25, UC25 View all Stats of a Network](#use-case-25-uc25-view-all-stats-of-a-network)
      - [Scenario 25.1](#scenario-251)
      - [Scenario 25.2](#scenario-252)
      - [Scenario 25.3](#scenario-253)
    - [Use case 26, UC26 View Outliers of a Network](#use-case-26-uc26-view-outliers-of-a-network)
      - [Scenario 26.1](#scenario-261)
      - [Scenario 26.2](#scenario-262)
      - [Scenario 26.3](#scenario-263)
    - [Use case 27, UC27 Store Measurement of a Sensor](#use-case-27-uc27-store-measurement-of-a-sensor)
      - [Scenario 27.1](#scenario-271)
      - [Scenario 27.2](#scenario-272)
      - [Scenario 27.3](#scenario-273)
      - [Scenario 27.4](#scenario-274)
- [Glossary](#glossary)
  - [Terms](#terms)
    - [User](#user)
    - [Viewer](#viewer)
    - [Operator](#operator)
    - [Admin](#admin)
    - [Network](#network)
    - [Gateway](#gateway)
    - [Sensor](#sensor)
    - [Measurement](#measurement)
    - [Statistics](#statistics)
    - [ComputingUnit](#computingunit)
    - [Token](#token)
  - [Class Diagram](#class-diagram)
- [System Design](#system-design)
- [Deployment Diagram](#deployment-diagram)

# Informal description

GeoControl is a software system designed for monitoring physical and environmental variables in various contexts: from hydrogeological analyses of mountain areas to the surveillance of historical buildings, and even the control of internal parameters (such as temperature or lighting) in residential or working environments.

# Business Model 

Funded by Union of Mountain Communities of the Piedmont region, sold as a license to public or private entities. 
The license is sold separatly between public and private, with a free trial of a week for private.
In This Requirement document we focus only on development of the application, the License management is only mentioned.

# Stakeholders

| Stakeholder name  | Description |
| :--------------:  | :---------: |
| Union of Mountain Communities of the Piedmont region   | Entity that funded the project and receives the functional application |
| Entity | Private or public company requiring continuous monitoring of physical parameters in various contexts.|
| IT Company | Company that develops and sells the GeoControl application |
| Hardware Productor Company| Company that sells sensor and gateway compatible with GeoControl App|
| Third-Party Services| External payment service integrated into the platform |


# Context Diagram and interfaces

## Context Diagram

```plantuml
@startuml
left to right direction

' Blocco principale System
rectangle System {
  (GEOCONTROL)
}

' Attori
:Admin: ---- (GEOCONTROL)
:Operator: ---- (GEOCONTROL)
:Viewer: ---- (GEOCONTROL)
(GEOCONTROL) ---- :Environment:

@enduml

```

## Interfaces

|   Actor   | Logical Interface | Physical Interface |
| :-------: | :---------------: | :----------------: |
| Admin | GUI | Internet Connection, Web Browser, Desktop App |
| Operator  | GUI | Internet Connection (via API), PC |
| Viewer | GUI | Internet Connection, Web browser, PC |
| Environment | Indirect interaction through sensor detection | Sensors | 

# Stories and personas

__Persona 1 -__
Davide, 30 year old, is a environmental protection technician.
He works for the Union of Mountain Communities in Piedmont

Story: Geocontrol allows him to monitor the sensors in real time. Also, thanks to the measurements the system provides, Davide can take preventive action in areas showing early signs of instability—potentially avoiding damage to municipal roads.


__Persona 2__ – Serena, 45 years old, engineer specializing in the restoration of historical buildings
She works between Turin and Monferrato.

Story: Serena is in charge of monitoring an 18th-century bell tower, where several vibration and tilt sensors have been installed.
She uses GeoControl to manage the network and visualize anomalies in real-time. 


__Persona 3__ – Nico, 24 years old, lives in the hills and is concerned about potential landslides affecting his area

Story: When he discovered that the municipality started using GeoControl, he registered to stay informed about the situation.
He doesn’t have access to everything, but it’s enough for him to see graphs of soil humidity and the tilt detected by sensors near his home. He says it makes him feel safe.

# Functional and non functional requirements

## Functional Requirements

|  ID   | Description |
| :---: | :---------: |
|  __FR1__ | __Accounts Management__ |
| FR1.1| User sign-up |
| FR1.2| Login |
| FR1.2.1| Authentication |
| FR1.5| Delete account |
|  __FR2__ | __Sensors Management__ |
| FR2.1| Create a new sensor for a gateway |
| FR2.2| Update a sensor |
| FR2.3| Retrieve a specific sensor |
| FR2.4| Retrieve all sensors of a gateway |
| FR2.5| Delete a sensor |
|  __FR3__ | __Gateways Management__ |
| FR3.1| Create a new gateway for a network |
| FR3.2| Update a gateway |
| FR3.3| Retrieve a specific gateway |
| FR3.4| Retrieve all gateways of a network |
| FR3.5| Delete a gateway |
|  __FR4__ | __Networks Management__ |
| FR4.1| Create a new network |
| FR4.2| Update a network |
| FR4.3| Retrieve a specific network |
| FR4.4| Retrieve all networks |
| FR4.5| Delete a network |
|  __FR5__ | __Measurements and Statistics Management__ |
| FR5.1| Store Measurements for a sensor |
| FR5.2| Retrieve measurements for a set of sensors of a specific network |
| FR5.3| Retrieve only statistics for a set of sensors of a specific network |
| FR5.4| Retrieve only outliers Measurements for a set of sensors of a specific network |
| FR5.5| Retrieve measurements for a specific sensor |
| FR5.6| Retrieve statistics for a specific sensor |
| FR5.7| Retrieve only outliers Measurements for a specific sensor |
|  __FR6__ | __Stats Computing Management__ |
| FR6.1| Compute mean|
| FR6.2| Compute variance|
| FR6.3| Identify outlier|
|__FR7__| __Users Management__|
| FR7.1| Show all users|
| FR7.2| Show a specific user|
| FR7.3| Delete a specific user|

## Non Functional Requirements

|   ID    | Type (efficiency, reliability, ..) | Description | Refers to |
| :-----: | :--------------------------------: | :---------: | :-------: |
|  NFR1   | Reliability | No more than six measurements per year, per sensor, are lost.| FR5,FR6 |
|  NFR2   | Security |  The system must implement a token-based authentication mechanism with distinct user roles (Admin, Operator, Viewer), ensuring that only authorised users can access the corresponding functionalities.|FR1,FR2,FR3,FR4,FR5,FR6,FR7|
|  NFR3   | Usability |All timestamps must be in ISO 8601, saved in UTC, with the possibility of local client-side conversion.|FR5,FR6,FR7|
|NFR4|Usability|A new operator/admin must be able to perform the main operations (such as network, gateway and sensor management) within 2 hours of training.|FR2,FR3,FR4,FR7|
|NFR6|Efficiency|The reading frequency of the sensors is one measurement every 10 minutes; the system must automatically detect and report any anomalies in the frequency.|FR5,FR6|

# Use case diagram and use cases

## Use case diagram

![Use Case Diagram](./images/use_case_diagram.png "Use Case Diagram")

### Use case 1, UC1 Login

| Actors Involved |  User |
| :---: | :---: |
| Precondition | User is not logged in the system |
|  | User has already been registered into the system |
| Post Condition | User is logged in |
| Nominal Scenario | Scenario 1.1 |
| Variants | NONE |
| Exceptions | Scenario 1.2, Scenario 1.3, Scenario 1.4 |

#### Scenario 1.1

| Scenario 1.1 |  |
| --- | --- |
| Precondition | User is registered in the system and attempts to log in|
| Post Condition | User is authenticated |
| Step# | Description |
| 1 | System asks for username and password |
| 2 | User provides username and password |
| 3 | System reads and validates credentials |
| 4 | System generates an authentication token |
| 5 | System returns the authentication token to the user |
| 6 | User is authenticated |

#### Scenario 1.2

| Scenario 1.2 |  |
| --- | --- |
| Precondition | User is not registered in the system |
| Post Condition | User does not receive an authentication token |
| Step# | Description |
| 1 | System asks for username and password |
| 2 | User provides username and password |
| 3 | System reads and validates credentials |
| 4 | System cannot find a user with the provided username|
| 5 | System returns an error |

#### Scenario 1.3

| Scenario 1.3 |  |
| --- | --- |
| Precondition | User is registered in the system and attempts to log in |
| Post Condition | User does not receive an authentication token |
| Step# | Description |
| 1 | System asks for username and password |
| 2 | User provides username and password |
| 3 | System reads and validates credentials |
| 4 | System finds the user but the password is incorrect |
| 5 | System returns an error |

#### Scenario 1.4

| Scenario 1.4 |  |
| --- | --- |
| Precondition | User is registered in the system and attempts to log in |
| Post Condition | User does not receive an authentication token |
| Step# | Description |
| 1 | System asks for username and password |
| 2 | User provides invalid or incomplete input data |
| 3 | System validates input format |
| 4 | System detects invalid input format or missing required fields |
| 5 | System returns an error |

### Use case 2, UC2 Create User

| Actors Involved | Admin |
| :---: | :---: |
| Precondition | Admin is logged in the system |
| Post Condition | A new user is created in the system |
| Nominal Scenario | Scenario 2.1 |
| Variants | NONE  |
| Exceptions | Scenario 2.2, Scenario 2.3, Scenario 2.4 |

#### Scenario 2.1

| Scenario 2.1 | |
| --- | --- |
| Precondition | Admin is logged in the system |
| Post Condition | A new user is created in the system |
| Step# | Description |
| 1 | Admin request to create a new user |
| 2 | System asks for new username, password, and user type |
| 3 | Admin provides username, password, and user type |
| 4 | System validates the input data |
| 5 | System creates the new user |
| 6 | System returns a success confirmation |

#### Scenario 2.2

| Scenario 2.2 | |
| --- | --- |
| Precondition | Admin is logged in the system |
| Post Condition | No new user is created |
| Step# | Description |
| 1 | Admin request to create a new user |
| 2 | System asks for new username, password, and user type |
| 3 | Admin provides username, password, and user type |
| 4 | System validates the input data |
| 5 | System detects that the username is already in use |
| 6 | System returns an error |

#### Scenario 2.3

| Scenario 2.3 | |
| --- | --- |
| Precondition | Admin is logged in the system |
| Post Condition | No new user is created |
| Step# | Description |
| 1 | Admin request to create a new user |
| 2 | System asks for new username, password, and user type |
| 3 | Admin provides incomplete or invalid user data |
| 4 | System validates the input data |
| 5 | System detects invalid input data |
| 6 | System returns an error |


#### Scenario 2.4

| Scenario 2.4 | |
| --- | --- |
| Precondition | Operator/Viewer is logged in the system |
| Post Condition | No new user is created |
| Step# | Description |
| 1 | Operator/Viewer user attempts to create a new user |
| 2 | System checks user permissions |
| 3 | System detects that the current user doesn't have admin privileges |
| 4 | System returns an error | 

### Use case 3, UC3 View All User Details

| Actors Involved | Admin |
| :---: | :---: |
| Precondition | Admin is logged in the system |
| Post Condition | Admin sees the list of all users |
| Nominal Scenario | Scenario 3.1 |
| Variants | NONE  |
| Exceptions | Scenario 3.2 |

#### Scenario 3.1

| Scenario 3.1 | |
| --- | --- |
| Precondition | Admin is logged in the system |
| Post Condition | Admin sees the list of all users |
| Step# | Description |
| 1 | Admin requests to view all users |
| 2 | System authenticates the Admin's token |
| 3 | System retrieves all user data |
| 4 | System displays the list of all users with their details |

#### Scenario 3.2

| Scenario 3.2 | |
| --- | --- |
| Precondition | Operator/Viewer is logged in the system |
| Post Condition | Operator/Viewer does not see the list of users |
| Step# | Description |
| 1 | Operator/Viewer user requests to view all users |
| 2 | System validates the user's permissions |
| 3 | System detects that the user doesn't have admin privileges |
| 4 | System returns an error |

### Use case 4, UC4 View User Details

| Actors Involved | Admin |
| :---: | :---: |
| Precondition | Admin is logged in the system |
| Post Condition | Admin sees the details of a specific user |
| Nominal Scenario | Scenario 4.1 |
| Variants | NONE  |
| Exceptions | Scenario 4.2, Scenario 4.3 |

#### Scenario 4.1

| Scenario 4.1 | |
| --- | --- |
| Precondition | Admin is logged in the system |
| Post Condition | Admin sees the details of a specific user |
| Step# | Description |
| 1 | Admin requests to view a specific user by username |
| 2 | System authenticates the Admin's token and verifies privileges|
| 3 | System retrieves the requested user's data |
| 4 | System displays the user details |

#### Scenario 4.2

| Scenario 4.2 | |
| --- | --- |
| Precondition | Admin is logged in the system but the username requested does not exist |
| Post Condition | Admin does not see any user details |
| Step# | Description |
| 1 | Admin requests to view a specific user by username |
| 2 | System authenticates the Admin's token and verifies privileges|
| 3 | System cannot find the requested user |
| 4 | System returns an error |

#### Scenario 4.3

| Scenario 4.3 | |
| --- | --- |
| Precondition | Operator/Viewer user is logged in the system |
| Post Condition | Operator/Viewer does not see the user details |
| Step# | Description |
| 1 | Operator/Viewer requests to view a specific user by username |
| 2 | System validates the user's permissions |
| 3 | System detects that the user doesn't have admin privileges |
| 4 | System returns an error |

### Use case 5, UC5 Delete User

| Actors Involved | Admin |
| :---: | :---: |
| Precondition | Admin is logged in the system |
| Post Condition | A user is deleted from the system |
| Nominal Scenario | Scenario 5.1 |
| Variants | NONE  |
| Exceptions | Scenario 5.2, Scenario 5.3 |

#### Scenario 5.1

| Scenario 5.1 | |
| --- | --- |
| Precondition | Admin is logged in the system |
| Post Condition | A user is deleted from the system |
| Step# | Description |
| 1 | Admin requests to delete a specific user by username |
| 2 | System authenticates the Admin's token |
| 3 | System searches for requested user |
| 4 | System finds and deletes the specified user from the system|
| 5 | System returns a success confirmation |

#### Scenario 5.2

| Scenario 5.2 | |
| --- | --- |
| Precondition | Admin is logged in the system |
| Post Condition | No user is deleted |
| Step# | Description |
| 1 | Admin requests to delete a specific user by username |
| 2 | System authenticates the Admin's token |
| 3 | System searches for requested user |
| 4 | System cannot find the requested user |
| 5 | System returns an error |

#### Scenario 5.3

| Scenario 5.3 | |
| --- | --- |
| Precondition | Operator/Viewer user is logged in the system |
| Post Condition | No user is deleted |
| Step# | Description |
| 1 | Operator/Viewer user requests to delete a specific user by username |
| 2 | System validates the user's permissions |
| 3 | System detects that the user doesn't have admin privileges |
| 4 | System returns an error |

### Use case 6, UC6 View All Networks

| Actors Involved | User (Admin, Operator, or Viewer) |
| :---: | :---: |
| Precondition | User is logged in the system |
| Post Condition | User sees the list of all networks |
| Nominal Scenario | Scenario 6.1 |
| Variants |  NONE |
| Exceptions | |

#### Scenario 6.1

| Scenario 6.1 | |
| --- | --- |
| Precondition | User is logged in the system |
| Post Condition | User sees the list of all networks |
| Step# | Description |
| 1 | User requests to view all networks |
| 2 | System authenticates the User's token |
| 3 | System retrieves all network data |
| 4 | System returns the list of all networks |

### Use case 7, UC7 View a Specific Network

| Actors Involved | User (Admin, Operator, or Viewer) |
| :---: | :---: |
| Precondition | User is logged in the system |
| Post Condition | User sees the details of a specific network |
| Nominal Scenario | Scenario 7.1 |
| Variants | NONE  |
| Exceptions | Scenario 7.2 |

#### Scenario 7.1

| Scenario 7.1 | |
| --- | --- |
| Precondition | User is logged in the system |
| Post Condition | User sees the details of a specific network |
| Step# | Description |
| 1 | User requests to view a specific network by networkCode |
| 2 | System authenticates the User's token |
| 3 | System searches for the requested network|
| 4 | System finds network and retrieves the requested network's data |
| 5 | System returns the network details |

#### Scenario 7.2

| Scenario 7.2 | |
| --- | --- |
| Precondition | User is logged in the system |
| Post Condition | User does not see any network details |
| Step# | Description |
| 1 | User requests to view a specific network by networkCode |
| 2 | System authenticates the User's token |
| 3 | System searches for the requested network|
| 4 | System cannot find the network |
| 5 | System returns an error (404 Not Found) |

### Use case 8, UC8 Create a Network

| Actors Involved | Admin/Operator |
| :---: | :---: |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | A new network is created in the system |
| Nominal Scenario | Scenario 8.1 |
| Variants | NONE |
| Exceptions | Scenario 8.2, Scenario 8.3, Scenario 8.4 |

#### Scenario 8.1

| Scenario 8.1 | |
| --- | --- |
| Precondition | User (Admin or Operator) is logged in the system |
| Post Condition | A new network is created in the system |
| Step# | Description |
| 1 | User request to create a new network |
| 2 | System asks for network code, name, and description|
| 3 | User provides network code, name, and description |
| 4 | System validates the input data |
| 5 | System checks if the network code is available |
| 6 | System successfully creates the new network |

#### Scenario 8.2

| Scenario 8.2 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | No new network is created |
| Step# | Description |
| 1 | Admin/Operator request to create a new network |
| 2 | System asks for network code, name, and description|
| 3 | Admin/Operator provides network code, name, and description |
| 4 | System validates the input data |
| 5 | System detects that the network code is already in use |
| 6 | System returns an error |

#### Scenario 8.3

| Scenario 8.3 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | No new network is created |
| Step# | Description |
| 1 | Admin/Operator request to create a new network |
| 2 | System asks for network code, name, and description |
| 3 | Admin/Operator provides invalid or incomplete network data |
| 4 | System validates the input data |
| 5 | System detects invalid input data |
| 6 | System returns an error |

#### Scenario 8.4

| Scenario 8.4 | |
| --- | --- |
| Precondition | Viewer user is logged in the system |
| Post Condition | No new network is created |
| Step# | Description |
| 1 | Viewer user requests to create a new network |
| 2 | System validates the user's permissions |
| 3 | System detects that the user has insufficient privileges |
| 4 | System returns an error |

### Use case 9, UC9 Update a Network

| Actors Involved | Admin/Operator |
| :---: | :---: |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | A network is updated in the system |
| Nominal Scenario | Scenario 9.1 |
| Variants | NONE  |
| Exceptions | Scenario 9.2, Scenario 9.3, Scenario 9.4, Scenario 9.5|

#### Scenario 9.1

| Scenario 9.1 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | A network is updated in the system |
| Step# | Description |
| 1 | Admin/Operator requests to update a specific network by networkCode |
| 2 | System authenticates the Admin/Operator's token and verifies permissions |
| 3 | System asks for updated network data (code, name, description) |
| 4 | Admin/Operator provides updated network data |
| 5 | System validates the input data |
| 6 | If network code changed, check if new code is available |
| 7 | System updates the network |
| 8 | System returns a success confirmation |

#### Scenario 9.2

| Scenario 9.2 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | No network is updated |
| Step# | Description |
| 1 | Admin/Operator requests to update a specific network by networkCode |
| 2 | System authenticates the Admin/Operator's token and verifies permissions |
| 3 | System searches for the requested network |
| 4 | System cannot find the requested network |
| 5 | System returns an error |

#### Scenario 9.3

| Scenario 9.3 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | No network is updated |
| Step# | Description |
| 1 | Admin/Operator requests to update a specific network by networkCode |
| 2 | Admin/Operator provides invalid or incomplete network data |
| 3 | System validates the input data |
| 4 | System detects invalid input data |
| 5 | System returns an error |

#### Scenario 9.4

| Scenario 9.4 | |
| --- | --- |
| Precondition | Viewer user is logged in the system |
| Post Condition | No network is updated |
| Step# | Description |
| 1 | Viewer user requests to update a specific network by networkCode |
| 2 | System validates the user's permissions |
| 3 | System detects that the user has insufficient privileges |
| 4 | System returns an error |

#### Scenario 9.5

| Scenario 9.5 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | No network is updated |
| Step# | Description |
| 1 | Admin/Operator requests to update a specific network by networkCode |
| 2 | Admin/Operator provides updated network data with a code that is already in use by another network |
| 3 | System validates the input data |
| 4 | System detects that the network code is already in use |
| 5 | System returns an error |

### Use case 10, UC10 Delete a Network

| Actors Involved | Admin/Operator |
| :---: | :---: |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | A network is deleted from the system |
| Nominal Scenario | Scenario 10.1 |
| Variants | NONE  |
| Exceptions | Scenario 10.2, Scenario 10.3, Scenario 10.4 |

#### Scenario 10.1

| Scenario 10.1 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | A network is deleted from the system |
| Step# | Description |
| 1 | Admin/Operator requests to delete a specific network by networkCode |
| 2 | System authenticates the user's token and verifies permissions |
| 3 | System searches for requested network |
| 4 | System finds and deletes the specified network |
| 5 | System returns a success confirmation |

#### Scenario 10.2

| Scenario 10.2 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | No network is deleted |
| Step# | Description |
| 1 | Admin/Operator requests to delete a specific network by networkCode |
| 2 | System authenticates the User's token and verifies permissions |
| 3 | System searches for requested network |
| 4 | System cannot find the requested network |
| 5 | System returns an error |

#### Scenario 10.3

| Scenario 10.3 | |
| --- | --- |
| Precondition | Viewer user is logged in the system |
| Post Condition | No network is deleted |
| Step# | Description |
| 1 | Viewer user requests to delete a specific network by networkCode |
| 2 | System validates the user's permissions |
| 3 | System detects that the user has insufficient privileges |
| 4 | System returns an error |


### Use case 11, UC11 View all Gateways of a Network

| Actors Involved | User (Admin, Operator, or Viewer) |
| :---: | :---: |
| Precondition | User is logged in the system |
| Post Condition | User sees the list of all gateways in a specific network |
| Nominal Scenario | Scenario 11.1 |
| Variants | NONE  |
| Exceptions | Scenario 11.2 |

#### Scenario 11.1

| Scenario 11.1 | |
| --- | --- |
| Precondition | User (Admin, Operator, or Viewer) is logged in the system |
| Post Condition | User sees the list of all gateways in a specific network |
| Step# | Description |
| 1 | User requests to view all gateways of a specific network by networkCode |
| 2 | System authenticates the User's token |
| 3 | System retrieves all gateway data for the specified network |
| 4 | System returns the list of all gateways in the network |

#### Scenario 11.2

| Scenario 11.2 | |
| --- | --- |
| Precondition | User (Admin, Operator, or Viewer) is logged in the system |
| Post Condition | User does not see any gateway list |
| Step# | Description |
| 1 | User requests to view all gateways of a specific network by networkCode |
| 2 | System authenticates the User's token |
| 3 | System searches for requested network |
| 4 | System cannot find the network |
| 5 | System returns an error |

### Use case 12, UC12 View a Gateway of a Network

| Actors Involved | User (Admin, Operator, or Viewer) |
| :---: | :---: |
| Precondition | User is logged in the system |
| Post Condition | User sees the details of a specific gateway |
| Nominal Scenario | Scenario 12.1 |
| Variants | NONE  |
| Exceptions | Scenario 12.2 |

#### Scenario 12.1

| Scenario 12.1 | |
| --- | --- |
| Precondition | User (Admin, Operator, or Viewer) is logged in the system |
| Post Condition | User (Admin, Operator, or Viewer) sees the details of a specific gateway |
| Step# | Description |
| 1 | User (Admin, Operator, or Viewer) requests to view a specific gateway by networkCode and gatewayMac |
| 2 | System authenticates the User's token |
| 3 | System finds and retrieves the requested gateway's data |
| 4 | System returns the gateway details |

#### Scenario 12.2

| Scenario 12.2 | |
| --- | --- |
| Precondition | User (Admin, Operator, or Viewer) is logged in the system |
| Post Condition | User (Admin, Operator, or Viewer) does not see any gateway details |
| Step# | Description |
| 1 | User (Admin, Operator, or Viewer) requests to view a specific gateway by networkCode and gatewayMac |
| 2 | System authenticates the User's token |
| 3 | System cannot find the requested network or gateway |
| 4 | System returns an error (404 Not Found) |

### Use case 13, UC13 Delete a Gateway

| Actors Involved | Admin/Operator |
| :---: | :---: |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | A gateway is deleted from the system |
| Nominal Scenario | Scenario 13.1 |
| Variants | NONE |
| Exceptions | Scenario 13.2, Scenario 13.3 |

#### Scenario 13.1

| Scenario 13.1 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | A gateway is deleted from the system |
| Step# | Description |
| 1 | Admin/Operator requests to delete a specific gateway by networkCode and gatewayMac |
| 2 | System authenticates the User's token and verifies permissions |
| 3 | System finds and deletes the specified gateway |
| 4 | System returns a success confirmation |

#### Scenario 13.2

| Scenario 13.2 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | No gateway is deleted |
| Step# | Description |
| 1 | Admin/Operator requests to delete a specific gateway by networkCode and gatewayMac |
| 2 | System authenticates the Admin/Operator's token and verifies permissions |
| 3 | System cannot find the requested network or gateway |
| 4 | System returns an error |

#### Scenario 13.3

| Scenario 13.3 | |
| --- | --- |
| Precondition | Viewer user is logged in the system |
| Post Condition | No gateway is deleted |
| Step# | Description |
| 1 | Viewer user requests to delete a specific gateway by networkCode and gatewayMac |
| 2 | System validates the user's permissions |
| 3 | System detects that the user doesn't have admin privileges |
| 4 | System returns an error |

### Use case 14, UC14 Update a Gateway

| Actors Involved | Admin/Operator |
| :---: | :---: |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | A gateway is updated in the system |
| Nominal Scenario | Scenario 14.1 |
| Variants | NONE  |
| Exceptions | Scenario 14.2, Scenario 14.3, Scenario 14.4 |

#### Scenario 14.1

| Scenario 14.1 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | A gateway is updated in the system |
| Step# | Description |
| 1 | Admin/Operator requests to update a specific gateway by networkCode and gatewayMac |
| 2 | System authenticates the Admin/Operator's token and verifies permissions |
| 3 | System asks for updated gateway data (macAddress, name, description) |
| 4 | Admin/Operator provides updated gateway data (macAddress, name, description) |
| 5 | System validates the input data |
| 6 | If MAC address changed, check if new MAC address is available|
| 7 | System updates the gateway |
| 8 | System returns a success confirmation |

#### Scenario 14.2

| Scenario 14.2 | |
| --- | --- |
| Precondition | Admin or Operator is logged in the system |
| Post Condition | No gateway is updated |
| Step# | Description |
| 1 | User provides updated gateway data (macAddress, name, description) |
| 2 | System validates the input data |
| 3 | System cannot find the requested network or gateway |
| 4 | System returns an error |

#### Scenario 14.3

| Scenario 14.3 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | No gateway is updated |
| Step# | Description |
| 1 | Admin/Operator provides updated gateway data with a MAC address that is already in use |
| 2 | System validates the input data |
| 3 | System detects that the MAC address is already in use by another gateway |
| 4 | System returns an error |

#### Scenario 14.4

| Scenario 14.4 | |
| --- | --- |
| Precondition | Admin/Operator is logged in the system |
| Post Condition | No gateway is updated |
| Step# | Description |
| 1 | Admin/Operator provides incomplete or invalid gateway data |
| 2 | System validates the input data |
| 3 | System detects invalid input data |
| 4 | System returns an error |

### Use case 15, UC15 Create a Gateway

| Actors Involved  |                                    Admin/Operator                 |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in Admin/Operator request creation of a new Gateway |
|  Post condition  |  A new Gateway is created in a specified Network |
| Nominal Scenario |         Scenario 15.1         |
|     Variants     |               NONE                            |
|    Exceptions    |                        Scenario 15.2, Scenario 15.3, Scenario 15.4, Scenario 15.5    |

#### Scenario 15.1

|  Scenario 15.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Gateway |
| Post condition |  A new Gateway is created in the specified Network |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the following property of the Gateway: the MAC address, the name, and a description |
|       2        | Admin/Operator inserts the Network Code, the MAC address, the name and a description of the Gateway                               |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code exists and MAC Address is not used|
|       4        | All the conditions are met, the Gateway is created in the selected Network |

#### Scenario 15.2

|  Scenario 15.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Gateway, with wrong data for the Gateway |
| Post condition |  Gateway is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the following property of the Gateway: the MAC address, the name, and a description |
|       2        | Admin/Operator inserts the Network Code, but wrong data or for the MAC address or for the name or for the description of the Gateway  |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code exists and MAC Address is not used |
|       4        | There is an error in the new data, system shows error |

#### Scenario 15.3

|  Scenario 15.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged Viewer request creation of a new Gateway |
| Post condition |  Gateway is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the following property of the Gateway: the MAC address, the name, and a description |
|       2        | Viewer inserts the Network Code, the MAC address, the name and a description of the Gateway                               |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code exists and MAC Address is not used|
|       4        | User is not Admin or Operator, system shows error |

#### Scenario 15.4

|  Scenario 15.4 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Gateway with nonexistent Network Code |
| Post condition |   Gateway is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the following property of the Gateway: the MAC address, the name, and a description |
|       2        | Admin/Operator inserts the MAC address, the name and a description of the Gateway but a wrong Network Code            |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code exists and MAC Address is not used |
|       4        | Network Code is not found, system shows error|

#### Scenario 15.5

|  Scenario 15.5 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Gateway with MAC address already in use |
| Post condition |   Gateway is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the following property of the Gateway: the MAC address, the name, and a description |
|       2        | Admin/Operator inserts the Network Code, the MAC address, the name and a description of the Gateway, but MAC address of Gateway is already in use |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code exists and MAC Address is not used |
|       4        | MAC address already in use, system shows error |

### Use case 16, UC16 View all Sensor of a Gateway

| Actors Involved  |                                   User (Admin, Operator, or Viewer)              |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve all the Sensors of a Gateway |
|  Post condition  |  System shows all the Sensors of the requested Gateway |
| Nominal Scenario |         Scenario 16.1        |
|     Variants     |                     NONE                   |
|    Exceptions    |                        Scenario 16.2                   |

#### Scenario 16.1

|  Scenario 16.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve all the Sensors of a Gateway |
| Post condition |  System displays a list of Sensors of the selected Gateway |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the MAC address of the Gateway |
|       2        | User inserts the Code of the Network, and the MAC address of the Gateway                             |
|       3        | System checks if User is logged in and if Network Code and MAC Address of Gateway exists |
|       4        | All the conditions are met, so the system returns the list of Sensors of the selected Gateway |

#### Scenario 16.2

|  Scenario 16.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve all the Sensors of a Gateway, with a nonexistent Network Code/MAC address |
| Post condition |  Systems doesn't retrieve the Sensors, and shows an error  |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the MAC address of the Gateway |
|       2        | Users inserts a wrong Code of the Network or a wrong MAC address of the Gateway                             |
|       3        | System checks if User is logged in and if Network Code and MAC Address of Gateway exists |
|       4        |  Network Code/MAC address not found, system shows error |

### Use case 17, UC17 View a Specific Sensor of a Gateway

| Actors Involved  |                                   User (Admin, Operator, or Viewer)              |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve a specified Sensor of a Gateway |
|  Post condition  |  System shows the Sensor of the requested Gateway |
| Nominal Scenario |         Scenario 17.1        |
|     Variants     |                     NONE                   |
|    Exceptions    |                        Scenario 17.2              |

#### Scenario 17.1

|  Scenario 17.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve a specified Sensor of a Gateway |
|  Post condition  |  System shows the Sensor of the requested Gateway |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor |
|       2        | User inserts the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor                         |
|       3        | System checks if User is logged in, and if Network Code, MAC Address of Gateway and the MAC address of the Sensor exists  |
|       4        | All the conditions are met, so the system shows the requested Sensor data |

#### Scenario 17.2

|  Scenario 17.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve a specified Sensor of a Gateway, with a nonexistent Network Code/MAC address of Gateway/Sensor |
| Post condition |  Systems doesn't retrieve the Sensor, and shows an error  |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor |
|       2        | User inserts wrong data for the Code of the Network or the MAC address of the Gateway or the MAC address of the Sensor                              |
|       3        | System checks if User is logged in, and if Network Code, MAC Address of Gateway and the MAC address of the Sensor exists |
|       4        |  Network Code/MAC address of Gateway/Sensor not found, system shows error |

### Use case 18, UC18 Delete a Sensor

| Actors Involved  |                                    Admin/Operator                 |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in Admin/Operator request to Delete a Sensor |
|  Post condition  |  Sensor is deleted from the system |
| Nominal Scenario |         Scenario 18.1         |
|     Variants     |               NONE                            |
|    Exceptions    |                        Scenario 18.2, Scenario 18.3, Scenario 18.4                 |

#### Scenario 18.1

|  Scenario 18.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to Delete a Sensor |
| Post condition |  Sensor is deleted from the system |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway and of the Sensor                              |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist |
|       4        | All the conditions are met, the Sensor is deleted from the system |

#### Scenario 18.2

|  Scenario 18.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged Viewer request to Delete a Sensor |
| Post condition | Sensor is not deleted from the system, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor |
|       2        | Viewer inserts the Network Code, the MAC address of the Gateway and of the Sensor     |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist |
|       4        | User is not Admin or Operator, system shows error |

#### Scenario 18.3

|  Scenario 18.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to Delete a Sensor with nonexistent Network Code/MAC address of Gateway/Sensor |
| Post condition |  Sensor is not deleted from the system, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor |
|       2        | Admin/Operator inserts wrong data for the Network Code or the MAC address of the Gateway/Sensor                                 |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist  |
|       4        | Network Code/MAC address of Gateway/Sensor is not found, system shows error |

### Use case 19, UC19 Update a Sensor

| Actors Involved  |                                    Admin/Operator                 |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in Admin/Operator request to update data of a Sensor |
|  Post condition  |  Sensor is updated to the new data |
| Nominal Scenario |         Scenario 19.1         |
|     Variants     |               NONE                            |
|    Exceptions    |                        Scenario 19.2, Scenario 19.3, Scenario 19.4, Scenario 19.5                  |

#### Scenario 19.1

|  Scenario 19.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to update data of a Sensor|
| Post condition |   Sensor is updated to the new data |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway, the MAC address of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway and of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist, and if the MAC address of Sensor is already in use |
|       4        | All the conditions are met the Sensor data is updated with the new informations |

#### Scenario 19.2

|  Scenario 19.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to update data of a Sensor but inserts wrong new data|
| Post condition |   Sensor is not updated to the new data, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway, the MAC address of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway and of the Sensor, but inputs wrong data or in the new MAC address of the Sensor or in the new Name or in the new Description |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist, and if the MAC address of Sensor is already in use |
|       4        | There is an error in the new data, system shows error |

#### Scenario 19.3

|  Scenario 19.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged Viewer request to update data of a Sensor |
| Post condition |  Sensor is not updated to the new data, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway, the MAC address of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       2        | Viewer inserts the Network Code, the MAC address of the Gateway and of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist, and if the MAC address of Sensor is already in use |
|       4        | User is not Admin or Operator, system shows error |

#### Scenario 19.4

|  Scenario 19.4 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to update data of a Sensor with nonexistent Network Code/MAC address of Gateway/Sensor |
| Post condition |  Sensor is not updated to the new data, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway, the MAC address of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       2        | Admin/Operator inserts wrong data of the Network Code or the MAC address of the Gateway/Sensor|
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist, and if the MAC address of Sensor is already in use |
|       4        | Network Code/MAC address of Gateway/Sensor is not found, system shows error |

#### Scenario 19.5

|  Scenario 19.5 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to update data of a Sensor with MAC address of Sensor already in use |
| Post condition |  Sensor is not updated to the new data, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway, the MAC address of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       2        | Admin/Operator inserts an already used new MAC address for the Sensor|
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist, and if the MAC address of Sensor is already in use |
|       4        | New MAC address of Sensor already in use, system shows error|

### Use case 20, UC20 Create a Sensor

| Actors Involved  |                                    Admin/Operator                 |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in Admin/Operator request creation of a new Sensor |
|  Post condition  |  A new Sensor is created in the selected Gateway of a Network |
| Nominal Scenario |         Scenario 20.1         |
|     Variants     |               NONE                            |
|    Exceptions    |                        Scenario 20.2, Scenario 20.3, Scenario 20.4, Scenario 20.5               |

#### Scenario 20.1

|  Scenario 20.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Sensor  |
| Post condition |  A new Sensor is created in the selected Gateway|
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the following property of the Sensor: the MAC address, the name, a description, the variable that the Sensor measures, and the unit of the measure |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway, the MAC address, the name, the description, the variable and the unit of the measure of the Sensor   |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code and MAC address of Gateway exist, MAC address of Sensor is not used, and the rest of data is in the right format  |
|       4        | All the conditions are met the Sensor is created in the selected Gateway|

#### Scenario 20.2

|  Scenario 20.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Sensor with wrong data for the Sensor |
| Post condition |  Sensor is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the following property of the Sensor: the MAC address, the name, a description, the variable that the Sensor measures, and the unit of the measure |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway, but inputs wrong data in the MAC address or the name or the description or the variable or the unit of the measure of the Sensor   |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code and MAC address of Gateway exist, MAC address of Sensor is not used, and the rest of data is in the right format  |
|       4        | There is an error in the new data, system shows error |

#### Scenario 20.3

|  Scenario 20.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged Viewer request creation of a new Sensor  |
| Post condition |   Sensor is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the following property of the Sensor: the MAC address, the name, a description, the variable that the Sensor measures, and the unit of the measure |
|       2        | Viewer inserts the Network Code, the MAC address of the Gateway, the MAC address, the name, the description, the variable and the unit of the measure of the Sensor   |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code and MAC address of Gateway exist, MAC address of Sensor is not used, and the rest of data is in the right format  |
|       4        | User is not Admin or Operator, system shows error|

#### Scenario 20.4

|  Scenario 20.4 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Sensor, with nonexistent Network Code or MAC address Gateway  |
| Post condition |   Sensor is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the following property of the Sensor: the MAC address, the name, a description, the variable that the Sensor measures, and the unit of the measure |
|       2        | Admin/Operator inserts the nonexistent Network Code or MAC address of the Gateway and the MAC address, the name, the description, the variable and the unit of the measure of the Sensor   |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code and MAC address of Gateway exist, MAC address of Sensor is not used, and the rest of data is in the right format  |
|       4        | Network Code or MAC address Gateway is not found, system shows error|

#### Scenario 20.5

|  Scenario 20.5 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Sensor, with MAC address of Sensor already in use  |
| Post condition |  Sensor is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the following property of the Sensor: the MAC address, the name, a description, the variable that the Sensor measures, and the unit of the measure |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway, the MAC address, the name, the description, the variable and the unit of the measure of the Sensor, but MAC address of Sensor is already in use |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code and MAC address of Gateway exist, MAC address of Sensor is not used, and the rest of data is in the right format  |
|       4        | MAC address of Sensor is already in use, system shows error|

### Use case 21, UC21 View Measurements of a Sensor

| Actors Involved  |                                    User (Admin, Operator, or Viewer)             |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve Measurements of a specific Sensor  |
|  Post condition  |  System shows all the Measurements requested |
| Nominal Scenario |         Scenario 21.1        |
|     Variants     |                    Scenario 21.2                   |
|    Exceptions    |                        Scenario 21.3                 |

#### Scenario 21.1

|  Scenario 21.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements of a specific Sensor  |
| Post condition | System shows all the Measurements requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Measurements of the selected Sensor |

#### Scenario 21.2

|  Scenario 21.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements of a specific Sensors  |
| Post condition | System shows all the Measurements requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor and at least one between start and end date |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Measurements of the selected Sensor filtered on the optional property |

#### Scenario 21.3

|  Scenario 21.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements of a specific Sensors, but inputs wrong data in Networ Code/MAC address of Gateway/Sensor |
| Post condition | System doesn't find the Sensor, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts wrong data for Network Code or for MAC address of Gateway/Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code/MAC address of Gateway/Sensor doesn't exist, system shows error|

### Use case 22, UC22 View Outliers of a Sensor

| Actors Involved  |                                    User (Admin, Operator, or Viewer)              |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve only Outliers of a specific Sensor  |
|  Post condition  |  System shows all the Outliers requested |
| Nominal Scenario |         Scenario 22.1        |
|     Variants     |                   Scenario 22.2                   |
|    Exceptions    |                        Scenario 22.3                 |

#### Scenario 22.1

|  Scenario 22.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Outliers of a specific Sensor  |
| Post condition | System shows all the Outliers requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Outliers of the selected Sensor |

#### Scenario 22.2

|  Scenario 22.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Outliers of a specific Sensors  |
| Post condition | System shows all the Outliers requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor and at least one between start and end date |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Measurements of the selected Sensor filtered on the optional property |

#### Scenario 22.3

|  Scenario 22.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Outliers of a specific Sensors, but inputs wrong data in Networ Code/MAC address of Gateway/Sensor |
| Post condition | System doesn't find the Sensor, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts wrong data for Network Code or for MAC address of Gateway/Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code/MAC address of Gateway/Sensor doesn't exist, system shows error |

### Use case 23, UC23 View All Stats of a Sensor

| Actors Involved  |                                   User (Admin, Operator, or Viewer)               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve Statistics of a specific Sensor  |
|  Post condition  |  System shows Statistics requested |
| Nominal Scenario |         Scenario 23.1        |
|     Variants     |                    Scenario 23.2                   |
|    Exceptions    |                        Scenario 23.3                 |

#### Scenario 23.1

|  Scenario 23.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Statistics of a specific Sensor  |
| Post condition | System shows Statistics requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Statistics of the selected Sensor |

#### Scenario 23.2

|  Scenario 23.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Statistics of a specific Sensors  |
| Post condition | System shows Statistics requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor and at least one between start and end date |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Statistics of the selected Sensor filtered on the optional property |

#### Scenario 23.3

|  Scenario 23.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Statistics of a specific Sensors, but inputs wrong data in Networ Code/MAC address of Gateway/Sensor |
| Post condition | System doesn't find the Sensor, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts wrong data for Network Code or for MAC address of Gateway/Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code/MAC address of Gateway/Sensor doesn't exist, system shows error|

### Use case 24, UC24 View Measurements of a Network

| Actors Involved  |                                User (Admin, Operator, or Viewer)               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve Measurements for a set of Sensors of a specific Network |
|  Post condition  |  System shows all the Measurements requested |
| Nominal Scenario |         Scenario 24.1        |
|     Variants     |                     Scenario 24.2                   |
|    Exceptions    |                        Scenario 24.3                |

#### Scenario 24.1

|  Scenario 24.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements of a specific Network  |
| Post condition | System shows all the Measurements requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Measurements, a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of Measurements of the Network |

#### Scenario 24.2

|  Scenario 24.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements for a set of Sensors of a specific Network  |
| Post condition | System shows all the Measurements requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Measurements, a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and at least one of the optional property |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of Measurements of the Network filtered on the optional property |

#### Scenario 24.3

|  Scenario 24.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements for a set of Sensors but with a wrong Network Code  |
| Post condition | Network Code doesn't exist, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Measurements, a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a nonexistent Network Code  |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code doesn't exist, system shows error |

### Use case 25, UC25 View all Stats of a Network

| Actors Involved  |                                   User (Admin, Operator, or Viewer)             |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve the Statistics for a set of Sensors of a specific Network |
|  Post condition  |  System shows all the Statistics requested |
| Nominal Scenario |         Scenario 25.1        |
|     Variants     |                    Scenario 25.2                   |
|    Exceptions    |                        Scenario 25.3                  |

#### Scenario 25.1

|  Scenario 25.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve the Statistics of a specific Network  |
| Post condition | System shows all the Statistics requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Statistics, a start date, and a end date of the Statistics |
|       2        | Logged in User inserts a Network Code |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of the Statistics of the Network |

#### Scenario 25.2

|  Scenario 25.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve the Statistics for a set of Sensors of a specific Network  |
| Post condition | System shows all the Statistics requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Statistics, a start date, and a end date of the Statistics |
|       2        | Logged in User inserts a Network Code and at least one of the optional property |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of the Statistics of the Network filtered on the optional property |

#### Scenario 25.3

|  Scenario 25.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve the Statistics for a set of Sensors but with a wrong Network Code  |
| Post condition | Network Code doesn't exist, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Statistics, a start date, and a end date of the Statistics |
|       2        | Logged in User inserts a nonexistent Network Code  |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code doesn't exist, system shows error|

### Use case 26, UC26 View Outliers of a Network

| Actors Involved  |                                   User (Admin, Operator, or Viewer)             |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve only the Outliers for a set of Sensors of a specific Network |
|  Post condition  |  System shows all the Outliers requested |
| Nominal Scenario |         Scenario 26.1        |
|     Variants     |                     Scenario 26.2                   |
|    Exceptions    |                        Scenario 26.3                |

#### Scenario 26.1

|  Scenario 26.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve only the Outliers of a specific Network  |
| Post condition | System shows all the Outliers requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Outliers, a start date, and a end date of the Outliers |
|       2        | Logged in User inserts a Network Code |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of the Outliers of the Network |

#### Scenario 26.2

|  Scenario 26.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve only the Outliers for a set of Sensors of a specific Network  |
| Post condition | System shows all the Outliers requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Outliers, a start date, and a end date of the Outliers |
|       2        | Logged in User inserts a Network Code and at least one of the optional property |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of the Outliers of the Network filtered on the optional property |

#### Scenario 26.3

|  Scenario 26.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve only the Outliers for a set of Sensors but with a wrong Network Code  |
| Post condition | Network Code doesn't exist, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Outliers, a start date, and a end date of the Outliers |
|       2        | Logged in User inserts a nonexistent Network Code  |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code doesn't exist, system shows error |

### Use case 27, UC27 Store Measurement of a Sensor

| Actors Involved  |                                   Admin/Operators             |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in Admin/Operator request to store a Measurement for a Sensor  |
|  Post condition  |  System stores the Measurement |
| Nominal Scenario |         Scenario 27.1        |
|     Variants     |                     NONE                   |
|    Exceptions    |                        Scenario 27.2, Scenario 27.3, Scenario 27.4                |

#### Scenario 27.1

|  Scenario 27.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to store a Measurement for a Sensor  |
| Post condition | System stores the Measurement |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value|
|       2        | Logged in Admin/Operator inserts a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value |
|       3        | System checks if User is logged in, is Admin or Operator and Network Code, MAC address of Gateway and Sensor exists, and Measurement data is in the right format |
|       4        | All conditions are met, system stores the Measurement in the database |

#### Scenario 27.2

|  Scenario 27.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to store a Measurement for a Sensor, but with wrong data |
| Post condition | Wrong data format, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value|
|       2        | Logged in Admin/Operator inserts a Network Code, a MAC address for Gateway and Sensor but inputs wrong data format or in the date of the Measurement or in his value |
|       3        | System checks if User is logged in, is Admin or Operator and Network Code, MAC address of Gateway and Sensor exists, and Measurement data is in the right format |
|       4        | Wrong Data form, system shows error|

#### Scenario 27.3

|  Scenario 27.3  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Viewer request to store a Measurement for a Sensor  |
| Post condition | Viewer has insufficient rights, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value|
|       2        | Logged in Viewer inserts a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value |
|       3        | System checks if User is logged in, is Admin or Operator and Network Code, MAC address of Gateway and Sensor exists, and Measurement data is in the right format |
|       4        | Viewer is not Admin/Operator, system shows error|

#### Scenario 27.4

|  Scenario 27.4  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to store a Measurement for a Sensor, but with wrong data |
| Post condition | Sensor is not found, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value|
|       2        | Logged in Admin/Operator inserts a Network Code, a MAC address for Gateway and Sensor, but one of them doesn't exist |
|       3        | System checks if User is logged in, is Admin or Operator and Network Code, MAC address of Gateway and Sensor exists, and Measurement data is in the right format |
|       4        | Sensor is not found, system shows error|

# Glossary

## Terms

### User

It's the generic User of the GeoControl App:

- Has a name, chosen at the creation of the User.
- Has a password chosen by the User.
- Has one of 3 roles, that must be assigned at the creation of the User, can be: Viewer, Operator or Admin.
  
### Viewer

Role that has the right to only consult the information about the data about the system, but doesn't have acces to user information.

### Operator

Role that can manage Networks, Gateways and insert Measurments, but does not have acces to user-related functionalities.

### Admin

Role that has full access to all resources, including user and network management.

### Network

Is a logical grouping that acts as a container of multiple gateways, does not correspond to a physical device, but is used to organize and manage different groups of devices.

- identified by a unique code.
- a name chosen in its creation.
- a brief description of the Network.

### Gateway

Is a physical device connected with one or more Sensors usign a serial interface, through which receives measured values and timestamps, and also performs the digital conversion of the data from the sensors and transmits them over the Network.

- identified by an unique MAC address.
- has a name chosen in its creation.
- a brief description of the Gateway.

### Sensor

Is a physical device that actually measures a physical quantity.

- identified by an unique MAC address.
- has a name chosen in its creation.
- a brief description of the Sensor.
- the type of variable associated with the Sensor (for example Temperature)
- the unit of the measurements taken by the Sensor (for example Celsius)

### Measurement

Reresents the measurement taken by a Sensor, or stored by Admin/Operator

- has a Timestamp of when it is taken.
- value of the measurement taken.
- the indication if it as an outlier.

### Statistics

Represents the statistics calculated from a group of Measurements by the system.

- a date from when the system started to select measurements.
- a date from when the system stopped to select measurements.
- the calculated value of the mean of the measurements.
- the calculated value of the variance of the measurements.
- the calculated value of the upper threshold for outliers measurements.
- the calculated value of the lower threshold for outliers measurements

### ComputingUnit

System component that computes the Statistics and generates the Tokens.

### Token

used to authenticate and give access to the system to the Users.

- the alphanumeric value of the token.

## Class Diagram

```plantuml
@startuml

' ENUM Role
enum Role {
  Admin
  Operator
  Viewer
}

' CLASSI UTENTI
class User {
  - username
  - type
  - password
}

class Token {
  - string
}

class ComputingUnit {
}

class Measurement {
  - value
  - createdAt
  - isOutlier
}

class Statistics {
  - startDate
  - endDate
  - mean
  - variance
  - upperThreshold
  - lowerThreshold
}

class Network {
  - code
  - name
  - description
}

class Gateway {
  - macAddress
  - name
  - description
}

class Sensor {
  - macAddress
  - name
  - description
  - variable
  - unit
}

' RUOLI SPECIFICI
class Admin
class Operator
class Viewer

' EREDITARIETÀ RUOLI
Admin --|> User 
Operator --|> User
Viewer --|> User

' RELAZIONI TRA CLASSI
User "1" -- "1" Token : gets >
User "*" -- "*" Measurement : views >
User "*" -- "*" Statistics : accesses >

Admin "*" -- "*" Network : manage >
Admin "*" -- "*" User : manage >
Operator "*" -- "*" Network : manage >

User "*" --  "*" Network :consults >

Network *-- "*" Gateway : contains >
Gateway *-- "*" Sensor : connected to <
Sensor "1" -- "*" Measurement : sends >

Measurement "*" -- "*" Statistics : contributes to >

ComputingUnit "1" -- "*" Statistics : computes >
ComputingUnit "1" -- "1" Token : generates >

Operator "1" --  "*" Measurement :stores >
Admin  "1" --  "*" Measurement :stores >


@enduml

```

# System Design

```plantuml
@startuml

class "GeoControl System" as geocontrol{
}

class Network{
}

class Sensors{
}

class Gateway{
}

class "Computing Unit" as cu {
calculateMean()
calculateUpperThreshold()
calculateLowerThreshold()
calculateOutlier()
sensorMeasurements
}

geocontrol o-- Network
Network o-- Gateway
Gateway o-- Sensors
cu --* geocontrol

@enduml
```

# Deployment Diagram

```plantuml

@startuml
' TIPO CORRETTO DI DIAGRAMMA: Deployment
skinparam componentStyle rectangle

node "GeoControl Backend" as Backend {
}

node "GeoControl Frontend" as Frontend {
}

node "GeoControl Server" as Server {
  artifact "statistics computing and measurement storing" as cu
  database "DB" as Database
}

node "User Browser" as Browser {
  
}


artifact Network {

node "Gateway"{
    [network interface] as nw1
    artifact "conversion data" as cd
}
    
node "Sensors"{
}

}

Sensors --> Gateway :sends measurement
nw1 --> Server


Backend --> Server : deploy  
Frontend --> Server : deploy  
Browser --> Server : internet connection
cu -- Database
cd --> nw1 :provides
@enduml

```
