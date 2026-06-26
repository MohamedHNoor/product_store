import {
  Box,
  Container,
  Link,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";

function Footer() {
  const footerBg = useColorModeValue("whiteAlpha.800", "blackAlpha.400");
  const borderColor = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const textColor = useColorModeValue("gray.600", "gray.300");

  return (
    <Box
      as="footer"
      mt="auto"
      bg={footerBg}
      borderTopWidth="1px"
      borderColor={borderColor}
      backdropFilter="blur(14px)"
    >
      <Container maxW="6xl" px={{ base: 3, md: 4 }} py={{ base: 5, md: 6 }}>
        <Text
          color={textColor}
          textAlign="center"
          fontSize={{ base: "sm", md: "md" }}
          lineHeight="tall"
        >
          Developed by{" "}
          <Link
            href="https://github.com/MohamedHNoor"
            isExternal
            color="blue.500"
            fontWeight="semibold"
            _hover={{ textDecoration: "underline" }}
          >
            Mohamed Noor
          </Link>
          .
        </Text>
      </Container>
    </Box>
  );
}

export default Footer;
