const callCartAction = (action) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = Math.random() < 0.4;
      if (shouldFail) reject(`Failed to ${action} item. Please try again.`);
      else resolve();
    }, 300);
  });
};

export const addToCartService = () => callCartAction("add");
export const removeFromCartService = () => callCartAction("remove");
export const increaseQuantityService = () => callCartAction("increase");
export const decreaseQuantityService = () => callCartAction("decrease");
