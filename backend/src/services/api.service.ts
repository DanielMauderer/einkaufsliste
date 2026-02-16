import { AddItemDto, ItemDto, UpdateItemDto } from '@org/dto';

/**
 * API Service
 * Encapsulates business logic for API endpoints
 */
export class ApiService {
  /**
   * Get welcome message
   * @returns Welcome message object
   */
  items(): ItemDto[] {
    return [];
  }

  addItem(item: AddItemDto): void {
    return;
  }

  updateItem(id: string, item: UpdateItemDto): void {
    return;
  }

  deleteItem(id: string): void {
    return;
  }
}
