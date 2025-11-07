import { AutomationRule, Order } from '../schemas';
import { orders } from './orders';

export const Pipe17API = {
  getOrders: async (): Promise<Order[]> => {
    return orders;
  },
  getAutomationRules: async (): Promise<AutomationRule[]> => {
    return [];
  },
  updateOrder: async (
    orderId: string,
    orderUpdatePayload: any // @ts-ignore
  ): Promise<Order> => {},
};
