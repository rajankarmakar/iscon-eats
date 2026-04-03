"use client";

import {
  Box,
  Flex,
  Input,
  Select,
  Button,
  InputGroup,
  InputLeftElement,
  HStack,
  Text,
  Badge,
  IconButton,
  Collapse,
  useDisclosure,
} from "@chakra-ui/react";
import { useFilterStore } from "@/store/filterStore";
import { divisions, getDistrictsByDivision, getUpazilasByDistrict } from "@/data/bangladesh";
import { useCallback, useEffect, useState } from "react";

interface FilterBarProps {
  total?: number;
}

export function FilterBar({ total }: FilterBarProps) {
  const {
    search, division, district, upazila,
    setSearch, setDivision, setDistrict, setUpazila,
    resetFilters,
  } = useFilterStore();

  const [inputValue, setInputValue] = useState(search);
  const { isOpen, onToggle } = useDisclosure({ defaultIsOpen: true });

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setSearch(inputValue), 350);
    return () => clearTimeout(timer);
  }, [inputValue, setSearch]);

  const filteredDistricts = division ? getDistrictsByDivision(division) : [];
  const filteredUpazilas = district ? getUpazilasByDistrict(district) : [];

  const hasActiveFilters = !!(search || division || district || upazila);

  const handleReset = useCallback(() => {
    resetFilters();
    setInputValue("");
  }, [resetFilters]);

  const activeFilterCount = [search, division, district, upazila].filter(Boolean).length;

  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="stone.200"
      borderRadius="4px"
      overflow="hidden"
      mb={6}
    >
      {/* Header */}
      <Flex
        px={4}
        py={3}
        align="center"
        justify="space-between"
        borderBottom={isOpen ? "1px solid" : "none"}
        borderColor="stone.100"
        cursor="pointer"
        onClick={onToggle}
        _hover={{ bg: "stone.50" }}
        transition="background 0.15s"
      >
        <HStack spacing={3}>
          <Text fontWeight="600" fontSize="sm" color="stone.700" letterSpacing="0.04em" textTransform="uppercase">
          Filter & Search
          </Text>
          {activeFilterCount > 0 && (
            <Badge colorScheme="orange" variant="solid" fontSize="xs">
              {activeFilterCount} active
            </Badge>
          )}
        </HStack>
        <HStack spacing={3}>
          {total !== undefined && (
            <Text fontSize="sm" color="stone.500">
              {total} restaurant{total !== 1 ? "s" : ""}
            </Text>
          )}
          <Box
            transform={isOpen ? "rotate(180deg)" : "rotate(0deg)"}
            transition="transform 0.2s"
            color="stone.400"
            fontSize="xs"
          >
            ▼
          </Box>
        </HStack>
      </Flex>

      <Collapse in={isOpen} animateOpacity>
        <Box p={4}>
          <Flex
            gap={3}
            direction={{ base: "column", md: "row" }}
            wrap={{ base: "nowrap", lg: "nowrap" }}
            align={{ md: "flex-end" }}
          >
            {/* Search */}
            <Box flex="2" minW={{ base: "full", md: "220px" }}>
              <Text fontSize="xs" fontWeight="500" color="stone.500" mb={1} textTransform="uppercase" letterSpacing="0.06em">
              Search
              </Text>
              <InputGroup size="sm">
                <InputLeftElement pointerEvents="none" color="stone.400" fontSize="sm">
                  🔍
                </InputLeftElement>
                <Input
                  placeholder="Name, address or phone..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  fontSize="sm"
                  pl={8}
                />
              </InputGroup>
            </Box>

            {/* Division */}
            <Box flex="1" minW={{ base: "full", md: "150px" }}>
              <Text fontSize="xs" fontWeight="500" color="stone.500" mb={1} textTransform="uppercase" letterSpacing="0.06em">
              Division
              </Text>
              <Select
                size="sm"
                placeholder="All divisions"
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                fontSize="sm"
              >
                {divisions.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </Select>
            </Box>

            {/* District */}
            <Box flex="1" minW={{ base: "full", md: "150px" }}>
              <Text fontSize="xs" fontWeight="500" color="stone.500" mb={1} textTransform="uppercase" letterSpacing="0.06em">
              District
              </Text>
              <Select
                size="sm"
                placeholder="All districts"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                isDisabled={!division}
                fontSize="sm"
              >
                {filteredDistricts.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </Select>
            </Box>

            {/* Upazila */}
            <Box flex="1" minW={{ base: "full", md: "150px" }}>
              <Text fontSize="xs" fontWeight="500" color="stone.500" mb={1} textTransform="uppercase" letterSpacing="0.06em">
              Upazila
              </Text>
              <Select
                size="sm"
                placeholder="All upazilas"
                value={upazila}
                onChange={(e) => setUpazila(e.target.value)}
                isDisabled={!district || filteredUpazilas.length === 0}
                fontSize="sm"
              >
                {filteredUpazilas.map((u) => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </Select>
            </Box>

            {/* Reset */}
            {hasActiveFilters && (
              <Box pt={{ base: 0, md: "20px" }}>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleReset}
                  color="stone.500"
                  fontSize="xs"
                  _hover={{ color: "accent.red", bg: "red.50" }}
                  w={{ base: "full", md: "auto" }}
                >
                  Clear all
                </Button>
              </Box>
            )}
          </Flex>
        </Box>
      </Collapse>
    </Box>
  );
}
