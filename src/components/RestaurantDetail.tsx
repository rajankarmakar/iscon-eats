"use client";

import {
  Box,
  Container,
  Text,
  VStack,
  HStack,
  Badge,
  Button,
  Image,
  SimpleGrid,
  Skeleton,
  SkeletonText,
  Divider,
  AspectRatio,
  Link as ChakraLink,
  Center,
} from "@chakra-ui/react";
import { useRestaurant } from "@/hooks/useRestaurants";
import { divisions, districts, upazilas } from "@/data/bangladesh";
import Link from "next/link";

function getName(list: { id: string; name: string }[], id: string) {
  return list.find((x) => x.id === id)?.name ?? id;
}

function getGoogleMapsEmbedSrc(mapUrl: string): string | null {
  const fromQuery = (q: string) =>
    `https://www.google.com/maps?output=embed&q=${encodeURIComponent(q)}`;

  try {
    const url = new URL(mapUrl);

    // Already an embed URL (best case)
    if (url.pathname.includes("/maps/embed") || url.searchParams.has("pb") || url.searchParams.get("output") === "embed") {
      return mapUrl;
    }

    const host = url.hostname.toLowerCase();

    // If it’s a Google Maps URL, convert to an embeddable query form.
    if (host.endsWith("google.com") || host === "maps.google.com") {
      const q = url.searchParams.get("q") ?? url.searchParams.get("query");
      if (q) return fromQuery(q);

      // Convert /maps/place/<name>/... into a query
      const placeIdx = url.pathname.indexOf("/maps/place/");
      if (placeIdx >= 0) {
        const after = url.pathname.slice(placeIdx + "/maps/place/".length);
        const place = decodeURIComponent(after.split("/")[0] ?? "").replace(/\+/g, " ").trim();
        if (place) return fromQuery(place);
      }

      // Fallback: try embedding the full URL as a query (not perfect, but works for many cases)
      return fromQuery(mapUrl);
    }

    // Short links (maps.app.goo.gl) generally can’t be embedded without resolving server-side.
    return null;
  } catch {
    // If a plain address/name was stored, embed it as a query.
    const q = mapUrl.trim();
    return q ? fromQuery(q) : null;
  }
}

