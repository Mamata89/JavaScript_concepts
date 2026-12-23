const cart = [{ id: 1, name: "Marker", price: 10, quantity: 1 }];

function addToCart(cart, product) {
  const item = cart.find((ele) => {
    return ele.id === product.id;
  });
  //   const findIndex = cart.findIndex((ele) => ele.id === product.id); // we want whole ele so use findIndex to get quantity
  //   console.log("findIndex", findIndex);
  if (item) {
    item.quantity = item.quantity + product.quantity;
  } else {
    cart.push(product);
  }
  return cart;
}
console.log(addToCart(cart, { id: 2, name: "board", price: 50, quantity: 1 }));
console.log(
  addToCart(cart, { id: 1, name: "Marker", price: 100, quantity: 1 }),
);

//Using findIndex

const cartFindIndex = (cart, product) => {
  const index = cart.findIndex((item) => item.id === product.id);

  console.log("findIndex", index);
  if (index !== -1) {
    cart[index] = product; // if index found replace with new product
  } else {
    cart.push(product);
  }
  return cart;
};
console.log(
  cartFindIndex(cart, { id: 2, name: "board", price: 50, quantity: 1 }),
);
// console.log(
//   cartFindIndex(cart, { id: 1, name: "Marker", price: 100, quantity: 1 }),
// );
