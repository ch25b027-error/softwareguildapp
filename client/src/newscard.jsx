import React from 'react'
import { Box, Image, Text, Link } from "@chakra-ui/react";

const Newscard = ({article}) => {
  return (
    <Box borderWidth="2px" 
    borderRadius="lg"
    overflow="hidden"
    bg="gray.50"
    p={4}
    borderColor="blue.200"
    _hover={{
      transform: "translateY(-1.5px)",
      boxShadow: "xl",               
      cursor: "pointer"
    }}>
        <Image src={article.image} alt='' />
        <Text fontWeight="bold" m={2}>{article.title}</Text>
        <Text fontSize="sm" mb={1} color="gray.800">{article.source.title}</Text>
        <Link href={article.url} color="orange.400" fontWeight="bold" isExternal>Click for full article</Link>
    </Box>
  )
}

export default Newscard