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
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  Skeleton,
  Stack,
  Text,
  useColorModeValue,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { ArrowBackIcon } from "@chakra-ui/icons";

function ProductDetailPage() {
  const { id } = useParams();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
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
    <Box minH="calc(100vh - 80px)" bg={pageBg} overflow="hidden">
      <Container maxW="6xl" py={{ base: 8, md: 14 }} px={{ base: 3, sm: 4 }}>
        <Stack spacing={{ base: 4, md: 6 }}>
          <Button
            as={Link}
            to="/"
            alignSelf="flex-start"
            leftIcon={<ArrowBackIcon />}
            variant="ghost"
            size={{ base: "sm", md: "md" }}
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
              <Skeleton h={{ base: "240px", sm: "280px", md: "420px" }} />
              <Box p={{ base: 5, sm: 6, md: 8 }}>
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
              <Flex direction={{ base: "column", lg: "row" }}>
                <Box
                  position="relative"
                  flex={{ base: "unset", lg: "0 0 46%" }}
                  minH={{ base: "240px", sm: "280px", md: "420px" }}
                  borderRightWidth={{ base: 0, lg: "1px" }}
                  borderBottomWidth={{ base: "1px", lg: 0 }}
                  borderColor={borderColor}
                  cursor="zoom-in"
                  onClick={onOpen}
                >
                  <Image
                    src={product.image}
                    fallbackSrc="https://placehold.co/1200x800?text=Product+image"
                    alt={product.name}
                    w="full"
                    h="full"
                    objectFit="cover"
                  />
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
                    fontSize="xs"
                  >
                    Click to zoom
                  </Badge>
                </Box>

                <Box flex={1} p={{ base: 5, sm: 6, md: 8 }}>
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
                        fontSize="xs"
                      >
                        Product detail
                      </Badge>
                      <Heading size={{ base: "lg", sm: "xl" }} mb={2}>
                        {product.name}
                      </Heading>
                      <Text
                        color={subtleText}
                        fontSize={{ base: "sm", md: "md" }}
                      >
                        ID: {product._id}
                      </Text>
                    </Box>

                    <Box textAlign={{ base: "left", md: "right" }}>
                      <Text
                        fontSize={{ base: "xs", md: "sm" }}
                        color={subtleText}
                        mb={1}
                      >
                        Price
                      </Text>
                      <Heading size={{ base: "md", md: "lg" }} color="blue.500">
                        ${Number(product.price).toFixed(2)}
                      </Heading>
                    </Box>
                  </Flex>

                  <Divider my={{ base: 4, md: 6 }} />

                  <HStack spacing={3} flexWrap="wrap" mb={4}>
                    <Badge colorScheme="green" px={3} py={1} rounded="full">
                      Available in catalog
                    </Badge>
                    <Badge variant="subtle" px={3} py={1} rounded="full">
                      Created on{" "}
                      {new Date(product.createdAt).toLocaleDateString()}
                    </Badge>
                  </HStack>

                  <Text
                    color={subtleText}
                    fontSize={{ base: "sm", md: "lg" }}
                    maxW="3xl"
                  >
                    This product is stored in the catalog and can be edited or
                    removed from the main product list.
                  </Text>
                </Box>
              </Flex>

              <Modal isOpen={isOpen} onClose={onClose} size="6xl" isCentered>
                <ModalOverlay bg="blackAlpha.700" />
                <ModalContent bg="transparent" boxShadow="none">
                  <ModalCloseButton color="white" />
                  <ModalBody p={0}>
                    <Image
                      src={product.image}
                      fallbackSrc="https://placehold.co/1200x800?text=Product+image"
                      alt={product.name}
                      w="full"
                      maxH="85vh"
                      objectFit="contain"
                      rounded="2xl"
                    />
                  </ModalBody>
                </ModalContent>
              </Modal>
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
              <Heading size={{ base: "md", md: "lg" }} mb={3}>
                Product not found
              </Heading>
              <Text
                color={subtleText}
                maxW="lg"
                mx="auto"
                mb={6}
                fontSize={{ base: "sm", md: "md" }}
              >
                The product you requested could not be loaded.
              </Text>
              <Button
                as={Link}
                to="/"
                colorScheme="blue"
                size={{ base: "sm", md: "md" }}
              >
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
