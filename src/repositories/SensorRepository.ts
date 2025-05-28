import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { SensorDAO } from "@dao/SensorDAO";
import { findOrThrowNotFound, throwBadRequestIfMissingFields, throwConflictIfFound } from "@utils";

export class SensorRepository {
  private repo: Repository<SensorDAO>;

    //TO DO:in all function check for networkID and gatewayMacAddress when connected in database
  
    constructor() {
    this.repo = AppDataSource.getRepository(SensorDAO);
    }
    // Retrieves all sensors associated with a specific gateway and network.
    async getAllSensors(networkCode: string, gatewayMac: string): Promise<SensorDAO[]> {

        return await this.repo.find({ where: { gateway: { macAddress: gatewayMac, network:{code: networkCode}}}, relations: { gateway: true } });
    }

    async createSensor(name:string, 
        macAddress:string, 
        description:string, 
        variable:string, 
        unit:string,
        gatewayMac: string)
      : Promise<SensorDAO> {
        macAddress = macAddress?.trim(); // Trim whitespace from the MAC address
        // Check if any required fields is missing
        throwBadRequestIfMissingFields(
            {macAddress}, // Checks if any of the fields are missing
            (item) => item !== null && item !== undefined, // Validation function: checks if the item is not null or undefined
            ["name", "macAddress", "description", "variable", "unit"], // List of required fields
        );




        // Check if sensor with the same MAC address already exists
        throwConflictIfFound(
            await this.repo.find({ where: { macAddress } }), // Checks if a sensor with the same MAC address already exists
            () => true, // Always true: returns the first found result
            `Sensor with macAddress '${macAddress}' already exists` // Error message if found
        );

        return this.repo.save({
            name: name,
            macAddress: macAddress,
            description: description,
            variable: variable,
            unit: unit,
            gateway: { macAddress: gatewayMac } // Sets the gateway for the sensor
        });
        
    }
  
   // Retrieves a sensor by its MAC address. Throws an error if not found.
async getSensorByMacAddress(macAddress: string, gatewayMac: string): Promise<SensorDAO> {
    
    return findOrThrowNotFound(
        await this.repo.find({ where: { macAddress, gateway:{ macAddress: gatewayMac } }, relations: { gateway: true }  }), // Searches for sensors with the given MAC address
        () => true, // Always true: returns the first found result
        `Sensor with macAddress '${macAddress}' not found` // Error message if not found
    );
}

// Updates a sensor identified by its MAC address with new values.
// Throws an error if the sensor does not exist. Returns the updated sensor.
async updateSensor(
    macAddress: string, 
    newMacAddress: string,
    name: string,
    description: string,
    variable: string,
    unit: string,
    gatewayMac: string
): Promise<SensorDAO> {

    newMacAddress = newMacAddress?.trim(); // Trim whitespace from the new MAC address
    // Check if the sensor with the current MAC address exists
    var existingSensor = await this.getSensorByMacAddress(macAddress, gatewayMac); // Retrieve the existing sensor
    if(newMacAddress !== undefined && newMacAddress !== null && newMacAddress !== "") {
    throwConflictIfFound(
        await this.repo.find({ where: { macAddress: newMacAddress } }), // Checks if a sensor with the new MAC address already exists
        () => true, // Always true: returns the first found result
        `Sensor with macAddress '${newMacAddress}' already exists` // Error message if found
    );
}

    if(newMacAddress === "" || newMacAddress === undefined || newMacAddress === null) {
        newMacAddress = existingSensor.macAddress; // If new MAC address is empty, keep the old one
    }
    if(name === "" || name === undefined || name === null) {
        name = existingSensor.name; // If name is empty, keep the old one
        }
    if(description === "" || description === undefined || description === null) {
        description = existingSensor.description; // If description is empty, keep the old one
        }
    if(variable === "" || variable === undefined || variable === null) {
        variable = existingSensor.variable; // If variable is empty, keep the old one
        }
    if(unit === "" || unit === undefined || unit === null) {
        unit = existingSensor.unit; // If unit is empty, keep the old one
        }

    // Update the sensor fields
    await this.repo.update(existingSensor.macAddress, {
        macAddress: newMacAddress,
        name: name,
        description: description,
        variable: variable,
        unit: unit,
    });
    // Retrieve and return the updated sensor using the new MAC address
    existingSensor = await this.getSensorByMacAddress(newMacAddress, gatewayMac);
    return existingSensor;
}

// Deletes a sensor by its MAC address. Throws an error if not found.
async deleteSensor(macAddress: string, gatewayMac: string): Promise<void> {

    await this.repo.remove(await this.getSensorByMacAddress(macAddress, gatewayMac));
}

}
