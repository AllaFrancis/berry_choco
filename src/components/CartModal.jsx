import { 
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter, 
  ModalBody, ModalCloseButton, Button, List, ListItem, 
  Text, Flex 
} from '@chakra-ui/react';

const CartModal = ({ isOpen, onClose, cartItems, onClearCart, showMessage }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Ваша корзина</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          {cartItems.length === 0 ? (
            <Text>Корзина пуста</Text>
          ) : (
            <List spacing={3}>
              {cartItems.map((item, index) => (
                <ListItem key={index} borderBottom="1px" borderColor="gray.100" pb={2}>
                  <Flex justify="space-between">
                    <Text>{item.name}</Text>
                    <Text fontWeight="bold">{item.price} ₽</Text>
                  </Flex>
                </ListItem>
              ))}
            </List>
          )}
        </ModalBody>

        <ModalFooter>
          <Flex direction="column" width="100%" gap={3}>
            <Flex justify="space-between" fontWeight="bold" fontSize="lg">
              <Text>Итого:</Text>
              <Text>{total} ₽</Text>
            </Flex>
            <Button colorScheme="green" mr={3} isDisabled={cartItems.length === 0} onClick={showMessage}>
              Оформить заказ
            </Button>
            <Button variant="ghost" onClick={onClearCart} colorScheme="red">
              Очистить корзину
            </Button>
          </Flex>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default CartModal;