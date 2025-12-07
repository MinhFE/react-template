export const formatDate = (value: string | number | Date) => {
  const d = new Date(value);
  return d.toLocaleString();
};
