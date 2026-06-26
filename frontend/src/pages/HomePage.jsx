import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  IconButton,
  Image,
  SimpleGrid,
  Skeleton,
  SkeletonText,
  Stack,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { DeleteIcon } from "@chakra-ui/icons";
import { useProductStore } from "../store/productStore";

function HomePage() {
  const products = useProductStore((state) => state.products);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const deleteProduct = useProductStore((state) => state.deleteProduct);
  const toast = useToast();
  const [loading, setLoading] = useState(true);

  const cardBg = useColorModeValue("white", "gray.800");
  const pageBg = useColorModeValue("gray.50", "gray.900");
  const subtleText = useColorModeValue("gray.600", "gray.300");
  const borderColor = useColorModeValue("blackAlpha.100", "whiteAlpha.100");

  useEffect(() => {
    let isMounted = true;

    const initializeProducts = async () => {
      if (!isMounted) {
        return;
      }

      const { success, message } = await fetchProducts();

      if (isMounted && !success) {
        toast({
          title: "Unable to load products",
          description: message,
          status: "error",
          isClosable: true,
        });
      }

      if (isMounted) {
        setLoading(false);
      }
    };

    initializeProducts();

    return () => {
      isMounted = false;
    };
  }, [fetchProducts, toast]);

  const handleDelete = async (id) => {
    const { success, message } = await deleteProduct(id);

    toast({
      title: success ? "Product removed" : "Delete failed",
      description: message,
      status: success ? "success" : "error",
      isClosable: true,
    });
  };

  return (
    <Box
      minH="calc(100vh - 80px)"
      bg={pageBg}
      position="relative"
      overflow="hidden"
    >
      <Box
        position="absolute"
        inset={0}
        bgGradient={useColorModeValue(
          "radial(circle at top left, rgba(56, 189, 248, 0.18), transparent 36%), radial(circle at top right, rgba(59, 130, 246, 0.14), transparent 32%), linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.65) 100%)",
          "radial(circle at top left, rgba(56, 189, 248, 0.12), transparent 36%), radial(circle at top right, rgba(59, 130, 246, 0.1), transparent 32%), linear-gradient(180deg, transparent 0%, rgba(10,10,10,0.35) 100%)",
        )}
        pointerEvents="none"
      />

      <Container
        maxW="6xl"
        py={{ base: 8, md: 14 }}
        px={{ base: 3, sm: 4 }}
        position="relative"
      >
        <Stack spacing={{ base: 6, md: 8 }}>
          <Flex
            direction={{ base: "column", lg: "row" }}
            align={{ base: "stretch", lg: "center" }}
            justify="space-between"
            gap={{ base: 4, md: 6 }}
          >
            <Box maxW="2xl" textAlign={{ base: "center", lg: "left" }}>
              <Badge
                colorScheme="blue"
                rounded="full"
                px={3}
                py={1}
                textTransform="uppercase"
                letterSpacing="0.12em"
                mb={4}
              >
                Product inventory
              </Badge>
              <Heading
                size={{ base: "xl", sm: "2xl" }}
                lineHeight="1.05"
                mb={4}
              >
                A clean storefront for managing every product in your catalog.
              </Heading>
              <Text
                fontSize={{ base: "md", md: "lg" }}
                color={subtleText}
                maxW="xl"
                mx={{ base: "auto", lg: 0 }}
              >
                Browse and remove products from a focused dashboard that keeps
                your catalog easy to manage.
              </Text>
            </Box>
          </Flex>

          {loading ? (
            <SimpleGrid
              columns={{ base: 1, md: 2, xl: 3 }}
              spacing={{ base: 4, md: 6 }}
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <Box
                  key={index}
                  bg={cardBg}
                  borderWidth="1px"
                  borderColor={borderColor}
                  rounded="3xl"
                  overflow="hidden"
                  shadow="md"
                >
                  <Skeleton h="240px" />
                  <Box p={5}>
                    <SkeletonText
                      noOfLines={3}
                      spacing="4"
                      skeletonHeight="4"
                    />
                    <HStack mt={5} justify="space-between">
                      <Skeleton h="10px" w="80px" />
                      <Skeleton h="10px" w="120px" />
                    </HStack>
                  </Box>
                </Box>
              ))}
            </SimpleGrid>
          ) : products.length === 0 ? (
            <Box
              bg={cardBg}
              borderWidth="1px"
              borderColor={borderColor}
              rounded="3xl"
              p={{ base: 6, sm: 8, md: 12 }}
              textAlign="center"
              shadow="md"
            >
              <Heading size={{ base: "md", md: "lg" }} mb={3}>
                No products yet
              </Heading>
              <Text
                color={subtleText}
                maxW="lg"
                mx="auto"
                mb={6}
                fontSize={{ base: "sm", md: "md" }}
              >
                The backend is ready, but the catalog is empty. Add the first
                product to start populating this dashboard.
              </Text>
              <Button
                as={Link}
                to="/create"
                colorScheme="blue"
                size={{ base: "sm", md: "md" }}
                w={{ base: "full", sm: "auto" }}
              >
                Create the first product
              </Button>
            </Box>
          ) : (
            <SimpleGrid
              columns={{ base: 1, md: 2, xl: 3 }}
              spacing={{ base: 4, md: 6 }}
            >
              {products.map((product) => (
                <Box
                  key={product._id}
                  bg={cardBg}
                  borderWidth="1px"
                  borderColor={borderColor}
                  rounded="3xl"
                  overflow="hidden"
                  shadow="md"
                  transition="transform 0.2s ease, box-shadow 0.2s ease"
                  _hover={{ transform: "translateY(-4px)", shadow: "xl" }}
                >
                  <Box position="relative">
                    <Box
                      as={Link}
                      to={`/products/${product._id}`}
                      display="block"
                    >
                      <Image
                        src={product.image}
                        fallbackSrc="https://placehold.co/900x600?text=Product+image"
                        alt={product.name}
                        w="full"
                        h="240px"
                        objectFit="cover"
                      />
                    </Box>
                    <Badge
                      position="absolute"
                      top={4}
                      left={4}
                      colorScheme="blackAlpha"
                      bg="blackAlpha.700"
                      color="white"
                      px={3}
                      py={1}
                      rounded="full"
                    >
                      #{product._id.slice(-6).toUpperCase()}
                    </Badge>
                  </Box>

                  <Box p={{ base: 4, sm: 5 }}>
                    <Flex align="start" justify="space-between" gap={4} mb={3}>
                      <Box>
                        <Heading
                          size={{ base: "sm", md: "md" }}
                          mb={1}
                          noOfLines={1}
                        >
                          <Link to={`/products/${product._id}`}>
                            {product.name}
                          </Link>
                        </Heading>
                      </Box>
                      <Text
                        fontSize={{ base: "lg", md: "2xl" }}
                        fontWeight="bold"
                        color="blue.500"
                      >
                        ${Number(product.price).toFixed(2)}
                      </Text>
                    </Flex>

                    <Text
                      color={subtleText}
                      fontSize={{ base: "xs", md: "sm" }}
                      noOfLines={2}
                      mb={5}
                    >
                      Delete this product if you want to remove it from the
                      catalog.
                    </Text>

                    <HStack justify="space-between" spacing={2}>
                      <Button
                        as={Link}
                        to={`/products/${product._id}`}
                        size={{ base: "xs", md: "sm" }}
                        variant="ghost"
                      >
                        View details
                      </Button>
                      <IconButton
                        aria-label={`Delete ${product.name}`}
                        icon={<DeleteIcon />}
                        colorScheme="red"
                        variant="ghost"
                        onClick={() => handleDelete(product._id)}
                      />
                    </HStack>
                  </Box>
                </Box>
              ))}
            </SimpleGrid>
          )}
        </Stack>
      </Container>
    </Box>
  );
}

export default HomePage;
