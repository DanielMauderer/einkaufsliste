import { AddItemDto, ItemDto, UpdateItemDto } from '@org/dto';
import { MongooseService } from './mongoose.service';

/**
 * API Service
 * Encapsulates business logic for API endpoints
 */
export class ApiService {
  private mongooseService: MongooseService;

  constructor() {
    this.mongooseService = new MongooseService();
  }

  /**
   * Get welcome message
   * @returns Welcome message object
   */
  async items(): Promise<ItemDto[]> {
    const items = await this.mongooseService.getAllItems();
    return items.map(
      (item) =>
        ({
          id: item._id.toString(),
          name: item.name,
          bought: item.bought,
        } satisfies ItemDto)
    );
  }

  async addItem(item: AddItemDto): Promise<ItemDto> {
    const newItem = await this.mongooseService.addItem(item.name);
    return {
      id: newItem._id.toString(),
      name: newItem.name,
      bought: newItem.bought,
    } satisfies ItemDto;
  }

  async updateItem(id: string, item: UpdateItemDto): Promise<ItemDto> {
    const updatedItem = await this.mongooseService.updateItem(id, item);
    if (!updatedItem) {
      throw new Error('Item not found');
    }
    return {
      id: updatedItem._id.toString(),
      name: updatedItem.name,
      bought: updatedItem.bought,
    } satisfies ItemDto;
  }

  async deleteItem(id: string): Promise<{ success: boolean }> {
    const success = await this.mongooseService.deleteItem(id);
    return { success };
  }
}
