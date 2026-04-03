"use client";

import {
  Box,
  Flex,
  Text,
  Button,
  HStack,
  Container,
  IconButton,
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  VStack,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
} from "@chakra-ui/react";
import { SignInButton, SignUpButton, useUser, useClerk } from "@clerk/nextjs";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function Navbar() {
  const { isSignedIn, user } = useUser();
  const { signOut } = useClerk();
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex={100}
      bg="white"
      borderBottom="1px solid"
      borderColor="stone.200"
      boxShadow="0 1px 3px rgba(0,0,0,0.04)"
    >
      <Container maxW="7xl" px={{ base: 4, md: 8 }}>
        <Flex h="64px" align="center" justify="space-between">
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none" }}>
            <HStack spacing={2}>
              <Box
                w="32px"
                h="32px"
                bg="brand.600"
                borderRadius="2px"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Text color="white" fontWeight="700" fontSize="sm" fontFamily="heading">
                  খ
                </Text>
              </Box>
              <Text
                fontFamily="heading"
                fontWeight="700"
                fontSize="xl"
                color="stone.800"
                letterSpacing="-0.02em"
              >
                ইসকন রেস্তোরাঁ খোঁজ
              </Text>
            </HStack>
          </Link>

          {/* Desktop Nav */}
          <HStack spacing={3} display={{ base: "none", md: "flex" }}>
            {isSignedIn ? (
              <>
                <Menu>
                  <MenuButton>
                    <Avatar
                      size="sm"
                      name={user?.fullName ?? user?.emailAddresses[0]?.emailAddress}
                      src={user?.imageUrl}
                      cursor="pointer"
                      border="2px solid"
                      borderColor="brand.200"
                    />
                  </MenuButton>
                  <MenuList borderRadius="4px" border="1px solid" borderColor="stone.200" shadow="lg">
                    <Box px={3} py={2}>
                      <Text fontWeight="600" fontSize="sm" color="stone.800">
                        {user?.fullName || "My Account"}
                      </Text>
                      <Text fontSize="xs" color="stone.500">
                        {user?.emailAddresses[0]?.emailAddress}
                      </Text>
                    </Box>
                    <MenuDivider />
                    <MenuItem
                      fontSize="sm"
                      onClick={() => router.push("/profile")}
                      _hover={{ bg: "stone.50" }}
                    >
                      My Profile
                    </MenuItem>
                    <MenuDivider />
                    <MenuItem
                      fontSize="sm"
                      color="accent.red"
                      onClick={() => signOut(() => router.push("/"))}
                      _hover={{ bg: "red.50" }}
                    >
                      Sign Out
                    </MenuItem>
                  </MenuList>
                </Menu>
              </>
            ) : (
              <>
                <SignInButton mode="modal">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button variant="solid" size="sm">
                    Register
                  </Button>
                </SignUpButton>
              </>
            )}
          </HStack>

          {/* Mobile Hamburger */}
          <IconButton
            display={{ base: "flex", md: "none" }}
            aria-label="Open menu"
            variant="ghost"
            icon={
              <Box>
                <Box w="20px" h="2px" bg="stone.700" mb="4px" />
                <Box w="20px" h="2px" bg="stone.700" mb="4px" />
                <Box w="14px" h="2px" bg="stone.700" />
              </Box>
            }
            onClick={onOpen}
          />
        </Flex>
      </Container>

      {/* Mobile Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent maxW="260px">
          <DrawerCloseButton />
          <DrawerBody pt={12}>
            <VStack spacing={4} align="stretch">
              {isSignedIn ? (
                <>
                  <HStack spacing={3} p={3} bg="stone.50" borderRadius="4px">
                    <Avatar size="sm" name={user?.fullName ?? ""} src={user?.imageUrl} />
                    <Box>
                      <Text fontWeight="600" fontSize="sm">{user?.fullName}</Text>
                      <Text fontSize="xs" color="stone.500">{user?.emailAddresses[0]?.emailAddress}</Text>
                    </Box>
                  </HStack>
                  <Button
                    variant="ghost"
                    justifyContent="flex-start"
                    onClick={() => { router.push("/profile"); onClose(); }}
                  >
                    My Profile
                  </Button>
                  <Button
                    variant="ghost"
                    color="accent.red"
                    justifyContent="flex-start"
                    onClick={() => { signOut(() => router.push("/")); onClose(); }}
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <SignInButton mode="modal">
                    <Button variant="outline" w="full" onClick={onClose}>Sign In</Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button variant="solid" w="full" onClick={onClose}>Register</Button>
                  </SignUpButton>
                </>
              )}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
