import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Flex,
  Heading,
  HStack,
  Image,
  Skeleton,
  Stack,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { ArrowBackIcon } from "@chakra-ui/icons";

function ProductDetailPage() {
  const { id } = useParams();
  const toast = useToast();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const pageBg = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("white", "gray.800");
  const subtleText = useColorModeValue("gray.600", "gray.300");
  const borderColor = useColorModeValue("blackAlpha.100", "whiteAlpha.100");

  useEffect(() => {
    let isMounted = true;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load product");
        }

        if (isMounted) {
          setProduct(data.data);
        }
      } catch (error) {
        if (isMounted) {
          toast({
            title: "Unable to load product",
            description: error.message,
            status: "error",
            isClosable: true,
          });
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id, toast]);

  return (
    <Box minH="calc(100vh - 64px)" bg={pageBg} overflow="hidden">
      <Container maxW="6xl" py={{ base: 10, md: 14 }}>
        <Stack spacing={6}>
          <Button
            as={Link}
            to="/"
            alignSelf="flex-start"
            leftIcon={<ArrowBackIcon />}
            variant="ghost"
          >
            Back to products
          </Button>

          {loading ? (
            <Box
              bg={cardBg}
              borderWidth="1px"
              borderColor={borderColor}
              rounded="3xl"
              overflow="hidden"
              shadow="md"
            >
              <Skeleton h={{ base: "280px", md: "420px" }} />
              <Box p={{ base: 6, md: 8 }}>
                <Skeleton h="36px" w="60%" mb={4} />
                <Skeleton h="24px" w="30%" mb={6} />
                <Skeleton h="16px" w="90%" mb={3} />
                <Skeleton h="16px" w="75%" mb={3} />
                <Skeleton h="16px" w="55%" />
              </Box>
            </Box>
          ) : product ? (
            <Box
              bg={cardBg}
              borderWidth="1px"
              borderColor={borderColor}
              rounded="3xl"
              overflow="hidden"
              shadow="xl"
            >
              <Image
                src={product.image}
                fallbackSrc="https://placehold.co/1200x800?text=Product+image"
                alt={product.name}
                w="full"
                h={{ base: "280px", md: "420px" }}
                objectFit="cover"
              />

              <Box p={{ base: 6, md: 8 }}>
                <Flex
                  direction={{ base: "column", md: "row" }}
                  justify="space-between"
                  gap={4}
                  mb={4}
                >
                  <Box>
                    <Badge
                      colorScheme="blue"
                      rounded="full"
                      px={3}
                      py={1}
                      mb={3}
                    >
                      Product detail
                    </Badge>
                    <Heading size="xl" mb={2}>
                      {product.name}
                    </Heading>
                    <Text color={subtleText}>ID: {product._id}</Text>
                  </Box>

                  <Box textAlign={{ base: "left", md: "right" }}>
                    <Text fontSize="sm" color={subtleText} mb={1}>
                      Price
                    </Text>
                    <Heading size="lg" color="blue.500">
                      ${Number(product.price).toFixed(2)}
                    </Heading>
                  </Box>
                </Flex>

                <Divider my={6} />

                <HStack spacing={3} flexWrap="wrap" mb={4}>
                  <Badge colorScheme="green" px={3} py={1} rounded="full">
                    Available in catalog
                  </Badge>
                  <Badge variant="subtle" px={3} py={1} rounded="full">
                    Created on{" "}
                    {new Date(product.createdAt).toLocaleDateString()}
                  </Badge>
                </HStack>

                <Text color={subtleText} fontSize="lg" maxW="3xl">
                  This product is stored in the catalog and can be edited or
                  removed from the main product list.
                </Text>
              </Box>
            </Box>
          ) : (
            <Box
              bg={cardBg}
              borderWidth="1px"
              borderColor={borderColor}
              rounded="3xl"
              p={{ base: 8, md: 12 }}
              textAlign="center"
              shadow="md"
            >
              <Heading size="lg" mb={3}>
                Product not found
              </Heading>
              <Text color={subtleText} maxW="lg" mx="auto" mb={6}>
                The product you requested could not be loaded.
              </Text>
              <Button as={Link} to="/" colorScheme="blue">
                Return home
              </Button>
            </Box>
          )}
        </Stack>
      </Container>
    </Box>
  );
}

export default ProductDetailPage;
