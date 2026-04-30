const products = [
  {
    id: 1,
    name: "HP EliteBook 840",
    price: 350000,
    category: "Laptop",
    condition: "Good",
    warranty: "3 months",
    storage: "256GB SSD",
    ram: "8GB",
    processor: "Intel Core i5",
    description:
      "A solid business laptop built to last. The EliteBook 840 comes with a slim metal chassis, a comfortable keyboard, and good battery life. This unit has been fully tested, cleaned, and is ready to use out of the box.",
    image: "https://placehold.co/400x300.png?text=HP+EliteBook+840",
  },
  {
    id: 2,
    name: "iPhone 12",
    price: 500000,
    category: "Phone",
    condition: "Very Good",
    warranty: "3 months",
    storage: "128GB",
    ram: "4GB",
    processor: "Apple A14 Bionic",
    description:
      "The iPhone 12 still holds up really well. It supports 5G, has a great dual camera, and runs the latest iOS. This unit is in very good condition — no cracks, screen is clean. Battery health is above 85%.",
    image: "https://placehold.co/400x300.png?text=iPhone+12",
  },
  {
    id: 3,
    name: "Samsung Galaxy S21",
    price: 450000,
    category: "Phone",
    condition: "Good",
    warranty: "3 months",
    storage: "128GB",
    ram: "8GB",
    processor: "Exynos 2100",
    description:
      "A flagship Android phone with a great display and a capable triple-camera setup. Fully tested — everything works perfectly. There is minor cosmetic wear on the back but the screen is clean and bright.",
    image: "https://placehold.co/400x300.png?text=Samsung+Galaxy+S21",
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
