import {
  Box,
  Flex,
  Text,
  Image,
  VStack,
  HStack,
  Input,
  Button,
  Divider,
  Grid
} from "@chakra-ui/react";

const Footer = ({ icon }) => {
  return (
    <Box
      bgGradient="linear(to-br, #9B7CF4, #7E74E8, #C58AF3)"
      color="white"
      pt={6}
      pb={8}
      px={{ base: 6, md: 20 }}
    >
      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        gap={10}
        mb={6}
      >

        <Box maxW="xs">
            <Text fontSize="2xl" fontWeight="bold" letterSpacing="tight" pb="6">
              NewGenNews
            </Text>
          <Text color="gray.100" fontSize="sm" lineHeight="tall">
            Use NGN for latest news of all catagories.
          </Text>
        </Box>

        <Box w={{ base: "100%", md: "auto" }}>
          <Text fontWeight="bold" mb={4} fontSize="lg">
            Stay Updated
          </Text>

          <Flex direction={{ base: "column", sm: "row" }} gap={2}>
            <Input
              placeholder="Enter your Gmail"
              bg="gray.100"
              color="gray.700"
              rounded="2xl"
              border="1px solid"
              borderColor="gray.800"
              px={6}
              py={3}
              _hover={{ transform: "translateY(-2px)" }}
              transition="0.2s"
            />

            <Button
              bg="gray.200"
              color="purple.500"
              border="1px solid"
              borderColor="gray.800"
              px={6}
              py={3}
              rounded="2xl"
              fontSize="lg"
              _hover={{
                bg: "purple.600",
                color: "gray.100",
                transform: "translateY(-2px)",
              }}
              transition="0.2s"
            >
              Subscribe
            </Button>
          </Flex>
        </Box>
      </Flex>

      <Divider borderColor="gray.800" mb={12} />

      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align={{ base: "flex-start", md: "flex-end" }}
        gap={5}
      >
        <Box>
          <HStack spacing={3} mb={6}>
            {["IG", "FB", "X"].map((item) => (
              <Flex
                key={item}
                w="40px"
                h="40px"
                bg="gray.200"
                rounded="full"
                align="center"
                justify="center"
                border="1px solid"
                borderColor="gray.800"
                color="purple.700"
                fontWeight="bold"
                _hover={{
                  bg: "purple.500",
                  color: "gray.50",
                }}
              >
                <Text fontSize="xs">{item}</Text>
              </Flex>
            ))}
          </HStack>

          <Text color="gray.200" fontSize="xs">
            © 2026 NGN Inc. All rights reserved.
          </Text>
        </Box>

        <Grid
          templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }}
          gap={12}
          fontSize="sm"
        >
          <VStack align="start" spacing={3}>
            <Text fontWeight="bold">Company</Text>
            <Text color="gray.200" _hover={{ color: "white"}}>
              About
            </Text>
            <Text color="gray.200" _hover={{ color: "white"}}>
              Blog
            </Text>
            <Text color="gray.200" _hover={{ color: "white"}}>
              Press
            </Text>
          </VStack>

          <VStack align="start" spacing={3}>
            <Text fontWeight="bold">Help</Text>
            <Text color="gray.200" _hover={{ color: "white"}}>
              Support
            </Text>
            <Text color="gray.200" _hover={{ color: "white"}}>
              Privacy Policy
            </Text>
            <Text color="gray.200" _hover={{ color: "white"}}>
              Terms
            </Text>
          </VStack>

          <VStack align="start" spacing={3}>
            <Text fontWeight="bold">Contact Info</Text>
            <Text color="gray.200">pokemon@medicare.app</Text>
            <Text color="gray.200">Ash ketchum, Pallet Town</Text>
          </VStack>
        </Grid>
      </Flex>
    </Box>
  );
};

export default Footer;
