import React, { useEffect, useState } from 'react'
import { Input, Box, Button, Heading, Text, HStack, SimpleGrid, Spinner, Center } from "@chakra-ui/react";
import axios from 'axios';

import Newscard from "./newscard"






const Homepage = () => {

  const [news, setNews] = useState([]);
  const [category, setCategory] = useState("world");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);

      try {
        const res = await axios.post(
          "https://eventregistry.org/api/v1/article/getArticles",
          {
            query: {
              $query: {
                keyword: category
              }
            },
            resultType: "articles",
            articlesSortBy: "date",
            apiKey: "35467354-785a-4efe-bfad-a8846672615c"
          }
        );
        setNews(res.data.articles.results);
      } catch (error) {
        console.log(erroe);
      }
      setLoading(false);
    };
    fetchNews();
  }, [category]);



  return (
    <Box textAlign="center" >
        <Heading color="gray.600" p={3}>Your trusted source for the latest news.<br/><Text fontSize="3xl" >||NewGenNews||</Text></Heading>
        <HStack spacing={4} p={4} justify="center" wrap="wrap">
          <Button onClick={() => setCategory("technology")}>💻Tech</Button>
          <Button onClick={() => setCategory("sports")}>⚽Sprt</Button>
          <Button onClick={() => setCategory("business")}>💼Fin</Button>
          <Button onClick={() => setCategory("health")}>🏥Hlth</Button>
          <Button onClick={() => setCategory("politics")}>🏛️Govt</Button>
          <Button onClick={() => setCategory("world")}>🌍IntN</Button>
          <Button onClick={() => setCategory("science")}>🧬Scnc</Button>
          <Button onClick={() => setCategory("entertainment")}>🎬Entm</Button>
        </HStack>

        {loading ? (
          <Center mt={10}><Spinner size="xl"/></Center>
        ) : (
          <SimpleGrid columns={[1, 2, 3]} spacing={6} p={4}>
            {news.map((article) => (
              <Newscard key={article.uri} article={article}/>
            ))}
          </SimpleGrid>
        )}
    </Box>
  )
}

export default Homepage
