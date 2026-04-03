"use client";

import {
  Container,
  Box,
  Text,
  VStack,
  HStack,
  Avatar,
  Button,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Input,
  SimpleGrid,
  Divider,
  useToast,
  Spinner,
  Center,
  Badge,
} from "@chakra-ui/react";
import { useUser } from "@clerk/nextjs";
import { useState, useEffect, useRef } from "react";
import { useUserProfile, useUpdateUserProfile } from "@/hooks/useRestaurants";
import { uploadToCloudinary } from "@/lib/cloudinary";

export function ProfileContent() {
  const { user } = useUser();
  const toast = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data: profile, isLoading } = useUserProfile();
  const updateProfile = useUpdateUserProfile();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    imageUrl: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        phone: profile.phone || "",
        email: profile.email || "",
        imageUrl: profile.imageUrl || "",
      });
      if (profile.imageUrl) setImagePreview(profile.imageUrl);
    } else if (user) {
      setForm((prev) => ({
        ...prev,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.emailAddresses[0]?.emailAddress || "",
        imageUrl: user.imageUrl || "",
      }));
      if (user.imageUrl) setImagePreview(user.imageUrl);
    }
  }, [profile, user]);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast({ title: "Image must be under 5MB", status: "error" });
      return;
    }
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  }

  function validateProfile(): boolean {
    const errs: Record<string, string> = {};
    if (form.firstName.length > 100) errs.firstName = "Max 100 characters";
    if (form.lastName.length > 100) errs.lastName = "Max 100 characters";
    if (form.phone.length > 30) errs.phone = "Max 30 characters";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Invalid email address";
    if (form.email.length > 254) errs.email = "Email too long";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSave() {
    if (!validateProfile()) return;

    let imageUrl = form.imageUrl;
    try {
      if (imageFile) {
        setUploading(true);
        imageUrl = await uploadToCloudinary(imageFile);
        setUploading(false);
      }
      await updateProfile.mutateAsync({ ...form, imageUrl });
      toast({ title: "Profile updated!", status: "success", duration: 3000 });
      setImageFile(null);
    } catch {
      setUploading(false);
      toast({ title: "Failed to update profile", status: "error" });
    }
  }

  if (isLoading) {
    return (
      <Center minH="60vh">
        <Spinner color="brand.500" size="lg" />
      </Center>
    );
  }

  const displayName = form.firstName
    ? `${form.firstName} ${form.lastName}`.trim()
    : user?.emailAddresses[0]?.emailAddress || "User";

  return (
    <Box bg="stone.50" minH="100vh">
      {/* Header */}
      <Box bg="stone.900" py={10}>
        <Container maxW="3xl" px={{ base: 4, md: 8 }}>
          <HStack spacing={5}>
            <Box position="relative">
              <Avatar
                size="xl"
                name={displayName}
                src={imagePreview || user?.imageUrl}
                border="3px solid"
                borderColor="brand.400"
                cursor="pointer"
                onClick={() => fileInputRef.current?.click()}
              />
              <Box
                position="absolute"
                bottom={0}
                right={0}
                bg="brand.600"
                borderRadius="full"
                w="24px"
                h="24px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                cursor="pointer"
                onClick={() => fileInputRef.current?.click()}
                fontSize="xs"
              >
                ✏️
              </Box>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageChange}
              />
            </Box>
            <Box>
              <Text fontFamily="heading" fontSize="2xl" fontWeight="700" color="white">
                {displayName}
              </Text>
              <Text color="stone.400" fontSize="sm">
                {user?.emailAddresses[0]?.emailAddress}
              </Text>
              <Badge bg="brand.700" color="brand.100" mt={2} fontSize="xs" px={2} py={0.5} borderRadius="2px">
                Member
              </Badge>
            </Box>
          </HStack>
        </Container>
      </Box>

      <Container maxW="3xl" px={{ base: 4, md: 8 }} py={8}>
        <Box bg="white" border="1px solid" borderColor="stone.200" borderRadius="4px" overflow="hidden">
          <Box px={6} py={4} borderBottom="1px solid" borderColor="stone.100">
            <Text fontFamily="heading" fontSize="lg" fontWeight="600" color="stone.800">
              Profile Information
            </Text>
            <Text fontSize="sm" color="stone.500">
              All fields are optional — add what you&apos;d like to share.
            </Text>
          </Box>

          <VStack align="stretch" p={6} spacing={5}>
            <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
              <FormControl isInvalid={!!formErrors.firstName}>
                <FormLabel fontSize="sm" fontWeight="500" color="stone.700">First Name</FormLabel>
                <Input
                  value={form.firstName}
                  onChange={(e) => setForm((prev) => ({ ...prev, firstName: e.target.value }))}
                  placeholder="First name"
                  maxLength={100}
                />
                <FormErrorMessage>{formErrors.firstName}</FormErrorMessage>
              </FormControl>
              <FormControl isInvalid={!!formErrors.lastName}>
                <FormLabel fontSize="sm" fontWeight="500" color="stone.700">Last Name</FormLabel>
                <Input
                  value={form.lastName}
                  onChange={(e) => setForm((prev) => ({ ...prev, lastName: e.target.value }))}
                  placeholder="Last name"
                  maxLength={100}
                />
                <FormErrorMessage>{formErrors.lastName}</FormErrorMessage>
              </FormControl>
            </SimpleGrid>

            <FormControl isInvalid={!!formErrors.email}>
              <FormLabel fontSize="sm" fontWeight="500" color="stone.700">Email</FormLabel>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="your@email.com"
                maxLength={254}
              />
              <FormErrorMessage>{formErrors.email}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!formErrors.phone}>
              <FormLabel fontSize="sm" fontWeight="500" color="stone.700">Phone</FormLabel>
              <Input
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="+880 1X-XXXXXXXX"
                maxLength={30}
              />
              <FormErrorMessage>{formErrors.phone}</FormErrorMessage>
            </FormControl>

            <Divider borderColor="stone.100" />

            <HStack justify="flex-end">
              <Button
                variant="solid"
                size="sm"
                onClick={handleSave}
                isLoading={updateProfile.isPending || uploading}
                loadingText="Saving..."
              >
                Save Changes
              </Button>
            </HStack>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
}
