import { AddItemDto, ItemDto, UpdateItemDto } from '@org/dto';
import { PrismaService } from './prisma.service';

/**
 * API Service
 * Encapsulates business logic for API endpoints
 */
export class ApiService {
  private prismaService: PrismaService;

  constructor() {
    this.prismaService = new PrismaService();
  }

  /**
   * Get welcome message
   * @returns Welcome message object
   */
  async items(): Promise<ItemDto[]> {
    const items = await this.prismaService.getAllItems();
    return items.map((item) => ({
      id: item.id,
      name: item.name,
      bought: item.bought,
    } satisfies ItemDto));
  }

  async addItem(item: AddItemDto): Promise<void> {
    this.prismaService.addItem(item.name);
  }

  async updateItem(id: string, item: UpdateItemDto): Promise<void> {
    this.prismaService.updateItem(id, item);
  }

  async deleteItem(id: string): Promise<void> {
    this.prismaService.deleteItem(id);
  }
}