export function RestaurantDetail({ id }: { id: string }) {
  const { data: restaurant, isLoading, isError } = useRestaurant(id);

  if (isError) {
    return (
      <Container maxW="3xl" py={20} textAlign="center">
        <Text fontSize="4xl" mb={4}>🍽️</Text>
        <Text fontFamily="heading" fontSize="2xl" fontWeight="600" color="stone.700">
          Restaurant not found
        </Text>
        <Text color="stone.400" mt={2} mb={6}>
          This listing may have been removed or the link is incorrect.
        </Text>
        <Link href="/">
          <Button variant="solid" size="sm">← Back to Directory</Button>
        </Link>
      </Container>
    );
  }

  return (
    <Box bg="stone.50" minH="100vh">
      {/* Back bar */}
      <Box bg="white" borderBottom="1px solid" borderColor="stone.200" py={3}>
        <Container maxW="5xl" px={{ base: 4, md: 8 }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <Text fontSize="sm" color="stone.500" _hover={{ color: "brand.600" }} display="inline-flex" alignItems="center" gap={1}>
              ← Back to Directory
            </Text>
          </Link>
        </Container>
      </Box>

      <Container maxW="5xl" px={{ base: 4, md: 8 }} py={8}>
        {isLoading ? (
          <DetailSkeleton />
        ) : restaurant ? (
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} alignItems="start">
            {/* Left: Image */}
            <Box gridColumn={{ md: "span 2" }}>
              <AspectRatio ratio={16 / 9} borderRadius="4px" overflow="hidden" mb={6}>
                {restaurant.imageUrl ? (
                  <Image
                    src={restaurant.imageUrl}
                    alt={restaurant.name}
                    objectFit="cover"
                    w="full"
                    h="full"
                  />
                ) : (
                  <Box
                    bg="stone.100"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    w="full"
                    h="full"
                  >
                    <Text fontSize="6xl" opacity={0.3}>🍽️</Text>
                  </Box>
                )}
              </AspectRatio>

              {/* Map embed */}
              {restaurant.mapUrl && (
                <Box borderRadius="4px" overflow="hidden" border="1px solid" borderColor="stone.200">
                  <Box p={3} bg="white" borderBottom="1px solid" borderColor="stone.100">
                    <Text fontSize="sm" fontWeight="600" color="stone.600">📍 Location</Text>
                  </Box>
                  {getGoogleMapsEmbedSrc(restaurant.mapUrl) ? (
                    <AspectRatio ratio={16 / 7}>
                      <iframe
                        title={`${restaurant.name} map`}
                        src={getGoogleMapsEmbedSrc(restaurant.mapUrl) ?? undefined}
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </AspectRatio>
                  ) : (
                    <Center bg="stone.50" minH="220px">
                      <VStack spacing={1}>
                        <Text fontSize="sm" color="stone.600" fontWeight="600">
                          Map preview unavailable
                        </Text>
                        <Text fontSize="xs" color="stone.400">
                          Open it in Google Maps instead.
                        </Text>
                      </VStack>
                    </Center>
                  )}
                  <Box p={3} bg="white">
                    <ChakraLink href={restaurant.mapUrl} isExternal color="brand.600" fontSize="sm" fontWeight="500">
                      Open in Google Maps ↗
                    </ChakraLink>
                  </Box>
                </Box>
              )}
            </Box>

            {/* Right: Info card */}
            <Box>
              <Box bg="white" border="1px solid" borderColor="stone.200" borderRadius="4px" overflow="hidden">
                {/* Category strip */}
                <Box bg="brand.600" px={4} py={2}>
                  <Text fontSize="xs" color="brand.100" fontWeight="600" textTransform="uppercase" letterSpacing="0.1em">
                    Restaurant
                  </Text>
                </Box>

                <VStack align="stretch" p={5} spacing={4}>
                  {/* Name */}
                  <Text fontFamily="heading" fontSize="2xl" fontWeight="700" color="stone.900" lineHeight="1.2">
                    {restaurant.name}
                  </Text>

                  {/* Location badges */}
                  <HStack flexWrap="wrap" spacing={2}>
                    <Badge bg="brand.50" color="brand.700" px={2} py={1} borderRadius="2px" fontSize="xs">
                      {getName(divisions, restaurant.division)}
                    </Badge>
                    <Badge bg="stone.100" color="stone.600" px={2} py={1} borderRadius="2px" fontSize="xs">
                      {getName(districts, restaurant.district)}
                    </Badge>
                    {restaurant.upazila && (
                      <Badge bg="stone.50" color="stone.500" px={2} py={1} borderRadius="2px" fontSize="xs">
                        {getName(upazilas, restaurant.upazila)}
                      </Badge>
                    )}
                  </HStack>

                  <Divider borderColor="stone.100" />

                  {/* Details */}
                  <VStack align="stretch" spacing={3}>
                    <DetailRow icon="📍" label="Address" value={restaurant.address} />
                    {restaurant.phone && (
                      <DetailRow
                        icon="📞"
                        label="Phone"
                        value={restaurant.phone}
                        href={`tel:${restaurant.phone.replace(/[^\d+]/g, "")}`}
                      />
                    )}
                    {restaurant.addedByName && (
                      <DetailRow icon="👤" label="Listed by" value={restaurant.addedByName} />
                    )}
                    <DetailRow
                      icon="📅"
                      label="Listed on"
                      value={new Date(restaurant.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    />
                  </VStack>

                  {restaurant.mapUrl && (
                    <>
                      <Divider borderColor="stone.100" />
                      <ChakraLink href={restaurant.mapUrl} isExternal style={{ textDecoration: "none" }}>
                        <Button variant="outline" w="full" size="sm" leftIcon={<span>🗺️</span>}>
                          View on Google Maps
                        </Button>
                      </ChakraLink>
                    </>
                  )}
                </VStack>
              </Box>
            </Box>
          </SimpleGrid>
        ) : null}
      </Container>
    </Box>
  );
}

function DetailRow({
  icon,
  label,
  value,
  href,
}: {
  icon: string;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <Box>
      <Text fontSize="10px" fontWeight="600" color="stone.400" textTransform="uppercase" letterSpacing="0.08em" mb={0.5}>
        {label}
      </Text>
      <HStack align="flex-start" spacing={2}>
        <Text fontSize="sm" flexShrink={0}>{icon}</Text>
        {href ? (
          <ChakraLink href={href} fontSize="sm" color="brand.600" lineHeight="1.5">
            {value}
          </ChakraLink>
        ) : (
          <Text fontSize="sm" color="stone.700" lineHeight="1.5">{value}</Text>
        )}
      </HStack>
    </Box>
  );
}

function DetailSkeleton() {
  return (
    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
      <Box gridColumn={{ md: "span 2" }}>
        <Skeleton h="300px" borderRadius="4px" mb={6} />
      </Box>
      <Box>
        <Box bg="white" border="1px solid" borderColor="stone.200" borderRadius="4px" p={5}>
          <Skeleton h="8px" w="60px" mb={4} />
          <SkeletonText noOfLines={3} spacing={3} mb={4} />
          <Skeleton h="24px" w="80px" mb={4} />
          <SkeletonText noOfLines={4} spacing={3} />
        </Box>
      </Box>
    </SimpleGrid>
  );
}
