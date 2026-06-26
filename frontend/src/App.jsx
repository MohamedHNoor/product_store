import { Box, Flex, useColorModeValue } from "@chakra-ui/react";
import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import ProductDetailPage from "./pages/ProductDetailPage";

function App() {
  return (
    <Box minH="100vh" bg={useColorModeValue("gray.100", "gray.900")}>
      <Flex minH="100vh" direction="column">
        <Navbar />
        <Box as="main" flex="1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
          </Routes>
        </Box>
        <Footer />
      </Flex>
    </Box>
  );
}

export default App;
