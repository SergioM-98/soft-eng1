# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

- [Test Report](#test-report)
- [Contents](#contents)
- [Dependency graph](#dependency-graph)
- [Integration approach](#integration-approach)
- [Tests](#tests)
- [Coverage](#coverage)
  - [Coverage of FR](#coverage-of-fr)
  - [Coverage white box](#coverage-white-box)

# Dependency graph

     <report the here the dependency graph of EzElectronics>

# Integration approach

    <Write here the integration sequence you adopted, in general terms (top down, bottom up, mixed) and as sequence

    (ex: step1: unit A, step 2: unit A+B, step 3: unit A+B+C, etc)>

    <Some steps may  correspond to unit testing (ex step1 in ex above)>

    <One step will  correspond to API testing, or testing unit route.js>

# Tests

| Test case name                                   | Object(s) tested         | Test level   | Technique used                |
|--------------------------------------------------|-------------------------|--------------|-------------------------------|
| Create network (success)                         | NetworkRepository, API  | Unit, API    | WB/statement, BB/equivalence  |
| Create network (conflict)                        | NetworkRepository, API  | Unit, API    | WB/branch, BB/boundary        |
| Create network (missing fields)                  | NetworkRepository, API  | Unit, API    | WB/branch, BB/boundary        |
| Get all networks                                 | NetworkRepository, API  | Unit, API    | WB/statement                  |
| Get network by code (success)                    | NetworkRepository, API  | Unit, API    | WB/statement                  |
| Get network by code (not found)                  | NetworkRepository, API  | Unit, API    | WB/branch, BB/boundary        |
| Update network (success)                         | NetworkRepository, API  | Unit, API    | WB/statement                  |
| Update network (not found)                       | NetworkRepository, API  | Unit, API    | WB/branch                     |
| Update network (conflict)                        | NetworkRepository, API  | Unit, API    | WB/branch, BB/boundary        |
| Update network (missing fields)                  | NetworkRepository, API  | Unit, API    | WB/branch, BB/boundary        |
| Delete network (success)                         | NetworkRepository, API  | Unit, API    | WB/statement                  |
| Delete network (not found)                       | NetworkRepository, API  | Unit, API    | WB/branch                     |
| Delete network twice (e2e)                       | API                     | API          | BB/boundary                   |
| Unauthorized access                              | API                     | API          | BB/boundary                   |
| Error handling (generic DB error)                | NetworkRepository       | Unit         | WB/branch                     |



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
