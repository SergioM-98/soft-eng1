# Requirements Document - GeoControl

Date:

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
      - [Scenario 14.1](#scenario-141)
      - [Scenario 14.2](#scenario-142)
      - [Scenario 14.3](#scenario-143)
      - [Scenario 14.4](#scenario-144)
      - [Scenario 14.5](#scenario-145)
    - [Use case 15, UC15 View all Sensor of a Gateway](#use-case-15-uc15-view-all-sensor-of-a-gateway)
      - [Scenario 15.1](#scenario-151)
      - [Scenario 15.2](#scenario-152)
    - [Use case 16, UC16 View a Specific Sensor of a Gateway](#use-case-16-uc16-view-a-specific-sensor-of-a-gateway)
      - [Scenario 16.1](#scenario-161)
      - [Scenario 16.2](#scenario-162)
    - [Use case 17, UC17 Delete a Sensor](#use-case-17-uc17-delete-a-sensor)
      - [Scenario 17.1](#scenario-171)
      - [Scenario 17.2](#scenario-172)
      - [Scenario 17.3](#scenario-173)
    - [Use case 18, UC18 Update a Sensor](#use-case-18-uc18-update-a-sensor)
      - [Scenario 18.1](#scenario-181)
      - [Scenario 18.2](#scenario-182)
      - [Scenario 18.3](#scenario-183)
      - [Scenario 18.4](#scenario-184)
      - [Scenario 18.5](#scenario-185)
    - [Use case 19, UC19 Create a Sensor](#use-case-19-uc19-create-a-sensor)
      - [Scenario 19.1](#scenario-191)
      - [Scenario 19.2](#scenario-192)
      - [Scenario 19.3](#scenario-193)
      - [Scenario 19.4](#scenario-194)
      - [Scenario 19.5](#scenario-195)
    - [Use case 20, UC20 View Measurements of a Sensor](#use-case-20-uc20-view-measurements-of-a-sensor)
      - [Scenario 20.1](#scenario-201)
      - [Scenario 20.2](#scenario-202)
      - [Scenario 20.3](#scenario-203)
    - [Use case 21, UC21 View Outliers of a Sensor](#use-case-21-uc21-view-outliers-of-a-sensor)
      - [Scenario 21.1](#scenario-211)
      - [Scenario 21.2](#scenario-212)
      - [Scenario 21.3](#scenario-213)
    - [Use case 22, UC22 View All Stats of a Sensor](#use-case-22-uc22-view-all-stats-of-a-sensor)
      - [Scenario 22.1](#scenario-221)
      - [Scenario 22.2](#scenario-222)
      - [Scenario 22.3](#scenario-223)
    - [Use case 23, UC23 View Measurements of a Network](#use-case-23-uc23-view-measurements-of-a-network)
      - [Scenario 23.1](#scenario-231)
      - [Scenario 23.2](#scenario-232)
      - [Scenario 23.3](#scenario-233)
    - [Use case 24, UC24 View all Stats of a Network](#use-case-24-uc24-view-all-stats-of-a-network)
      - [Scenario 24.1](#scenario-241)
      - [Scenario 24.2](#scenario-242)
      - [Scenario 24.3](#scenario-243)
    - [Use case 25, UC25 View Outliers of a Network](#use-case-25-uc25-view-outliers-of-a-network)
      - [Scenario 25.1](#scenario-251)
      - [Scenario 25.2](#scenario-252)
      - [Scenario 25.3](#scenario-253)
    - [Use case 26, UC26 Store Measurement of a Sensor](#use-case-26-uc26-store-measurement-of-a-sensor)
      - [Scenario 26.1](#scenario-261)
      - [Scenario 26.2](#scenario-262)
      - [Scenario 26.3](#scenario-263)
      - [Scenario 26.4](#scenario-264)
- [Glossary](#glossary)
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

| Actors Involved  |                                    Admin/Operator                 |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in Admin/Operator request creation of a new Gateway |
|  Post condition  |  A new Gateway is created in a specified Network |
| Nominal Scenario |         Scenario 14.1         |
|     Variants     |               NONE                            |
|    Exceptions    |                        Scenarios 14.2, 14.3, 14.4, 14.5    |

#### Scenario 14.1

|  Scenario 14.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Gateway |
| Post condition |  A new Gateway is created in the specified Network |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the following propriety of the Gateway: the MAC address, the name, and a description |
|       2        | Admin/Operator inserts the Network Code, the MAC address, the name and a description of the Gateway                               |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code exists and MAC Address is not used|
|       4        | All the conditions are met, the Gateway is created in the selected Network |

#### Scenario 14.2

|  Scenario 14.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Gateway, with wrong data for the Gateway |
| Post condition |  Gateway is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the following propriety of the Gateway: the MAC address, the name, and a description |
|       2        | Admin/Operator inserts the Network Code, but wrong data or for the MAC address or for the name or for the description of the Gateway  |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code exists and MAC Address is not used |
|       4        | There is an error in the new data, system shows error |

#### Scenario 14.3

|  Scenario 14.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged Viewer request creation of a new Gateway |
| Post condition |  Gateway is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the following propriety of the Gateway: the MAC address, the name, and a description |
|       2        | Viewer inserts the Network Code, the MAC address, the name and a description of the Gateway                               |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code exists and MAC Address is not used|
|       4        | User is not Admin or Operator, system shows error |

#### Scenario 14.4

|  Scenario 14.4 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Gateway with nonexistent Network Code |
| Post condition |   Gateway is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the following propriety of the Gateway: the MAC address, the name, and a description |
|       2        | Admin/Operator inserts the MAC address, the name and a description of the Gateway but a wrong Network Code            |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code exists and MAC Address is not used |
|       4        | Network Code is not found, system shows error|

#### Scenario 14.5

|  Scenario 14.5 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Gateway with MAC address already in use |
| Post condition |   Gateway is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the following propriety of the Gateway: the MAC address, the name, and a description |
|       2        | Admin/Operator inserts the Network Code, the MAC address, the name and a description of the Gateway, but MAC address of Gateway is already in use |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code exists and MAC Address is not used |
|       4        | MAC adress already in use, system shows error |

### Use case 15, UC15 View all Sensor of a Gateway

| Actors Involved  |                                    User               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve all the Sensors of a Gateway |
|  Post condition  |  System shows all the Sensors of the requested Gateway |
| Nominal Scenario |         Scenario 15.1        |
|     Variants     |                     NONE                   |
|    Exceptions    |                        Scenario 15.2                   |

#### Scenario 15.1

|  Scenario 15.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve all the Sensors of a Gateway |
| Post condition |  System displays a list of Sensors of the selected Gateway |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the MAC address of the Gateway |
|       2        | User inserts the Code of the Network, and the MAC address of the Gateway                             |
|       3        | System checks if User is logged in and if Newtork Code and MAC Address of Gateway exists |
|       4        | All the conditions are met, so the system returns the list of Sensors of the selected Gateway |

#### Scenario 15.2

|  Scenario 15.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve all the Sensors of a Gateway, with a nonexistent Network Code/MAC address |
| Post condition |  Systems doesn't retrieve the Sensors, and shows an error  |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, and the MAC address of the Gateway |
|       2        | Users inserts a wrong Code of the Network or a wrong MAC address of the Gateway                             |
|       3        | System checks if User is logged in and if Newtork Code and MAC Address of Gateway exists |
|       4        |  Network Code/MAC address not found, system shows error |

### Use case 16, UC16 View a Specific Sensor of a Gateway

| Actors Involved  |                                    User               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve a specified Sensor of a Gateway |
|  Post condition  |  System shows the Sensor of the requested Gateway |
| Nominal Scenario |         Scenario 16.1        |
|     Variants     |                     NONE                   |
|    Exceptions    |                        Scenario 16.2              |

#### Scenario 16.1

|  Scenario 16.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve a specified Sensor of a Gateway |
|  Post condition  |  System shows the Sensor of the requested Gateway |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor |
|       2        | User inserts the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor                         |
|       3        | System checks if User is logged in, and if Newtork Code, MAC Address of Gateway and the MAC address of the Sensor exists  |
|       4        | All the conditions are met, so the system shows the requested Sensor data |

#### Scenario 16.2

|  Scenario 16.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve a specified Sensor of a Gateway, with a nonexistent Network Code/MAC address of Gateway/Sensor |
| Post condition |  Systems doesn't retrieve the Sensor, and shows an error  |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor |
|       2        | User inserts wrong data for the Code of the Network or the MAC address of the Gateway or the MAC address of the Sensor                              |
|       3        | System checks if User is logged in, and if Newtork Code, MAC Address of Gateway and the MAC address of the Sensor exists |
|       4        |  Network Code/MAC address of Gateway/Sensor not found, system shows error |

### Use case 17, UC17 Delete a Sensor

| Actors Involved  |                                    Admin/Operator                 |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in Admin/Operator request to Delete a Sensor |
|  Post condition  |  Sensor is deleted from the system |
| Nominal Scenario |         Scenario 17.1         |
|     Variants     |               NONE                            |
|    Exceptions    |                        Scenarios 17.2, 17.3, 17.4                 |

#### Scenario 17.1

|  Scenario 17.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to Delete a Sensor |
| Post condition |  Sensor is deleted from the system |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway and of the Sensor                              |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist |
|       4        | All the conditions are met, the Sensor is deleted from the system |

#### Scenario 17.2

|  Scenario 17.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged Viewer request to Delete a Sensor |
| Post condition | Sensor is not deleted from the system, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor |
|       2        | Viewer inserts the Network Code, the MAC address of the Gateway and of the Sensor     |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist |
|       4        | User is not Admin or Operator, system shows error |

#### Scenario 17.3

|  Scenario 17.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to Delete a Sensor with nonexistent Network Code/MAC addres of Gateway/Sensor |
| Post condition |  Sensor is not deleted from the system, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway and the MAC address of the Sensor |
|       2        | Admin/Operator inserts wrong data for the Network Code or the MAC address of the Gateway/Sensor                                 |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist  |
|       4        | Network Code/MAC address of Gateway/Sensor is not found, system shows error |

### Use case 18, UC18 Update a Sensor

| Actors Involved  |                                    Admin/Operator                 |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in Admin/Operator request to update data of a Sensor |
|  Post condition  |  Sensor is updated to the new data |
| Nominal Scenario |         Scenario 18.1         |
|     Variants     |               NONE                            |
|    Exceptions    |                        Scenarios 18.2, 18.3, 18.4, 18.5                  |

#### Scenario 18.1

|  Scenario 18.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to update data of a Sensor|
| Post condition |   Sensor is updated to the new data |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway, the MAC address of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway and of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist, and if the MAC address of Sensor is already in use |
|       4        | All the conditions are met the Sensor data is updated with the new informations |

#### Scenario 18.2

|  Scenario 18.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to update data of a Sensor but inserts wrong new data|
| Post condition |   Sensor is not updated to the new data, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway, the MAC address of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway and of the Sensor, but inputs wrong data or in the new MAC address of the Sensor or in the new Name or in the new Description |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist, and if the MAC address of Sensor is already in use |
|       4        | There is an error in the new data, system shows error |

#### Scenario 18.3

|  Scenario 18.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged Viewer request to update data of a Sensor |
| Post condition |  Sensor is not updated to the new data, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway, the MAC address of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       2        | Viewer inserts the Network Code, the MAC address of the Gateway and of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist, and if the MAC address of Sensor is already in use |
|       4        | User is not Admin or Operator, system shows error |

#### Scenario 18.4

|  Scenario 18.4 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to updata data of a Sensor with nonexistent Network Code/MAC addres of Gateway/Sensor |
| Post condition |  Sensor is not updated to the new data, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway, the MAC address of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       2        | Admin/Operator inserts wrong data of the Network Code or the MAC address of the Gateway/Sensor|
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist, and if the MAC address of Sensor is already in use |
|       4        | Network Code/MAC address of Gateway/Sensor is not found, system shows error |

#### Scenario 18.5

|  Scenario 18.5 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to updata data of a Sensor with MAC addres of Sensor already in use |
| Post condition |  Sensor is not updated to the new data, system shows an error |
|     Step#      |                                Description                                 |
|       1        |  System asks for the Code of the Network, the MAC address of the Gateway, the MAC address of the Sensor, the new MAC address of the Sensor, the new Name, and a new Description |
|       2        | Admin/Operator inserts an already used new MAC address for the Sensor|
|       3        | System checks if User is logged in, is Admin or Operator, Network Code, MAC address of Gateway and Sensor exist, and if the MAC address of Sensor is already in use |
|       4        | New MAC address of Sensor already in use, system shows error|

### Use case 19, UC19 Create a Sensor

| Actors Involved  |                                    Admin/Operator                 |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in Admin/Operator request creation of a new Sensor |
|  Post condition  |  A new Sensor is created in the selected Gateway of a Network |
| Nominal Scenario |         Scenario 19.1         |
|     Variants     |               NONE                            |
|    Exceptions    |                        Scenarios 19.2, 19.3, 19.4, 19.5               |

#### Scenario 19.1

|  Scenario 19.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Sensor  |
| Post condition |  A new Sensor is created in the selected Gateway|
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the following propriety of the Sensor: the MAC address, the name, a description, the variable that the Sensor measures, and the unit of the measure |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway, the MAC address, the name, the description, the variable and the unit of the measure of the Sensor   |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code and MAC address of Gateway exist, MAC address of Sensor is not used, and the rest of data is in the right format  |
|       4        | All the conditions are met the Sensor is created in the selected Gateway|

#### Scenario 19.2

|  Scenario 19.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Sensor with wrong data for the Sensor |
| Post condition |  Sensor is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the following propriety of the Sensor: the MAC address, the name, a description, the variable that the Sensor measures, and the unit of the measure |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway, but inputs wrong data in the MAC address or the name or the description or the variable or the unit of the measure of the Sensor   |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code and MAC address of Gateway exist, MAC address of Sensor is not used, and the rest of data is in the right format  |
|       4        | There is an error in the new data, system shows error |

#### Scenario 19.3

|  Scenario 19.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged Viewer request creation of a new Sensor  |
| Post condition |   Sensor is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the following propriety of the Sensor: the MAC address, the name, a description, the variable that the Sensor measures, and the unit of the measure |
|       2        | Viewer inserts the Network Code, the MAC address of the Gateway, the MAC address, the name, the description, the variable and the unit of the measure of the Sensor   |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code and MAC address of Gateway exist, MAC address of Sensor is not used, and the rest of data is in the right format  |
|       4        | User is not Admin or Operator, system shows error|

#### Scenario 19.4

|  Scenario 19.4 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Sensor, with nonexistent Network Code or MAC address Gateway  |
| Post condition |   Sensor is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the following propriety of the Sensor: the MAC address, the name, a description, the variable that the Sensor measures, and the unit of the measure |
|       2        | Admin/Operator inserts the nonexistent Network Code or MAC address of the Gateway and the MAC address, the name, the description, the variable and the unit of the measure of the Sensor   |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code and MAC address of Gateway exist, MAC address of Sensor is not used, and the rest of data is in the right format  |
|       4        | Network Code or MAC address Gateway is not found, system shows error|

#### Scenario 19.5

|  Scenario 19.5 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request creation of a new Sensor, with MAC address of Sensor already in use  |
| Post condition |  Sensor is not created, system shows an error |
|     Step#      |                                Description                                 |
|       1        | System asks for the Code of the Network, the MAC address of the Gateway and the following propriety of the Sensor: the MAC address, the name, a description, the variable that the Sensor measures, and the unit of the measure |
|       2        | Admin/Operator inserts the Network Code, the MAC address of the Gateway, the MAC address, the name, the description, the variable and the unit of the measure of the Sensor, but MAC address of Sensor is already in use |
|       3        | System checks if User is logged in, is Admin or Operator, Network Code and MAC address of Gateway exist, MAC address of Sensor is not used, and the rest of data is in the right format  |
|       4        | MAC adress of Sensor is already in use, system shows error|

### Use case 20, UC20 View Measurements of a Sensor

| Actors Involved  |                                    User               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve Measurements of a specific Sensor  |
|  Post condition  |  System shows all the Measurements requested |
| Nominal Scenario |         Scenario 20.1        |
|     Variants     |                    Scenario 20.2                   |
|    Exceptions    |                        Scenario 20.3                 |

#### Scenario 20.1

|  Scenario 20.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements of a specific Sensor  |
| Post condition | System shows all the Measurements requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Measurements of the selected Sensor |

#### Scenario 20.2

|  Scenario 20.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements of a specific Sensors  |
| Post condition | System shows all the Measurements requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor and at least one between start and end date |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Measurements of the selected Sensor filtered on the optional property |

#### Scenario 20.3

|  Scenario 20.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements of a specific Sensors, but inputs wrong data in Networ Code/MAC adress of Gateway/Sensor |
| Post condition | System doesn't found the Sensor, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts wrong data for Network Code or for MAC address of Gateway/Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code/MAC adress of Gateway/Sensor doesn't exist, system shows error|

### Use case 21, UC21 View Outliers of a Sensor

| Actors Involved  |                                    User               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve only Outliers of a specific Sensor  |
|  Post condition  |  System shows all the Outliers requested |
| Nominal Scenario |         Scenario 21.1        |
|     Variants     |                   Scenario 21.2                   |
|    Exceptions    |                        Scenario 21.3                 |

#### Scenario 21.1

|  Scenario 21.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Outliers of a specific Sensor  |
| Post condition | System shows all the Outliers requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Outliers of the selected Sensor |

#### Scenario 21.2

|  Scenario 21.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Outliers of a specific Sensors  |
| Post condition | System shows all the Outliers requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor and at least one between start and end date |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Measurements of the selected Sensor filtered on the optional property |

#### Scenario 21.3

|  Scenario 21.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Outliers of a specific Sensors, but inputs wrong data in Networ Code/MAC adress of Gateway/Sensor |
| Post condition | System doesn't found the Sensor, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts wrong data for Network Code or for MAC address of Gateway/Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code/MAC adress of Gateway/Sensor doesn't exist, system shows error |

### Use case 22, UC22 View All Stats of a Sensor

| Actors Involved  |                                    User               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve Statistics of a specific Sensor  |
|  Post condition  |  System shows Statistics requested |
| Nominal Scenario |         Scenario 22.1        |
|     Variants     |                    Scenario 22.2                   |
|    Exceptions    |                        Scenario 22.3                 |

#### Scenario 22.1

|  Scenario 22.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Statistics of a specific Sensor  |
| Post condition | System shows Statistics requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Statistics of the selected Sensor |

#### Scenario 22.2

|  Scenario 22.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Statistics of a specific Sensors  |
| Post condition | System shows Statistics requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and a MAC address for Gateway and Sensor and at least one between start and end date |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code exists, system shows a list of Statistics of the selected Sensor filtered on the optional property |

#### Scenario 22.3

|  Scenario 22.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Statistics of a specific Sensors, but inputs wrong data in Networ Code/MAC adress of Gateway/Sensor |
| Post condition | System doesn't found the Sensor, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, optionally also a start date, and a end date of the Measurements |
|       2        | Logged in User inserts wrong data for Network Code or for MAC address of Gateway/Sensor |
|       3        | System checks if User is logged in and Network Code, MAC address of Gateway and Sensor exists |
|       4        | Network Code/MAC adress of Gateway/Sensor doesn't exist, system shows error|

### Use case 23, UC23 View Measurements of a Network

| Actors Involved  |                                    User               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve Measurements for a set of Sensors of a specific Network |
|  Post condition  |  System shows all the Measurements requested |
| Nominal Scenario |         Scenario 23.1        |
|     Variants     |                     Scenario 23.2                   |
|    Exceptions    |                        Scenario 23.3                |

#### Scenario 23.1

|  Scenario 23.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements of a specific Network  |
| Post condition | System shows all the Measurements requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Measurements, a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of Measurements of the Network |

#### Scenario 23.2

|  Scenario 23.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements for a set of Sensors of a specific Network  |
| Post condition | System shows all the Measurements requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Measurements, a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a Network Code and at least one of the optional proprerty |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of Measurements of the Network filtered on the optional property |

#### Scenario 23.3

|  Scenario 23.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve Measurements for a set of Sensors but with a wrong Network Code  |
| Post condition | Network Code doesn't exist, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Measurements, a start date, and a end date of the Measurements |
|       2        | Logged in User inserts a nonexistent Network Code  |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code doesn't exist, system shows error |

### Use case 24, UC24 View all Stats of a Network

| Actors Involved  |                                    User               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve the Statistics for a set of Sensors of a specific Network |
|  Post condition  |  System shows all the Statistics requested |
| Nominal Scenario |         Scenario 24.1        |
|     Variants     |                    Scenario 24.2                   |
|    Exceptions    |                        Scenario 24.3                  |

#### Scenario 24.1

|  Scenario 24.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve the Statistics of a specific Network  |
| Post condition | System shows all the Statistics requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Statistics, a start date, and a end date of the Statistics |
|       2        | Logged in User inserts a Network Code |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of the Statistics of the Network |

#### Scenario 24.2

|  Scenario 24.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve the Statistics for a set of Sensors of a specific Network  |
| Post condition | System shows all the Statistics requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Statistics, a start date, and a end date of the Statistics |
|       2        | Logged in User inserts a Network Code and at least one of the optional proprerty |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of the Statistics of the Network filtered on the optional property |

#### Scenario 24.3

|  Scenario 24.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve the Statistics for a set of Sensors but with a wrong Network Code  |
| Post condition | Network Code doesn't exist, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Statistics, a start date, and a end date of the Statistics |
|       2        | Logged in User inserts a nonexistent Network Code  |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code doesn't exist, system shows error|

### Use case 25, UC25 View Outliers of a Network

| Actors Involved  |                                    User               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in User request to retrieve only the Outliers for a set of Sensors of a specific Network |
|  Post condition  |  System shows all the Outliers requested |
| Nominal Scenario |         Scenario 25.1        |
|     Variants     |                     Scenario 25.2                   |
|    Exceptions    |                        Scenario 25.3                |

#### Scenario 25.1

|  Scenario 25.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve only the Outliers of a specific Network  |
| Post condition | System shows all the Outliers requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Outliers, a start date, and a end date of the Outliers |
|       2        | Logged in User inserts a Network Code |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of the Outliers of the Network |

#### Scenario 25.2

|  Scenario 25.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve only the Outliers for a set of Sensors of a specific Network  |
| Post condition | System shows all the Outliers requested |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Outliers, a start date, and a end date of the Outliers |
|       2        | Logged in User inserts a Network Code and at least one of the optional proprerty |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code exists, system shows a list of the Outliers of the Network filtered on the optional property |

#### Scenario 25.3

|  Scenario 25.3 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in User request to retrieve only the Outliers for a set of Sensors but with a wrong Network Code  |
| Post condition | Network Code doesn't exist, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, and optionally a list of MAC address of the Sensors to filter the Outliers, a start date, and a end date of the Outliers |
|       2        | Logged in User inserts a nonexistent Network Code  |
|       3        | System checks if User is logged in and Network Code exists |
|       4        | Network Code doesn't exist, system shows error |

### Use case 26, UC26 Store Measurement of a Sensor

| Actors Involved  |                                   Admin/Operators             |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | Logged in Admin/Operator request to store a Measurement for a Sensor  |
|  Post condition  |  System stores the Measurement |
| Nominal Scenario |         Scenario 26.1        |
|     Variants     |                     NONE                   |
|    Exceptions    |                        Scenarios 26.2, 26.3, 26.4                |

#### Scenario 26.1

|  Scenario 26.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to store a Measurement for a Sensor  |
| Post condition | System stores the Measurement |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value|
|       2        | Logged in Admin/Operator inserts a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value |
|       3        | System checks if User is logged in, is Admin or Operator and Network Code, MAC address of Gateway and Sensor exists, and Measurement data is in the right format |
|       4        | All conditions are met, system stores the Measurement in the database |

#### Scenario 26.2

|  Scenario 26.2  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to store a Measurement for a Sensor, but with wrong data |
| Post condition | Wrong data format, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value|
|       2        | Logged in Admin/Operator inserts a Network Code, a MAC address for Gateway and Sensor but inputs wrong data format or in the date of the Measurement or in his value |
|       3        | System checks if User is logged in, is Admin or Operator and Network Code, MAC address of Gateway and Sensor exists, and Measurement data is in the right format |
|       4        | Wrong Data form, system shows error|

#### Scenario 26.3

|  Scenario 26.3  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Viewer request to store a Measurement for a Sensor  |
| Post condition | Viewer has insufficients rights, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value|
|       2        | Logged in Viewer inserts a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value |
|       3        | System checks if User is logged in, is Admin or Operator and Network Code, MAC address of Gateway and Sensor exists, and Measurement data is in the right format |
|       4        | Viewer is not Admin/Operator, system shows error|

#### Scenario 26.4

|  Scenario 26.4  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | Logged in Admin/Operator request to store a Measurement for a Sensor, but with wrong data |
| Post condition | Sensor is not found, system shows an error |
|     Step#      |                                Description                                 |
|       1        | Systems asks for a Network Code, a MAC address for Gateway and Sensor, the date of the Measurement and his value|
|       2        | Logged in Admin/Operator inserts a Network Code, a MAC address for Gateway and Sensor, but one of them doesn't exist |
|       3        | System checks if User is logged in, is Admin or Operator and Network Code, MAC address of Gateway and Sensor exists, and Measurement data is in the right format |
|       4        | Sensor is not found, system shows error|

# Glossary

\<use UML class diagram to define important terms, or concepts in the domain of the application, and their relationships>

\<concepts must be used consistently all over the document, ex in use cases, requirements etc>

# System Design

\<describe here system design>

\<must be consistent with Context diagram>

# Deployment Diagram

\<describe here deployment diagram >
