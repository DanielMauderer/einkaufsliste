import { PrismaClient, ShoppingItem } from '@prisma/client';
/**
 * Prisma Service
 * Handles MongoDB connection and operations for shopping items using Prisma ORM
 */
export class PrismaService {
  private prisma: PrismaClient;

  constructor() {
    // Initialize PrismaClient once with explicit options
    this.prisma = new PrismaClient();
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
   * Add a new shopping item
   * @param name Item name
   * @param bought Initial bought status (default: false)
   * @returns The created shopping item
   */
  async addItem(name: string): Promise<ShoppingItem> {
    return await this.prisma.shoppingItem.create({
      data: {
        name,
        bought: false,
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
   * Disconnect from the database
   * Should be called when shutting down the application
   */
  async disconnect(): Promise<void> {
    await this.prisma.$disconnect();
  }
}
