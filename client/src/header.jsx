import React from 'react'
import { Box, Heading, HStack, Spacer, Button } from "@chakra-ui/react";

const Header = () => {
  return (
    <HStack bg="#fee3d4" p={3}  color="gray.50" position="sticky" zIndex={10} top={0} shadow="lg">
    
      <Heading color="gray.700" size="lg">NGN</Heading>
      <Spacer/>
      <Button 
        px={5} 
        py={2.5} 
        fontSize="sm"
        fontWeight="semibold"
        color="white"
        rounded="full"
        shadow="md"
        bgGradient="linear(to-br, #9B7CF4, #C58AF3, #C58AF3)" 
        _hover={{
        bg: "purple.600",
        transform: "translateY(-2px)",
        cursor: "pointer",
        }}
        transition="transform 0.2s">Saved</Button>
      <Button 
        px={5} 
        py={2.5} 
        fontSize="sm"
        fontWeight="semibold"
        color="white"
        rounded="full"
        shadow="md"
        bgGradient="linear(to-br, #9B7CF4, #7E74E8, #C58AF3)" 
        _hover={{
        bg: "purple.600",
        transform: "translateY(-2px)",
        cursor: "pointer",
        }}
        transition="transform 0.2s">Login</Button>
      <Button 
        px={5} 
        py={2.5} 
        fontSize="sm"
        fontWeight="semibold"
        color="white"
        rounded="full"
        shadow="md"
        bgGradient="linear(to-br, #9B7CF4, #7E74E8, #C58AF3)" 
        _hover={{
        bg: "purple.600",
        transform: "translateY(-2px)",
        cursor: "pointer",
        }}
        transition="transform 0.2s">Signup</Button>
    
    </HStack>
  )
}

export default Header
