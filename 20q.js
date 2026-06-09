//Create a product object and create a new object with an added discount field using the Spread Operator.

const product = {
  name: "Laptop",
  price: 50000
};

const discount  = {
  ...product,
  discount: 10,

    price: product.price - (product.price * 10 / 100)

};


console.log(discount);