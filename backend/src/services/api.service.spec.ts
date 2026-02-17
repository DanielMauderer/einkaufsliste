import { ApiService } from './api.service';
import { MongooseService } from './mongoose.service';
import { AddItemDto, UpdateItemDto } from '@org/dto';

// Mock the MongooseService
jest.mock('./mongoose.service');

describe('ApiService', () => {
  let apiService: ApiService;
  let mockMongooseService: jest.Mocked<MongooseService>;

  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
    
    // Create a new instance of ApiService
    apiService = new ApiService();
    
    // Get the mocked instance
    mockMongooseService = (apiService as any).mongooseService;
  });

  describe('items', () => {
    it('should return all items', async () => {
      // Arrange
      const mockItems = [
        { _id: '1', name: 'Milk', bought: false },
        { _id: '2', name: 'Bread', bought: true },
      ];
      mockMongooseService.getAllItems = jest.fn().mockResolvedValue(mockItems);

      // Act
      const result = await apiService.items();

      // Assert
      expect(result).toEqual([
        { id: '1', name: 'Milk', bought: false },
        { id: '2', name: 'Bread', bought: true },
      ]);
      expect(mockMongooseService.getAllItems).toHaveBeenCalledTimes(1);
    });
  });

  describe('addItem', () => {
    it('should add a new item', async () => {
      // Arrange
      const newItemDto: AddItemDto = { name: 'Eggs' };
      const mockNewItem = { _id: '3', name: 'Eggs', bought: false };
      mockMongooseService.addItem = jest.fn().mockResolvedValue(mockNewItem);

      // Act
      const result = await apiService.addItem(newItemDto);

      // Assert
      expect(result).toEqual({ id: '3', name: 'Eggs', bought: false });
      expect(mockMongooseService.addItem).toHaveBeenCalledWith('Eggs');
    });
  });

  describe('updateItem', () => {
    it('should update an existing item', async () => {
      // Arrange
      const updateDto: UpdateItemDto = { bought: true };
      const mockUpdatedItem = { _id: '1', name: 'Milk', bought: true };
      mockMongooseService.updateItem = jest.fn().mockResolvedValue(mockUpdatedItem);

      // Act
      const result = await apiService.updateItem('1', updateDto);

      // Assert
      expect(result).toEqual({ id: '1', name: 'Milk', bought: true });
      expect(mockMongooseService.updateItem).toHaveBeenCalledWith('1', updateDto);
    });

    it('should throw error when item not found', async () => {
      // Arrange
      const updateDto: UpdateItemDto = { bought: true };
      mockMongooseService.updateItem = jest.fn().mockResolvedValue(null);

      // Act & Assert
      await expect(apiService.updateItem('999', updateDto)).rejects.toThrow('Item not found');
    });
  });

  describe('deleteItem', () => {
    it('should delete an item successfully', async () => {
      // Arrange
      mockMongooseService.deleteItem = jest.fn().mockResolvedValue(true);

      // Act
      const result = await apiService.deleteItem('1');

      // Assert
      expect(result).toEqual({ success: true });
      expect(mockMongooseService.deleteItem).toHaveBeenCalledWith('1');
    });

    it('should return success false when item not found', async () => {
      // Arrange
      mockMongooseService.deleteItem = jest.fn().mockResolvedValue(false);

      // Act
      const result = await apiService.deleteItem('999');

      // Assert
      expect(result).toEqual({ success: false });
    });
  });
});
