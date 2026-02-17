import mongoose, { Schema, Document, Types } from 'mongoose';

/**
 * ShoppingItem Interface
 * Defines the structure of a shopping item
 */
export interface IShoppingItem extends Document {
  _id: Types.ObjectId;
  name: string;
  bought: boolean;
  createdAt: Date;
}

/**
 * ShoppingItem Schema
 * MongoDB schema definition for shopping items
 */
const ShoppingItemSchema = new Schema<IShoppingItem>(
  {
    name: {
      type: String,
      required: true,
    },
    bought: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

/**
 * ShoppingItem Model
 * Mongoose model for shopping items
 */
export const ShoppingItemModel = mongoose.model<IShoppingItem>(
  'ShoppingItem',
  ShoppingItemSchema
);
