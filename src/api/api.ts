import { AutomationRule, Order, OrderSchema } from '../schemas';
import * as fs from 'fs';
import * as path from 'path';

export const Pipe17API = {
  getOrders: async (): Promise<Order[]> => {
    const ordersFilePath = path.join(__dirname, '..', '..', 'orders.json');
    const ordersData = JSON.parse(fs.readFileSync(ordersFilePath, 'utf-8'));
    return ordersData.map((order: any) => OrderSchema.parse(order));
  },
  getAutomationRules: async (): Promise<AutomationRule[]> => {
    return [];
  },
  updateOrder: async (
    orderId: string,
    orderUpdatePayload: any // @ts-ignore
  ): Promise<Order> => {},
};
