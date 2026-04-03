"use client";

import {
  Box,
  Container,
  Text,
  VStack,
  HStack,
  Badge,
} from "@chakra-ui/react";

export function HeroSection() {
  return (
    <Box
      bg="stone.900"
      position="relative"
      overflow="hidden"
      py={{ base: 12, md: 16 }}
    >
      {/* Decorative background pattern */}
      <Box
        position="absolute"
        inset={0}
        opacity={0.04}
        backgroundImage={`repeating-linear-gradient(
          45deg,
          #F97316 0px,
          #F97316 1px,
          transparent 1px,
          transparent 12px
        )`}
        pointerEvents="none"
      />
      {/* Warm gradient overlay */}
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-r, stone.900, transparent, stone.900)"
        opacity={0.6}
        pointerEvents="none"
      />

      <Container maxW="7xl" px={{ base: 4, md: 8 }} position="relative">
        <VStack align="flex-start" spacing={4} maxW="600px">
          <Badge
            bg="brand.600"
            color="white"
            px={3}
            py={1}
            borderRadius="2px"
            fontSize="xs"
            fontWeight="600"
            letterSpacing="0.1em"
            textTransform="uppercase"
          >
            🇧🇩 ISKCON Restaurant Directory Bangladesh
          </Badge>

          <Text
            fontFamily="heading"
            fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
            fontWeight="700"
            color="white"
            lineHeight="1.15"
            letterSpacing="-0.02em"
          >
            Discover Great ISKCON Restaurants{" "}
            <Text as="span" color="brand.400">
              Across Bangladesh
            </Text>
          </Text>

          <Text
            fontSize={{ base: "md", md: "lg" }}
            color="stone.400"
            maxW="480px"
            lineHeight="1.6"
          >
            Explore ISKCON restaurants from every corner of the country — from Dhaka's iconic eateries to entire country.
          </Text>

          <HStack spacing={6} pt={2}>
            {[
              { label: "Division", value: "8" },
              { label: "District", value: "64" },
              { label: "Growing daily", value: "∞" },
            ].map((stat) => (
              <Box key={stat.label}>
                <Text
                  fontFamily="heading"
                  fontSize="2xl"
                  fontWeight="700"
                  color="brand.400"
                  lineHeight="1"
                >
                  {stat.value}
                </Text>
                <Text fontSize="xs" color="stone.500" textTransform="uppercase" letterSpacing="0.06em">
                  {stat.label}
                </Text>
              </Box>
            ))}
          </HStack>
        </VStack>
      </Container>
    </Box>
  );
}
