import React, {useState} from 'react'
import { Box, Heading, HStack, Spacer, Button, VStack, Input } from "@chakra-ui/react";
import { signupUser, loginUser } from './api';
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    const data = await signupUser({ username, password });

    if (data.error) {
      alert(data.error);
    } else {
      alert("Signup successful");
      if (data.user && data.user.id) localStorage.setItem("userId", data.user.id);
      setShowSignup(false);
    }
  };

  const handleLogin = async () => {
    const data = await loginUser({ username, password });

    if (data.error) {
      alert(data.error);
    } else {
      alert("Login successful");
      if (data.user && data.user.id) localStorage.setItem("userId", data.user.id);
      setShowLogin(false);
    }
  };

  return (
    <>
    <HStack bg="#fee3d4" p={3}  color="gray.50" position="sticky" zIndex={10} top={0} shadow="lg">
    
      <Heading color="gray.700" size="lg">NN</Heading>
      <Spacer/>
      <Button 
        onClick={() => window.location.href = '/saved'}
        px={5} py={2.5} fontSize="sm" fontWeight="semibold" color="white" rounded="full" shadow="md"
        bgGradient="linear(to-br, #9B7CF4, #C58AF3, #C58AF3)" 
        _hover={{ bg: "purple.600", transform: "translateY(-2px)", cursor: "pointer" }}
        transition="transform 0.2s"
      >
        Saved
      </Button>
      <Button onClick={() => {
        setShowLogin(true);
        setShowSignup(false);
      }}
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
      <Button onClick={() => {
        setShowLogin(false);
        setShowSignup(true);
      }}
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

      {showLogin && (
        <VStack p={4} bg="white">
          <Input placeholder="username" width="75%"  bg="gray.100" borderColor="purple.300" borderWidth={1.5} onChange={(e) => setUsername(e.target.value)} />
          <Input placeholder="password" width="75%" bg="gray.100" borderColor="purple.300" borderWidth={1.5} type="password" onChange={(e) => setPassword(e.target.value)} />
          <Button bg="purple.400" textColor="gray.100" 
          _hover={{
            bg: "purple.500",
            cursor: "pointer",
            transform: "translateY(-1px)"
          }} onClick={handleLogin}>Submit Login</Button>
        </VStack>
      )}

      {showSignup && (
        <VStack p={4} bg="white">
          <Input placeholder="username" width="75%"  bg="gray.100" borderColor="purple.300" borderWidth={1.5} onChange={(e) => setUsername(e.target.value)} />
          <Input placeholder="password" width="75%"  bg="gray.100" borderColor="purple.300" borderWidth={1.5} type="password" onChange={(e) => setPassword(e.target.value)} />
          <Button bg="purple.400" textColor="gray.100" 
          _hover={{
            bg: "purple.500",
            cursor: "pointer",
            transform: "translateY(-1px)"
          }}onClick={handleSignup}>Submit Signup</Button>
        </VStack>
      )}
      </>
  );
};

export default Header
