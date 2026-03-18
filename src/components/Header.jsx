import { Box, Flex, Heading, Button, Badge } from '@chakra-ui/react';

const Header = ({ cartCount, onOpenCart }) => {
  return (
    <Box bg="pink.50" px={8} py={4} shadow="sm">
      <Flex justify="space-between" align="center">
        <Heading size="md" color="pink.600">BerryChoco</Heading>
        <Button colorScheme="pink" variant="outline" onClick={onOpenCart}>
          Корзина <Badge ml={1} colorScheme="red">{cartCount}</Badge>
        </Button>
      </Flex>
    </Box>
  );
};

export default Header;