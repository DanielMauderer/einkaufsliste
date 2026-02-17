import mongoose from 'mongoose';
import {
  ShoppingItemModel,
  IShoppingItem,
} from '../models/shopping-item.model';

/**
 * Mongoose Service
 * Handles MongoDB connection and operations for shopping items using Mongoose ODM
 */
export class MongooseService {
  private isConnected = false;

  constructor() {
    this.connect();
  }

  /**
   * Connect to MongoDB
   */
  private async connect(): Promise<void> {
    if (this.isConnected) {
      return;
    }

    try {
      const dbUrl =
        process.env.DATABASE_URL || 'mongodb://localhost:27017/einkaufsliste';
      await mongoose.connect(dbUrl);
      this.isConnected = true;
      console.log('Connected');
    } catch (error) {
      console.error('Connection error:', error);
      throw error;
    }
  }

  /**
   * Get all shopping items
   * @returns Array of shopping items
   */
  async getAllItems(): Promise<IShoppingItem[]> {
    await this.connect();
    return await ShoppingItemModel.find()
      .sort({ createdAt: 1 }) // Sort by newest first
      .exec();
  }

  /**
   * Add a new shopping item
   * @param name Item name
   * @returns The created shopping item
   */
  async addItem(name: string): Promise<IShoppingItem> {
    await this.connect();
    const item = new ShoppingItemModel({
      name,
      bought: false,
    });
    return await item.save();
  }

  /**
   * Update a shopping item
   * @param id Item ID
   * @param updates Partial updates to the item
   * @returns Updated item or null if not found
   */
  async updateItem(
    id: string,
    updates: Partial<IShoppingItem>
  ): Promise<IShoppingItem | null> {
    await this.connect();
    try {
      return await ShoppingItemModel.findByIdAndUpdate(
        id,
        updates,
        { new: true } // Return the updated document
      ).exec();
    } catch (error) {
      console.error('Error updating item:', error);
      return null;
    }
  }

  /**
   * Delete a shopping item
   * @param id Item ID
   * @returns True if deleted, false if not found
   */
  async deleteItem(id: string): Promise<boolean> {
    await this.connect();
    try {
      const result = await ShoppingItemModel.findByIdAndDelete(id).exec();
      return result !== null;
    } catch (error) {
      console.error('Error deleting item');
      return false;
    }
  }

  /**
   * Disconnect from the database
   * Should be called when shutting down the application
   */
  async disconnect(): Promise<void> {
    if (this.isConnected) {
      await mongoose.disconnect();
      this.isConnected = false;
      console.log('Disconnected from MongoDB');
    }
  }
}
