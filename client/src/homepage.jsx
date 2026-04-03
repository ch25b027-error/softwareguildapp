import React from 'react'
import { Input, Box, Button, Heading, Text } from "@chakra-ui/react";

const Homepage = () => {
  return (
    <Box textAlign="center" >
        <Heading color="gray.600" p={3}>Your trusted source for the latest news.<br/><Text fontSize="3xl" >||NewGenNews||</Text></Heading>
       <Input
            placeholder="   Search for News..."
            size="md"
            p={2}
            mt={3}
            mr={1}
            width="50%"
            bg="gray.50"
            borderRadius="full"
            _placeholder={{ color: "gray.500" }}
        />
        <Button
            fontSize="sm"
            fontWeight="semibold"
            color="white"
            rounded="full"
            shadow="md"
            mt={-1}
            bgGradient="linear(to-br, #9B7CF4, #7E74E8, #C58AF3)" 
            _hover={{
            bg: "purple.600",
            cursor: "pointer",
        }}>Submit</Button>
    </Box>
  )
}

export default Homepage
