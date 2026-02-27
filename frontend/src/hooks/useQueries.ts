import { useQuery, useMutation } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Category, CustomerInfo, OrderItem } from '../backend';

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProductsByCategory(category: Category) {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['products', 'category', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({
      customerInfo,
      items,
    }: {
      customerInfo: CustomerInfo;
      items: OrderItem[];
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.placeOrder(customerInfo, items);
    },
  });
}

export function useGetOrder(orderId: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['order', orderId?.toString()],
    queryFn: async () => {
      if (!actor || orderId === null) return null;
      return actor.getOrder(orderId);
    },
    enabled: !!actor && !isFetching && orderId !== null,
  });
}
