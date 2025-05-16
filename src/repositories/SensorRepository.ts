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

    async getAllSensors(): Promise<SensorDAO[]> {
        return this.repo.find();
    }

    async createSensor(name:string, 
      macAddress:string, 
      description:string, 
      variable:string, 
      unit:string)
      : Promise<SensorDAO> {
        // Check if any required fields is missing
        throwBadRequestIfMissingFields(
            {name, macAddress, description, variable, unit}, // Checks if any of the fields are missing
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
        });
        
    }
  
   // Retrieves a sensor by its MAC address. Throws an error if not found.
async getSensorByMacAddress(macAddress: string): Promise<SensorDAO> {
    
    return findOrThrowNotFound(
        await this.repo.find({ where: { macAddress } }), // Searches for sensors with the given MAC address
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
    unit: string
): Promise<SensorDAO> {
    
    // Check if any required fields is missing
    throwBadRequestIfMissingFields(
        { macAddress, newMacAddress, name, description, variable, unit }, // Checks if any of the fields are missing
        (item) => item !== null && item !== undefined, // Validation function: checks if the item is not null or undefined
        ["macAddress", "newMacAddress", "name", "description", "variable", "unit"], // List of required fields
    );

    // Check if the sensor with the current MAC address exists
    var existingSensor = await this.getSensorByMacAddress(macAddress); // Retrieve the existing sensor
    throwConflictIfFound(
        await this.repo.find({ where: { macAddress: newMacAddress } }), // Checks if a sensor with the new MAC address already exists
        () => true, // Always true: returns the first found result
        `Sensor with macAddress '${newMacAddress}' already exists` // Error message if found
    );

    if(newMacAddress === "") {
        newMacAddress = existingSensor.macAddress; // If new MAC address is empty, keep the old one
    }
    if(name === "") {
        name = existingSensor.name; // If name is empty, keep the old one
        }
    if(description === "") {
        description = existingSensor.description; // If description is empty, keep the old one
        }
    if(variable === "") {
        variable = existingSensor.variable; // If variable is empty, keep the old one
        }
    if(unit === "") {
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
    existingSensor = await this.getSensorByMacAddress(newMacAddress);
    return existingSensor;
}

// Deletes a sensor by its MAC address. Throws an error if not found.
async deleteSensor(macAddress: string): Promise<void> {

    // Check if any required fields is missing
    throwBadRequestIfMissingFields(
        { macAddress }, // Checks if the MAC address is provided   
        (item) => item !== null && item !== undefined, // Validation function: checks if the item is not null or undefined
        ["macAddress"], // List of required fields
    );
    
    await this.repo.remove(await this.getSensorByMacAddress(macAddress));
}

}
