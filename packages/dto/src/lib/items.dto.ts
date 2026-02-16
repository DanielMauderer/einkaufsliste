export interface ItemDto {
  id: string;
  name: string;
  bought: boolean;
}

export interface AddItemDto {
  name: string;
}

export interface UpdateItemDto {
  id: string;
  name: string;
  bought: boolean;
}