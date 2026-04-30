import { AppDataSource } from "../config/database";
import { Room, Vehicle, Asset } from "../entities/Facilities";
import { Repository } from "typeorm";

export class FacilityService {
  private roomRepo: Repository<Room>;
  private vehicleRepo: Repository<Vehicle>;
  private assetRepo: Repository<Asset>;

  constructor() {
    this.roomRepo = AppDataSource.getRepository(Room);
    this.vehicleRepo = AppDataSource.getRepository(Vehicle);
    this.assetRepo = AppDataSource.getRepository(Asset);
  }

  // Rooms
  async getRooms() {
    return await this.roomRepo.find();
  }

  async createRoom(data: Partial<Room>) {
    const room = this.roomRepo.create(data);
    return await this.roomRepo.save(room);
  }

  // Vehicles
  async getVehicles() {
    return await this.vehicleRepo.find();
  }

  async createVehicle(data: Partial<Vehicle>) {
    const vehicle = this.vehicleRepo.create(data);
    return await this.vehicleRepo.save(vehicle);
  }

  // Assets
  async getAssets() {
    return await this.assetRepo.find();
  }

  async createAsset(data: Partial<Asset>) {
    const asset = this.assetRepo.create(data);
    return await this.assetRepo.save(asset);
  }
}
