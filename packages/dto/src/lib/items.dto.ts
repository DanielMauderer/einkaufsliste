export interface ItemDto {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export interface AddItemDto {
  name: string;
  quantity: number;
  unit: string;
}

export interface UpdateItemDto {
  name: string;
  quantity: number;
  unit: string;
}