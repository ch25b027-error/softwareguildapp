import React, { useState, useEffect } from "react";
import { Box, Heading, SimpleGrid, Image,Button, Text, VStack, Link, Spinner, Center } from "@chakra-ui/react";
import SaveNewsButton from "./saveNewsButton";
import { useNavigate } from "react-router-dom";

const SavedNewsPage = () => {
  const [savedItems, setSavedItems] = useState([]);
  const [loading, setLoading] = useState(true);
 const navigate = useNavigate();
  useEffect(() => {
    const fetchSavedItems = async () => {
      const userId = localStorage.getItem("userId");
      
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`http://localhost:5000/api/saved-news/${userId}`);
        const data = await response.json();
        setSavedItems(data);
      } catch (error) {
        console.error("Error fetching saved items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedItems();
  }, []);

  if (loading) {
    return (
      <Center h="50vh">
        <Spinner size="xl" color="purple.500" />
      </Center>
    );
  }

  const userId = localStorage.getItem("userId");
  if (!userId) {
    return (
      <Center h="50vh">
        <Heading size="md" color="gray.600">Please log in to view your saved articles.</Heading>
      </Center>
    );
  }
  return (
    <Box p={8} maxW="1200px" mx="auto" minH="80vh" display="flex" flexDirection="column">
      <Heading mb={6} color="gray.700">Your Saved News</Heading>
      <Box flex="1">
        {savedItems.length === 0 ? (
          <Text color="gray.500">You haven't saved any articles yet.</Text>
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
            {savedItems.map((item) => (
              <Box key={item.id} borderWidth="1px" borderRadius="lg" overflow="hidden" shadow="md" bg="white">
                {item.image_url && (
                <Image 
                    src={item.image_url} 
                    alt={item.title} 
                    height="200px" 
                    width="100%" 
                    objectFit="cover" 
                />
                )}
                <VStack p={4} align="start" spacing={3}>
                  <Heading size="md" noOfLines={2}>
                    <Link href={item.article_url} isExternal _hover={{ color: "purple.500", textDecoration: "none" }}>
                      {item.title}
                    </Link>
                  </Heading>
                  
                  <SaveNewsButton 
                    articleUrl={item.article_url} 
                    title={item.title} 
                    initiallySaved={true} 
                  />
                </VStack>
              </Box>
            ))}
          </SimpleGrid>
        )}
      </Box>
      <Center mt={12} mb={4}>
        <Button 
          onClick={() => navigate('/')}
          p={4} 
          fontSize="lg" 
          fontWeight="bold" 
          colorScheme="purple" 
          variant="outline"
          rounded="3xl" 
          shadow="lg"
          _hover={{ bg: "purple.100", transform: "translateY(-2px)" }}
          transition="all 0.2s"
        >
          ← Back to Home
        </Button>
      </Center>

    </Box>
  );
};

export default SavedNewsPage;