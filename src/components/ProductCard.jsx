import { Box, Image, Text, Button, VStack, Badge } from '@chakra-ui/react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <Box 
      borderWidth="1px" 
      borderRadius="lg" 
      overflow="hidden" 
      p={4} 
      textAlign="center"
      boxShadow="md"
      _hover={{ shadow: 'lg', transform: 'translateY(-2px)' }}
      transition="all 0.2s"
    >

      <Image 
          src={product.image} 
          alt={product.name} 
          objectFit="cover" 
          h="200px"
          w="100%" 
          borderRadius="md"
          mb={4}
      />
      
      <VStack spacing={2}>
        <Text fontWeight="bold" fontSize="lg">{product.name}</Text>
        <Text fontSize="sm" color="gray.600">{product.description}</Text>
        <Badge colorScheme="purple" fontSize="md">{product.price} ₽</Badge>
        
        <Button 
          colorScheme="pink" 
          width="full" 
          onClick={() => onAddToCart(product)}
          mt={2}
        >
          В корзину
        </Button>
      </VStack>
    </Box>
  );
};

export default ProductCard;