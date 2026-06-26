import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Text,
  useColorMode,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { PlusSquareIcon, SunIcon, MoonIcon } from "@chakra-ui/icons";

function Navbar() {
  const { colorMode, toggleColorMode } = useColorMode();
  const navBg = useColorModeValue(
    "rgba(255,255,255,0.8)",
    "rgba(17,24,39,0.72)",
  );
  const borderColor = useColorModeValue("blackAlpha.100", "whiteAlpha.200");

  return (
    <Box
      position="sticky"
      top={0}
      zIndex={10}
      backdropFilter="blur(16px)"
      bg={navBg}
      borderBottomWidth="1px"
      borderColor={borderColor}
    >
      <Container maxW="6xl" px={{ base: 3, md: 4 }}>
        <Flex
          py={{ base: 3, md: 4 }}
          alignItems={{ base: "stretch", md: "center" }}
          justifyContent="space-between"
          flexDir={{ base: "column", md: "row" }}
          gap={{ base: 3, md: 4 }}
        >
          <Flex
            align="center"
            gap={3}
            justify={{ base: "center", md: "flex-start" }}
          >
            <Box
              w={{ base: 9, md: 10 }}
              h={{ base: 9, md: 10 }}
              rounded="full"
              bgGradient="linear(to-br, cyan.400, blue.600)"
              display="grid"
              placeItems="center"
              color="white"
              fontSize="sm"
              fontWeight="bold"
              shadow="md"
            >
              PS
            </Box>
            <Text
              bgGradient={"linear(to-r, cyan.400, blue.500)"}
              fontSize={{
                base: "20",
                sm: "24",
                md: "28",
              }}
              fontWeight={"bold"}
              textTransform={"uppercase"}
              textAlign={"center"}
              bgClip={"text"}
            >
              <Link to={"/"}>Product Store</Link>
            </Text>
          </Flex>

          <HStack
            spacing={2}
            alignItems="center"
            justify={{ base: "center", md: "flex-end" }}
            w={{ base: "full", md: "auto" }}
          >
            <Button
              as={Link}
              to={"/create"}
              colorScheme="blue"
              leftIcon={<PlusSquareIcon fontSize={20} />}
              shadow="sm"
              size={{ base: "sm", md: "md" }}
              w={{ base: "full", sm: "auto" }}
            >
              Add product
            </Button>
            <Button
              onClick={toggleColorMode}
              variant="outline"
              aria-label="Toggle color mode"
              size={{ base: "sm", md: "md" }}
            >
              {colorMode === "light" ? (
                <MoonIcon fontSize={20} />
              ) : (
                <SunIcon fontSize={20} />
              )}
            </Button>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}

export default Navbar;
