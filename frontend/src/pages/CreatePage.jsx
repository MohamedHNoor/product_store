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
      minH="calc(100vh - 64px)"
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

      <Container maxW="6xl" py={{ base: 10, md: 14 }} position="relative">
        <Stack spacing={8}>
          <Flex
            direction={{ base: "column", lg: "row" }}
            gap={6}
            justify="space-between"
          >
            <Box maxW="2xl">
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
              <Heading size="2xl" lineHeight="1.05" mb={4}>
                Add a product with a clearer, faster workflow.
              </Heading>
              <Text fontSize="lg" color={subtleText} maxW="xl">
                Create a product, preview it instantly, and send it straight to
                the catalog.
              </Text>
            </Box>

            <Box
              bg={cardBg}
              borderWidth="1px"
              borderColor={borderColor}
              rounded="2xl"
              p={5}
              minW={{ base: "full", lg: "320px" }}
              shadow="sm"
            >
              <Text fontSize="sm" color={subtleText} mb={2}>
                Live summary
              </Text>
              <Heading size="md" mb={3} noOfLines={1}>
                {newProduct.name || "Product name preview"}
              </Heading>
              <HStack justify="space-between" align="start">
                <Text color={subtleText} fontSize="sm">
                  Price
                </Text>
                <Text fontSize="2xl" fontWeight="bold" color="blue.500">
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
            spacing={6}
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
              p={{ base: 6, md: 8 }}
            >
              <VStack spacing={5} align="stretch">
                <FormControl isRequired>
                  <FormLabel>Product name</FormLabel>
                  <Input
                    placeholder="Vintage denim jacket"
                    name="name"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, name: e.target.value })
                    }
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Price</FormLabel>
                  <Input
                    placeholder="49.99"
                    type="number"
                    name="price"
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
                  <FormLabel>Image URL</FormLabel>
                  <Input
                    placeholder="https://example.com/product.jpg"
                    type="url"
                    name="image"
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
                  size="lg"
                  isLoading={isSubmitting}
                  loadingText="Saving product"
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
              p={{ base: 6, md: 8 }}
            >
              <Heading size="md" mb={4}>
                Before you save
              </Heading>
              <VStack align="stretch" spacing={4} color={subtleText}>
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
