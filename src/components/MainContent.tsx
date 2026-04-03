"use client";

import {
  Container,
  Box,
  Button,
  Flex,
  Text,
  useDisclosure,
  Tooltip,
} from "@chakra-ui/react";
import { useUser, SignInButton } from "@clerk/nextjs";
import { FilterBar } from "./FilterBar";
import { RestaurantGrid } from "./RestaurantGrid";
import { AddRestaurantModal } from "./AddRestaurantModal";
import { useRestaurants } from "@/hooks/useRestaurants";
import { useFilterStore } from "@/store/filterStore";

export function MainContent() {
  const { isSignedIn } = useUser();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { search, division, district, upazila } = useFilterStore();
  const { data } = useRestaurants({ search, division, district, upazila });

  return (
    <Container maxW="7xl" px={{ base: 4, md: 8 }} py={8}>
      {/* Toolbar */}
      <Flex align="center" justify="space-between" mb={4}>
        <Text fontFamily="heading" fontSize="xl" fontWeight="600" color="stone.800">
        Restaurants
        </Text>
        {isSignedIn && (
          <Button variant="solid" size="sm" onClick={onOpen} leftIcon={<span>＋</span>}>
            Add Restaurant
          </Button>
        ) }

      </Flex>

      <FilterBar total={data?.total} />
      <RestaurantGrid />

      <AddRestaurantModal isOpen={isOpen} onClose={onClose} />
    </Container>
  );
}
