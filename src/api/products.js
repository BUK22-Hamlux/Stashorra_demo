const products = [
  {
    id: 1,
    name: "HP EliteBook 840",
    price: 350000,
    image:
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/97/1631613/1.jpg?2534",
  },

  {
    id: 2,
    name: "iPhone 12",
    price: 500000,
    image:
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/18/1142901/1.jpg?6697",
  },

  {
    id: 3,
    name: "Samsung Galaxy S21",
    price: 450000,
    image:
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/2845963/1.jpg?1947",
  },
];

export const fetchProductsAPI = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = Math.random() < 0.15;

      if (shouldFail) reject("Network error");
      else resolve(products);
    }, 1000);
  });
};
