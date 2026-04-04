import { useEffect, useState } from "react";
import axios from "axios";

import Header from "./header";
import Homepage from "./homepage";
import Footer from "./footer";
import SavedNewsPage from "./savedNewsPage";
import { Routes, Route } from "react-router-dom";

import {
  Box,
  Button,
  Heading,
  Text,
  VStack,
  Spinner,
  Flex
} from "@chakra-ui/react";

function App() {
 

  return (
    <>
    <Flex direction="column">
    <Header />
    <Box minH="100vh" w="100%" bgGradient="linear(to-r, #E2D9FF, #F1F3FF, #FFE3CF)">
      <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/saved" element={<SavedNewsPage />} />
          </Routes>
    </Box>
    <Footer />
    </Flex>
    </>
  );
}

export default App;