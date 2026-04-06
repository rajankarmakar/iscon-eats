"use client";

import {
  Box,
  Text,
  Badge,
  HStack,
  VStack,
  Image,
  Flex,
  AspectRatio,
  Skeleton,
} from "@chakra-ui/react";
import Link from "next/link";
import { IRestaurant } from "@/types";
import { divisions, districts } from "@/data/bangladesh";

interface RestaurantCardProps {
  restaurant: IRestaurant;
}

function getDivisionName(id: string) {
  return divisions.find((d) => d.id === id)?.name ?? id;
}
function getDistrictName(id: string) {
  return districts.find((d) => d.id === id)?.name ?? id;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const phoneHref = restaurant.phone
    ? `tel:${restaurant.phone.replace(/[^\d+]/g, "")}`
    : null;

  return (
    <Link href={`/restaurants/${restaurant._id}`} style={{ textDecoration: "none", display: "block", height: "100%" }}>
      <Box
        bg="white"
        border="1px solid"
        borderColor="stone.200"
        borderRadius="4px"
        overflow="hidden"
        h="full"
        display="flex"
        flexDirection="column"
        cursor="pointer"
        transition="all 0.22s ease"
        _hover={{
          transform: "translateY(-2px)",
          boxShadow: "0 12px 28px rgba(0,0,0,0.09)",
          borderColor: "brand.300",
        }}
      >
        {/* Image */}
        <AspectRatio ratio={16 / 9} flexShrink={0}>
          {restaurant.imageUrl ? (
            <Image
              src={restaurant.imageUrl}
              alt={restaurant.name}
              objectFit="cover"
              w="full"
              h="full"
              fallback={<PlaceholderImage name={restaurant.name} />}
            />
          ) : (
            <PlaceholderImage name={restaurant.name} />
          )}
        </AspectRatio>

        {/* Content */}
        <VStack align="stretch" p={4} spacing={2} flex={1}>
          {/* Location badges */}
          <HStack spacing={1} flexWrap="wrap">
            <Badge
              bg="brand.50"
              color="brand.700"
              fontSize="10px"
              px={2}
              py="2px"
              borderRadius="2px"
              fontWeight="500"
            >
              {getDivisionName(restaurant.division)}
            </Badge>
            <Badge
              bg="stone.100"
              color="stone.600"
              fontSize="10px"
              px={2}
              py="2px"
              borderRadius="2px"
              fontWeight="500"
            >
              {getDistrictName(restaurant.district)}
            </Badge>
            {restaurant.upazila && (
              <Badge
                bg="stone.50"
                color="stone.500"
                fontSize="10px"
                px={2}
                py="2px"
                borderRadius="2px"
                fontWeight="400"
              >
                {restaurant.upazila}
              </Badge>
            )}
          </HStack>

          {/* Name */}
          <Text
            fontFamily="heading"
            fontWeight="600"
            fontSize="lg"
            color="stone.800"
            lineHeight="1.3"
            noOfLines={2}
          >
            {restaurant.name}
          </Text>

          {/* Address */}
          <Text fontSize="sm" color="stone.500" noOfLines={2} flex={1}>
            📍 {restaurant.address}
          </Text>

          {/* Phone */}
          {restaurant.phone && phoneHref && (
            <Text
              as="span"
              fontSize="sm"
              color="brand.600"
              fontWeight="500"
              cursor="pointer"
              role="link"
              tabIndex={0}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                window.location.href = phoneHref;
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  event.stopPropagation();
                  window.location.href = phoneHref;
                }
              }}
            >
              📞 {restaurant.phone}
            </Text>
          )}

          {/* Footer */}
          <Flex
            align="center"
            justify="space-between"
            pt={2}
            mt="auto"
            borderTop="1px solid"
            borderColor="stone.100"
          >
            <Text fontSize="xs" color="stone.400">
              {new Date(restaurant.createdAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </Text>
            <Text
              fontSize="xs"
              color="brand.600"
              fontWeight="600"
              letterSpacing="0.04em"
              textTransform="uppercase"
            >
              View Details →
            </Text>
          </Flex>
        </VStack>
      </Box>
    </Link>
  );
}

function PlaceholderImage({ name }: { name: string }) {
  const colors = [
    "#EA580C", "#D97706", "#16A34A", "#0284C7", "#7C3AED", "#DB2777",
  ];
  const color = colors[name.charCodeAt(0) % colors.length];
  const initial = name.charAt(0).toUpperCase();

  return (
    <Box
      w="full"
      h="full"
      bg={`${color}15`}
      display="flex"
      alignItems="center"
      justifyContent="center"
      borderBottom="3px solid"
      borderColor={`${color}40`}
    >
      <Text
        fontFamily="heading"
        fontSize="4xl"
        fontWeight="700"
        color={color}
        opacity={0.8}
      >
        {initial}
      </Text>
    </Box>
  );
}

export function RestaurantCardSkeleton() {
  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="stone.200"
      borderRadius="4px"
      overflow="hidden"
    >
      <AspectRatio ratio={16 / 9}>
        <Skeleton w="full" h="full" />
      </AspectRatio>
      <VStack align="stretch" p={4} spacing={3}>
        <HStack spacing={1}>
          <Skeleton h="18px" w="70px" borderRadius="2px" />
          <Skeleton h="18px" w="55px" borderRadius="2px" />
        </HStack>
        <Skeleton h="24px" w="80%" />
        <Skeleton h="16px" w="100%" />
        <Skeleton h="16px" w="60%" />
      </VStack>
    </Box>
  );
}
