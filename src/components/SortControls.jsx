import { Select, Box, Text } from '@chakra-ui/react';

const SortControls = ({ sortType, onSortChange }) => {
  return (
    <Box mb={6} display="flex" alignItems="center" gap={4}>
      <Text fontWeight="bold" color="gray.700">Сортировать:</Text>
      <Select 
        value={sortType} 
        onChange={(e) => onSortChange(e.target.value)} 
        width="250px"
        variant="outline"
        size="md"
        borderColor="teal.200"
        _hover={{ borderColor: "teal.400" }}
      >
        <option value="default">По умолчанию</option>
        <option value="price-asc">Цена: по возрастанию</option>
        <option value="price-desc">Цена: по убыванию</option>
        <option value="name-asc">По алфавиту (А-Я)</option>
        <option value="name-desc">По алфавиту (Я-А)</option>
      </Select>
    </Box>
  );
};

export default SortControls;