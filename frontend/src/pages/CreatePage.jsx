import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Input,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
  useToast,
  VStack,
  HStack,
  FormControl,
  FormLabel,
  FormHelperText,
  Divider,
  Image,
} from "@chakra-ui/react";
import { useProductStore } from "../store/productStore";

function CreatePage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { createProducts } = useProductStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });

  const cardBg = useColorModeValue("white", "gray.800");
  const pageBg = useColorModeValue("gray.50", "gray.900");
  const subtleText = useColorModeValue("gray.600", "gray.300");
  const borderColor = useColorModeValue("blackAlpha.100", "whiteAlpha.100");

  const priceLabel = useMemo(() => {
    if (!newProduct.price) {
      return "$0.00";
    }

    const price = Number(newProduct.price);
    if (Number.isNaN(price)) {
      return "$0.00";
    }

    return `$${price.toFixed(2)}`;
  }, [newProduct.price]);

  const handleAddProduct = async (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    const { success, message } = await createProducts(newProduct);

    setIsSubmitting(false);

    if (!success) {
      toast({
        title: "Error",
        description: message,
        status: "error",
        isClosable: true,
      });

      return;
    }

    toast({
      title: "Success",
      description: message,
      status: "success",
      isClosable: true,
    });

    setNewProduct({ name: "", price: "", image: "" });
    navigate("/");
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
            gap={6}
            justify="space-between"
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
                New product
              </Badge>
              <Heading
                size={{ base: "xl", sm: "2xl" }}
                lineHeight="1.05"
                mb={4}
              >
                Add a product with a clearer, faster workflow.
              </Heading>
              <Text
                fontSize={{ base: "md", md: "lg" }}
                color={subtleText}
                maxW="xl"
                mx={{ base: "auto", lg: 0 }}
              >
                Create a product, preview it instantly, and send it straight to
                the catalog.
              </Text>
            </Box>

            <Box
              bg={cardBg}
              borderWidth="1px"
              borderColor={borderColor}
              rounded="2xl"
              p={{ base: 4, sm: 5 }}
              minW={{ base: "full", lg: "320px" }}
              shadow="sm"
            >
              <Text fontSize="sm" color={subtleText} mb={2}>
                Live summary
              </Text>
              <Heading size={{ base: "sm", md: "md" }} mb={3} noOfLines={1}>
                {newProduct.name || "Product name preview"}
              </Heading>
              <HStack justify="space-between" align="start">
                <Text color={subtleText} fontSize={{ base: "xs", md: "sm" }}>
                  Price
                </Text>
                <Text
                  fontSize={{ base: "lg", md: "2xl" }}
                  fontWeight="bold"
                  color="blue.500"
                >
                  {priceLabel}
                </Text>
              </HStack>
              <Divider my={4} />
              <Image
                src={
                  newProduct.image ||
                  "https://placehold.co/900x600?text=Image+preview"
                }
                alt={newProduct.name || "Product preview"}
                rounded="xl"
                h="180px"
                w="full"
                objectFit="cover"
              />
            </Box>
          </Flex>

          <SimpleGrid
            columns={{ base: 1, lg: 2 }}
            spacing={{ base: 4, md: 6 }}
            alignItems="start"
          >
            <Box
              as="form"
              onSubmit={handleAddProduct}
              bg={cardBg}
              borderWidth="1px"
              borderColor={borderColor}
              rounded="3xl"
              shadow="md"
              p={{ base: 5, sm: 6, md: 8 }}
            >
              <VStack spacing={{ base: 4, md: 5 }} align="stretch">
                <FormControl isRequired>
                  <FormLabel fontSize={{ base: "sm", md: "md" }}>
                    Product name
                  </FormLabel>
                  <Input
                    placeholder="Vintage denim jacket"
                    name="name"
                    size={{ base: "md", md: "lg" }}
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, name: e.target.value })
                    }
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel fontSize={{ base: "sm", md: "md" }}>
                    Price
                  </FormLabel>
                  <Input
                    placeholder="49.99"
                    type="number"
                    name="price"
                    size={{ base: "md", md: "lg" }}
                    step="0.01"
                    min="0"
                    value={newProduct.price}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, price: e.target.value })
                    }
                  />
                  <FormHelperText>
                    Enter a numeric value in dollars.
                  </FormHelperText>
                </FormControl>

                <FormControl isRequired>
                  <FormLabel fontSize={{ base: "sm", md: "md" }}>
                    Image URL
                  </FormLabel>
                  <Input
                    placeholder="https://example.com/product.jpg"
                    type="url"
                    name="image"
                    size={{ base: "md", md: "lg" }}
                    value={newProduct.image}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, image: e.target.value })
                    }
                  />
                  <FormHelperText>
                    Use a direct image link so the card preview works.
                  </FormHelperText>
                </FormControl>

                <Button
                  colorScheme="blue"
                  type="submit"
                  size={{ base: "md", md: "lg" }}
                  isLoading={isSubmitting}
                  loadingText="Saving product"
                  w="full"
                >
                  Add product
                </Button>
              </VStack>
            </Box>

            <Box
              bg={cardBg}
              borderWidth="1px"
              borderColor={borderColor}
              rounded="3xl"
              shadow="md"
              p={{ base: 5, sm: 6, md: 8 }}
            >
              <Heading size={{ base: "sm", md: "md" }} mb={4}>
                Before you save
              </Heading>
              <VStack
                align="stretch"
                spacing={{ base: 3, md: 4 }}
                color={subtleText}
                fontSize={{ base: "sm", md: "md" }}
              >
                <Text>
                  Keep the name short and readable. It will be shown on the home
                  page cards.
                </Text>
                <Text>
                  Make sure the image URL points to a publicly accessible image,
                  otherwise the fallback preview will appear.
                </Text>
                <Text>
                  All three fields are required, so make sure each input is
                  filled out before saving.
                </Text>
              </VStack>
            </Box>
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  );
}

export default CreatePage;
