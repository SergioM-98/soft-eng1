# Requirements Document - GeoControl

Date:

Version: V1 - description of Geocontrol as described in the swagger

| Version number | Change |
| :------------: | :----: |
| 1.0.1 | Added description as proposted by the team |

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
    - [Use case 2, UC2 Create User](#use-case-2-uc2-create-user)
    - [Use case 3, UC3 View All User Details](#use-case-3-uc3-view-all-user-details)
    - [Use case 4, UC4 View User Details](#use-case-4-uc4-view-user-details)
    - [Use case 5, UC5 Delete User](#use-case-5-uc5-delete-user)
    - [Use case 6, UC6 View All Networks](#use-case-6-uc6-view-all-networks)
    - [Use case 7, UC7 View a Specific Networks](#use-case-7-uc7-view-a-specific-networks)
    - [Use case 8, UC8 Create a Network](#use-case-8-uc8-create-a-network)
    - [Use case 9, UC9 Delete a Network](#use-case-9-uc9-delete-a-network)
    - [Use case 10, UC10 View all Gateway of a Network](#use-case-10-uc10-view-all-gateway-of-a-network)
    - [Use case 11, UC11 View a Gateway of a Network](#use-case-11-uc11-view-a-gateway-of-a-network)
    - [Use case 12, UC12 Delete a Gateway](#use-case-12-uc12-delete-a-gateway)
    - [Use case 13, UC13 Update a Gateway](#use-case-13-uc13-update-a-gateway)
    - [Use case 14, UC14 Create a Gateway](#use-case-14-uc14-create-a-gateway)
    - [Use case 15, UC15 View all Sensor of a Gateway](#use-case-15-uc15-view-all-sensor-of-a-gateway)
    - [Use case 16, UC16 View a Specific Sensor of a Gateway](#use-case-16-uc16-view-a-specific-sensor-of-a-gateway)
    - [Use case 17, UC17 Delete a Sensor](#use-case-17-uc17-delete-a-sensor)
    - [Use case 18, UC18 Update a Sensor](#use-case-18-uc18-update-a-sensor)
    - [Use case 19, UC19 Create a Sensor](#use-case-19-uc19-create-a-sensor)
    - [Use case 20, UC20 View Outliers of a Sensor](#use-case-20-uc20-view-outliers-of-a-sensor)
    - [Use case 21, UC21 View Measurements of a Sensor](#use-case-21-uc21-view-measurements-of-a-sensor)
    - [Use case 22, UC22 View All Stats of a Sensor](#use-case-22-uc22-view-all-stats-of-a-sensor)
    - [Use case 23, UC23 View Measurements of a Network](#use-case-23-uc23-view-measurements-of-a-network)
    - [Use case 24, UC24 View all stats of a Network](#use-case-24-uc24-view-all-stats-of-a-network)
    - [Use case 25, UC25 View Outliers of a Network](#use-case-25-uc25-view-outliers-of-a-network)
    - [Use case 26, UC26 Store Measurement of a Sensor](#use-case-26-uc26-store-measurement-of-a-sensor)
- [Glossary](#glossary)
- [System Design](#system-design)
- [Deployment Diagram](#deployment-diagram)

# Informal description

GeoControl is a software system designed for monitoring physical and environmental variables in various contexts: from hydrogeological analyses of mountain areas to the surveillance of historical buildings, and even the control of internal parameters (such as temperature or lighting) in residential or working environments.

# Business Model 
Funded by Union of Mountain Communities of the Piedmont region, sold as a license to public or private entities. 
The license is sold separatly between public and private, with a free trial of a week for private.
There 3 types of license:
  - free trial license, duration of 1 week, the number of devices is limited to 1 network, 2 Gateway of max 4 sensors.
  After the week is neccesary to buy one of the other 2 license to access the app.
  - base license, duration of 1 year, the number of devices is limited to 1 network, 20 Gateway of max 100 sensors
  After the year is necessary to renew the license or buy a enterprise one.
  - enterprise license, duration of 1 year, the number of devices is not limited.
  After the year is necessary to renew the license.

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

' Sistema esterno rappresentato come rettangolo
rectangle "Payment System"

' Attori
:Admin: ---- (GEOCONTROL)
:Operator: ---- (GEOCONTROL)
:Viewer: ---- (GEOCONTROL)
(GEOCONTROL) ---- :Enviroment:

(GEOCONTROL) ---- "Payment System"
@enduml

```

## Interfaces

|   Actor   | Logical Interface | Physical Interface |
| :-------: | :---------------: | :----------------: |
| Admin | GUI | Internet Connection, Web Browser, Dekstop App |
| Operator  | GUI | Internet Connection (via API), PC |
| Viewer | GUI | Internet Connection, Web browser, PC |
| Enviroment | Indirect interaction through sensor detection | Sensors | 
| Payment System| Paypal, VISA | Internet Connection (API) |

# Stories and personas
Stories and personas
Persona 1 – Davide, tecnico della protezione ambientale locale (Operator)
Davide lavora per una piccola Unione Montana del Piemonte, ed è sempre in giro tra boschi, vallate e sentieri pericolosi.
Usa GeoControl principalmente dal suo laptop mentre è in ufficio, ma gli capita spesso di connettersi dal tablet mentre è sul campo, per controllare in tempo reale cosa stanno rilevando i sensori sulle frane.
Un giorno, grazie a un alert ricevuto mentre stava tornando a casa, ha potuto anticipare l’intervento su una zona che stava cedendo, evitando danni a una strada comunale.

Persona 2 – Serena, ingegnera freelance per il restauro di edifici antichi (Admin)
Serena è una libera professionista molto apprezzata che lavora tra Torino e il Monferrato.
Sta seguendo il monitoraggio di un campanile del ‘700, dove ha installato alcuni sensori di vibrazione e inclinazione.
Utilizza GeoControl per gestire la rete, visualizzare le anomalie, e far partire le analisi automatiche.
Ha scelto la licenza base perché è sufficiente per il numero limitato di sensori, ma ha già avuto un’occasione in cui avrebbe voluto avere più flessibilità: “Mi sa che passo all’enterprise”, ci ha detto durante un workshop.

Persona 3 – Nico, residente curioso con voglia di capire cosa succede sotto casa (Viewer)
Nico ha 24 anni e abita in una casa in collina dove da anni si parla di “frane potenziali”.
Quando ha scoperto che il Comune ha iniziato a usare GeoControl, si è registrato con un profilo Viewer per tenere d’occhio la situazione.
Non ha accesso a tutto, ma gli basta per vedere i grafici dell’umidità del terreno e l’inclinazione rilevata dai sensori vicino casa sua.
Dice che controllare quei dati lo fa sentire “un po’ come se avessi una centrale operativa in tasca”.

Persona 4 – Valentina, imprenditrice agricola che vuole innovare (Admin - Free Trial)
Valentina gestisce una serra hi-tech nelle Langhe dove coltiva erbe officinali.
Ha attivato la licenza di prova di GeoControl per capire se può davvero aiutarla a migliorare i cicli di crescita e risparmiare sull’irrigazione.
Nel giro di 3 giorni ha già collegato 2 gateway con sensori di temperatura e umidità, e ha iniziato a farsi mandare dei report automatici via email.
Dice che il sistema le dà una sensazione di controllo totale, e le piace che “non è una di quelle robe dove devi chiamare l’assistenza ogni 10 minuti”.
Se tutto va bene, intende attivare una licenza annuale prima della fine della settimana.

Persona 5 – Edoardi, sviluppatore hardware di una startup tech di Torino (Third-party service)
Edo ha 29 anni, barba lunga e passione per le cose che “parlano tra loro”.
La sua startup ha creato una nuova linea di sensori ambientali e sta testando l’integrazione con GeoControl tramite le API pubbliche.
Lavora a stretto contatto con Serena (la freelance) e altri tecnici sul territorio per verificare che tutto funzioni perfettamente.
Ha creato uno script che simula i dati dei sensori per testare il comportamento del sistema in condizioni estreme.
Dice che GeoControl è uno dei pochi software con cui “non ti viene voglia di riscrivere tutto da zero”.

# Functional and non functional requirements

## Functional Requirements

|  ID   | Description |
| :---: | :---------: |
|  __FR1__ | __Accounts Management__ |
| FR1.1| User sign-up |
| FR1.2| Login |
| FR1.2.1| Authentication |
| FR1.3| Logout |
| FR1.4| Change password (?)|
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
| FR3.3| Retrieve all gateways of a network |
| FR3.4| Delete a gateway |
|  __FR4__ | __Networks Management__ |
| FR4.1| Create a new network |
| FR4.2| Update a network |
| FR4.3| Retrieve a specific network |
| FR4.4| Retrieve all networks |
| FR4.5| Delete a network |
|  __FR5__ | __Measurements and Statistics Management__ |
| FR5.1| Store measurements for a sensor |
| FR5.2| Retrieve measurements for a set of sensors of a specific network |
| FR5.3| Retrieve only statistics for a set of sensors of a specific network |
| FR5.4| Retrieve only outliers measurements for a set of sensors of a specific network |
| FR5.5| Retrieve measurements for a specific sensor |
| FR5.6| Retrieve statistics for a specific sensor |
| FR5.7| Retrieve only outliers measurements for a specific sensor |
|  __FR6__ | __Stats Computing Management__ |
| FR6.1| Compute mean|
| FR6.2| Compute variance|
| FR6.3| Identify outlier|
| FR6.4| Store stats (?)|
| FR6.5| Update stats (?)|
| FR6.6| Delete stats (?)|
|__FR7__| __Users Management__|
| FR7.1| Show all users|
| FR7.2| Show a specific user|
| FR7.3| Delete a specific user|
|  __FR8__ | __License Management__ |
|  FR7.1| Create license (?)|
|  FR7.2| Update license (?)|
|  FR7.3| License authentication (?)|
|  __FR9__ | __Payment Management__ |
|  FR8.1 | Payment Request (?)|
|  FR8.2 | Provide info payment (?)|

## Non Functional Requirements

|   ID    | Type (efficiency, reliability, ..) | Description | Refers to |
| :-----: | :--------------------------------: | :---------: | :-------: |
|  NFR1   | Reliability | No more than six measurements per year, per sensor, are lost.| FR5,FR6 |
|  NFR2   | Security |  The system must implement a token-based authentication mechanism with distinct user roles (Admin, Operator, Viewer), ensuring that only authorised users can access the corresponding functionalities.|FR1,FR2,FR3,FR4,FR5,FR6,FR7,FR8|
|  NFR3   | Usability |All timestamps must be in ISO 8601, saved in UTC, with the possibility of local client-side conversion.|FR5,FR6,FR7,FR8,FR9|
|NFR4|Usability|A new operator/admin must be able to perform the main operations (such as network, gateway and sensor management) within 2 hours of training.|FR2,FR3,FR4,FR7|
|NFR6|Efficiency|The reading frequency of the sensors is one measurement every 10 minutes; the system must automatically detect and report any anomalies in the frequency.|FR5,FR6|

# Use case diagram and use cases

## Use case diagram

\<define here UML Use case diagram UCD summarizing all use cases, and their relationships>

\<next describe here each use case in the UCD>

### Use case 1, UC1 Login

| Actors Involved |  User |
| :---: | :---: |
| Precondition | User is not logged in the system |
|  | User has already been registered into the system |
| Post Condition | User is logged in |
| Nominal Scenario | Scenario 1.1 |
| Variants |  |
| Exceptions |  |

#### Scenario 1.1

| Scenario 1.1 |  |
| --- | --- |
| Precondition | User is registered in the system |
| Post Condition | User is logged in |
| Step# | Description |
| 1 | System asks for username and password |
| 2 | User inserts username and password |
| 3 | System reads values and compares with registration credentials |
| 4 | If they match, User is Authenticated |

#### Scenario 1.2

| Scenario 1.2 |  |
| --- | --- |
| Precondition | User is not registered in the system |
| Post Condition | User is not logged in |
| Step# | Description |
| 1 | System asks for username and password |
| 2 | User inserts username and password |
| 3 | System reads values and compares with registration credentials |
| 4 | No match is found, so the system throws an error |

### Use case 2, UC2 Create User

### Use case 3, UC3 View All User Details

### Use case 4, UC4 View User Details

### Use case 5, UC5 Delete User

### Use case 6, UC6 View All Networks

### Use case 7, UC7 View a Specific Networks

### Use case 8, UC8 Create a Network

### Use case 9, UC9 Delete a Network

### Use case 10, UC10 View all Gateway of a Network

### Use case 11, UC11 View a Gateway of a Network

### Use case 12, UC12 Delete a Gateway

### Use case 13, UC13 Update a Gateway
<!-- -->
### Use case 14, UC14 Create a Gateway

### Use case 15, UC15 View all Sensor of a Gateway

### Use case 16, UC16 View a Specific Sensor of a Gateway

### Use case 17, UC17 Delete a Sensor

### Use case 18, UC18 Update a Sensor

### Use case 19, UC19 Create a Sensor

### Use case 20, UC20 View Outliers of a Sensor

### Use case 21, UC21 View Measurements of a Sensor

### Use case 22, UC22 View All Stats of a Sensor

### Use case 23, UC23 View Measurements of a Network

### Use case 24, UC24 View all stats of a Network

### Use case 25, UC25 View Outliers of a Network

### Use case 26, UC26 Store Measurement of a Sensor

# Glossary

\<use UML class diagram to define important terms, or concepts in the domain of the application, and their relationships>

\<concepts must be used consistently all over the document, ex in use cases, requirements etc>

# System Design

\<describe here system design>

\<must be consistent with Context diagram>

# Deployment Diagram

\<describe here deployment diagram >
