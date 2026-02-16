import { PrismaClient, ShoppingItem } from '@prisma/client';
/**
 * Prisma Service
 * Handles MongoDB connection and operations for shopping items using Prisma ORM
 */
export class PrismaService {
  private prisma: PrismaClient;

  constructor(databaseUrl?: string) {
    this.prisma = new PrismaClient();
  }

  /**
   * Connect to the database
   */
  async connect(): Promise<void> {
    try {
      await this.prisma.$connect();
      console.log('Successfully connected to MongoDB via Prisma');
    } catch (error) {
      console.error('Prisma connection error:', error);
      throw error;
    }
  }

  /**
   * Disconnect from the database
   */
  async disconnect(): Promise<void> {
    await this.prisma.$disconnect();
    console.log('Disconnected from MongoDB');
  }

  /**
   * Get all shopping items
   * @returns Array of shopping items
   */
  async getAllItems(): Promise<ShoppingItem[]> {
    return await this.prisma.shoppingItem.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Get a single shopping item by ID
   * @param id Item ID
   * @returns Shopping item or null
   */
  async getItemById(id: string): Promise<ShoppingItem | null> {
    return await this.prisma.shoppingItem.findUnique({
      where: { id },
    });
  }

  /**
   * Add a new shopping item
   * @param name Item name
   * @param bought Initial bought status (default: false)
   * @returns The created shopping item
   */
  async addItem(name: string, bought: boolean = false): Promise<ShoppingItem> {
    return await this.prisma.shoppingItem.create({
      data: {
        name,
        bought,
      },
    });
  }

  /**
   * Update a shopping item
   * @param id Item ID
   * @param updates Partial updates to the item
   * @returns Updated item or null if not found
   */
  async updateItem(
    id: string,
    updates: Partial<Pick<ShoppingItem, 'name' | 'bought'>>
  ): Promise<ShoppingItem | null> {
    try {
      return await this.prisma.shoppingItem.update({
        where: { id },
        data: updates,
      });
    } catch (error) {
      return null;
    }
  }

  /**
   * Toggle the bought status of an item
   * @param id Item ID
   * @returns Updated item or null if not found
   */
  async toggleBought(id: string): Promise<ShoppingItem | null> {
    const item = await this.getItemById(id);
    if (!item) {
      return null;
    }

    return await this.updateItem(id, { bought: !item.bought });
  }

  /**
   * Delete a shopping item
   * @param id Item ID
   * @returns True if deleted, false if not found
   */
  async deleteItem(id: string): Promise<boolean> {
    try {
      await this.prisma.shoppingItem.delete({
        where: { id },
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Delete all shopping items
   * @returns Number of items deleted
   */
  async deleteAllItems(): Promise<number> {
    const result = await this.prisma.shoppingItem.deleteMany({});
    return result.count;
  }

  /**
   * Get items by bought status
   * @param bought Bought status to filter by
   * @returns Array of shopping items
   */
  async getItemsByStatus(bought: boolean): Promise<ShoppingItem[]> {
    return await this.prisma.shoppingItem.findMany({
      where: { bought },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Get count of all items
   * @returns Total number of items
   */
  async getItemCount(): Promise<number> {
    return await this.prisma.shoppingItem.count();
  }

  /**
   * Get Prisma Client instance
   * @returns Prisma Client
   */
  getClient(): PrismaClient {
    return this.prisma;
  }
}
