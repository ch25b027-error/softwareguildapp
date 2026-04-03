import { useEffect, useState } from "react";
import axios from "axios";

import Header from "./header";
import Homepage from "./homepage";
import Footer from "./footer"


import {
  Box,
  Button,
  Heading,
  Text,
  VStack,
  Spinner
} from "@chakra-ui/react";

function App() {
  const [data, setData] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/data");
      setData(res.data.message);
    } catch (error) {
      console.error(error);
      setData("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
    <Header />
    <Box minH="100vh" w="100%" bgGradient="linear(to-r, #E2D9FF, #F1F3FF, #FFE3CF)">
      <Homepage />
      <Footer />
    </Box>
    
    </>
  );
}

export default App;