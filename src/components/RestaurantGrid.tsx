"use client";

import {
  SimpleGrid,
  Box,
  Text,
  Button,
  HStack,
  VStack,
  Center,
  Spinner,
} from "@chakra-ui/react";
import { RestaurantCard, RestaurantCardSkeleton } from "./RestaurantCard";
import { useRestaurants } from "@/hooks/useRestaurants";
import { useFilterStore } from "@/store/filterStore";
import { useState } from "react";

export function RestaurantGrid() {
  const { search, division, district, upazila } = useFilterStore();
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useRestaurants({
    search, division, district, upazila, page,
  });

  // Reset to page 1 when filters change
  // (handled via key prop on parent or useEffect if needed)

  if (isError) {
    return (
      <Center py={16}>
        <VStack spacing={3}>
          <Text fontSize="3xl">⚠️</Text>
          <Text color="stone.500" fontWeight="500">Failed to load restaurants</Text>
          <Text fontSize="sm" color="stone.400">Please check your connection and try again</Text>
        </VStack>
      </Center>
    );
  }

  if (isLoading) {
    return (
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing={5}>
        {Array.from({ length: 8 }).map((_, i) => (
          <RestaurantCardSkeleton key={i} />
        ))}
      </SimpleGrid>
    );
  }

  if (!data || data.restaurants.length === 0) {
    return (
      <Center py={20}>
        <VStack spacing={4}>
          <Text fontSize="4xl">🍽️</Text>
          <Text fontFamily="heading" fontSize="xl" fontWeight="600" color="stone.700">
            No restaurants found
          </Text>
          <Text fontSize="sm" color="stone.400" textAlign="center" maxW="300px">
            Try adjusting your filters or search terms to find what you&apos;re looking for.
          </Text>
        </VStack>
      </Center>
    );
  }

  return (
    <Box>
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing={5}>
        {data.restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant._id} restaurant={restaurant} />
        ))}
      </SimpleGrid>

      {/* Pagination */}
      {data.totalPages > 1 && (
        <HStack justify="center" mt={10} spacing={2}>
          <Button
            size="sm"
            variant="outline"
            isDisabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            ← Previous
          </Button>
          <HStack spacing={1}>
            {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((p) => (
              <Button
                key={p}
                size="sm"
                variant={p === page ? "solid" : "ghost"}
                onClick={() => setPage(p)}
                minW="36px"
              >
                {p}
              </Button>
            ))}
          </HStack>
          <Button
            size="sm"
            variant="outline"
            isDisabled={page === data.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next →
          </Button>
        </HStack>
      )}
    </Box>
  );
}
