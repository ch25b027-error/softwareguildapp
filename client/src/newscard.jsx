import React, { useState } from 'react'
import { Box, Image, Text, Link, Button, VStack } from "@chakra-ui/react";

const Newscard = ({article}) => {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const summerize = async () => {
    const content = article.content || article.title || "";
    if (!content) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: content }),
      });

      const data = await res.json();
      setSummary(data.summary);
    } catch (error) {
      console.error(error);
      setSummary("Failed to summarize");
    }

    setLoading(false);
  };

  

  return (
    <Box borderWidth="2px" 
    borderRadius="lg"
    overflow="hidden"
    justifyItems="center"
    justifyContent="center"
    alignItems="center"
    alignContent="center"
    bg="gray.50"
    p={4}
    borderColor="blue.200"
    _hover={{
      transform: "translateY(-1.5px)",
      boxShadow: "xl",               
      cursor: "pointer"
    }}>
        <Image src={article.image} alt=" Image is not available 🙃" />
        <Text fontWeight="bold" m={2}>{article.title}</Text>
        <Text fontSize="sm" mb={1} color="gray.800">Source : {article.source.title}</Text>
        <VStack>
        <Button bg="cyan.300" fontSize="sm" p={2} h={8} m={2} rounded="lg"
        _hover={{
          transform: "translateY(-1.5px)",
          bg: "cyan.500",
          color: "gray.50",               
          cursor: "pointer"}}
          onClick={summerize} disabled={loading}>
            {loading ? "Summarizing..." : "Click for short description"}</Button>
          {summary && <Text
          borderRadius="lg" p={3} bg="gray.100" borderColor="blue.200" borderWidth="1.5px">{summary}</Text>}
        <Link href={article.url} color="orange.400" fontSize="sm" fontWeight="bold" isExternal>Click for full article</Link>
        <Button px={4} 
        py={2} 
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
        transition="transform 0.2s"
        >Save</Button>
        </VStack>
    </Box>
  )
}

export default Newscard