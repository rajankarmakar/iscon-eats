"use client";

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Input,
  Select,
  Textarea,
  VStack,
  HStack,
  Text,
  Box,
  Image,
  Progress,
  useToast,
  SimpleGrid,
} from "@chakra-ui/react";
import { useState, useRef } from "react";
import { useUser } from "@clerk/nextjs";
import { divisions, getDistrictsByDivision, getUpazilasByDistrict } from "@/data/bangladesh";
import { useCreateRestaurant } from "@/hooks/useRestaurants";
import { uploadToCloudinary } from "@/lib/cloudinary";

interface AddRestaurantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  address: string;
  division: string;
  district: string;
  upazila: string;
  phone: string;
  mapUrl: string;
  imageUrl: string;
}

const initialForm: FormState = {
  name: "", address: "", division: "", district: "",
  upazila: "", phone: "", mapUrl: "", imageUrl: "",
};

export function AddRestaurantModal({ isOpen, onClose }: AddRestaurantModalProps) {
  const { user } = useUser();
  const toast = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const createRestaurant = useCreateRestaurant();

  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const filteredDistricts = form.division ? getDistrictsByDivision(form.division) : [];
  const filteredUpazilas = form.district ? getUpazilasByDistrict(form.district) : [];

  function set(field: keyof FormState, value: string) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "division") { next.district = ""; next.upazila = ""; }
      if (field === "district") { next.upazila = ""; }
      return next;
    });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function validate(): boolean {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Restaurant name is required";
    else if (form.name.trim().length > 200) newErrors.name = "Max 200 characters";
    if (!form.address.trim()) newErrors.address = "Address is required";
    else if (form.address.trim().length > 500) newErrors.address = "Max 500 characters";
    if (!form.division) newErrors.division = "Division is required";
    if (!form.district) newErrors.district = "District is required";
    if (form.phone && form.phone.trim().length > 30) newErrors.phone = "Max 30 characters";
    if (form.mapUrl.trim() && !/^https?:\/\//i.test(form.mapUrl.trim()))
      newErrors.mapUrl = "Must be a valid URL starting with http:// or https://";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast({ title: "Image must be under 5MB", status: "error", isClosable: true });
      return;
    }
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit() {
    if (!validate()) return;

    let imageUrl = form.imageUrl;

    try {
      if (imageFile) {
        setUploading(true);
        setUploadProgress(30);
        imageUrl = await uploadToCloudinary(imageFile);
        setUploadProgress(100);
        setUploading(false);
      }

      await createRestaurant.mutateAsync({
        name: form.name.trim(),
        address: form.address.trim(),
        division: form.division,
        district: form.district,
        upazila: form.upazila || undefined,
        phone: form.phone.trim() || undefined,
        imageUrl: imageUrl || undefined,
        mapUrl: form.mapUrl.trim() || undefined,
        // @ts-expect-error extra field for display
        addedByName: user?.fullName || user?.emailAddresses[0]?.emailAddress,
      });

      toast({
        title: "Restaurant added!",
        description: `${form.name} has been listed successfully.`,
        status: "success",
        duration: 4000,
        isClosable: true,
      });

      setForm(initialForm);
      setImageFile(null);
      setImagePreview("");
      onClose();
    } catch {
      setUploading(false);
      toast({ title: "Failed to add restaurant", status: "error", isClosable: true });
    }
  }

  function handleClose() {
    setForm(initialForm);
    setErrors({});
    setImageFile(null);
    setImagePreview("");
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="xl" scrollBehavior="inside">
      <ModalOverlay bg="blackAlpha.500" backdropFilter="blur(4px)" />
      <ModalContent borderRadius="4px" mx={4}>
        <ModalHeader
          fontFamily="heading"
          fontSize="xl"
          fontWeight="600"
          borderBottom="1px solid"
          borderColor="stone.100"
          pb={4}
        >
          Add a Restaurant
        </ModalHeader>
        <ModalCloseButton />

        <ModalBody py={6}>
          <VStack spacing={5} align="stretch">
            {/* Name */}
            <FormControl isInvalid={!!errors.name} isRequired>
              <FormLabel fontSize="sm" fontWeight="500" color="stone.700">Restaurant Name</FormLabel>
              <Input
                placeholder="e.g. Star Kabab & Restaurant"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                maxLength={200}
              />
              <FormErrorMessage>{errors.name}</FormErrorMessage>
            </FormControl>

            {/* Address */}
            <FormControl isInvalid={!!errors.address} isRequired>
              <FormLabel fontSize="sm" fontWeight="500" color="stone.700">Address</FormLabel>
              <Textarea
                placeholder="Full address..."
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                rows={2}
                resize="none"
                maxLength={500}
              />
              <FormErrorMessage>{errors.address}</FormErrorMessage>
            </FormControl>

            {/* Division / District */}
            <SimpleGrid columns={2} spacing={4}>
              <FormControl isInvalid={!!errors.division} isRequired>
                <FormLabel fontSize="sm" fontWeight="500" color="stone.700">Division</FormLabel>
                <Select
                  placeholder="Select division"
                  value={form.division}
                  onChange={(e) => set("division", e.target.value)}
                >
                  {divisions.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </Select>
                <FormErrorMessage>{errors.division}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.district} isRequired>
                <FormLabel fontSize="sm" fontWeight="500" color="stone.700">District</FormLabel>
                <Select
                  placeholder="Select district"
                  value={form.district}
                  onChange={(e) => set("district", e.target.value)}
                  isDisabled={!form.division}
                >
                  {filteredDistricts.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </Select>
                <FormErrorMessage>{errors.district}</FormErrorMessage>
              </FormControl>
            </SimpleGrid>

            {/* Upazila / Phone */}
            <SimpleGrid columns={2} spacing={4}>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="500" color="stone.700">
                  Upazila <Text as="span" color="stone.400" fontWeight="400">(optional)</Text>
                </FormLabel>
                <Select
                  placeholder="Select upazila"
                  value={form.upazila}
                  onChange={(e) => set("upazila", e.target.value)}
                  isDisabled={!form.district || filteredUpazilas.length === 0}
                >
                  {filteredUpazilas.map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </Select>
              </FormControl>

              <FormControl isInvalid={!!errors.phone}>
                <FormLabel fontSize="sm" fontWeight="500" color="stone.700">
                  Phone <Text as="span" color="stone.400" fontWeight="400">(optional)</Text>
                </FormLabel>
                <Input
                  placeholder="+880 1X-XXXXXXXX"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  maxLength={30}
                />
                <FormErrorMessage>{errors.phone}</FormErrorMessage>
              </FormControl>
            </SimpleGrid>

            {/* Map URL */}
            <FormControl isInvalid={!!errors.mapUrl}>
              <FormLabel fontSize="sm" fontWeight="500" color="stone.700">
                Google Maps URL <Text as="span" color="stone.400" fontWeight="400">(optional)</Text>
              </FormLabel>
              <Input
                placeholder="https://maps.google.com/..."
                value={form.mapUrl}
                onChange={(e) => set("mapUrl", e.target.value)}
                maxLength={2048}
              />
              <FormErrorMessage>{errors.mapUrl}</FormErrorMessage>
            </FormControl>

            {/* Image Upload */}
            <FormControl>
              <FormLabel fontSize="sm" fontWeight="500" color="stone.700">
                Restaurant Image <Text as="span" color="stone.400" fontWeight="400">(optional)</Text>
              </FormLabel>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageChange}
              />
              {imagePreview ? (
                <Box position="relative">
                  <Image
                    src={imagePreview}
                    alt="Preview"
                    borderRadius="4px"
                    maxH="160px"
                    objectFit="cover"
                    w="full"
                  />
                  <Button
                    size="xs"
                    position="absolute"
                    top={2}
                    right={2}
                    colorScheme="red"
                    onClick={() => { setImageFile(null); setImagePreview(""); }}
                  >
                    Remove
                  </Button>
                </Box>
              ) : (
                <Box
                  border="2px dashed"
                  borderColor="stone.300"
                  borderRadius="4px"
                  p={6}
                  textAlign="center"
                  cursor="pointer"
                  onClick={() => fileInputRef.current?.click()}
                  _hover={{ borderColor: "brand.400", bg: "brand.50" }}
                  transition="all 0.15s"
                >
                  <Text fontSize="2xl">🍽️</Text>
                  <Text fontSize="sm" color="stone.500" mt={1}>
                    Click to upload (max 5MB)
                  </Text>
                </Box>
              )}
              {uploading && (
                <Progress
                  value={uploadProgress}
                  size="xs"
                  colorScheme="orange"
                  mt={2}
                  borderRadius="full"
                />
              )}
            </FormControl>
          </VStack>
        </ModalBody>

        <ModalFooter borderTop="1px solid" borderColor="stone.100" gap={3}>
          <Button variant="outline" onClick={handleClose} size="sm">
            Cancel
          </Button>
          <Button
            variant="solid"
            onClick={handleSubmit}
            isLoading={createRestaurant.isPending || uploading}
            loadingText="Saving..."
            size="sm"
          >
            Add Restaurant
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
