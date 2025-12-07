import { useBoolean } from './useBoolean';

export const useDisclosure = (initial = false) => {
  const { value, on, off, toggle } = useBoolean(initial);

  return {
    isOpen: value,
    open: on,
    close: off,
    toggle,
  };
};
