//Create a function createInvoice(customerName, amount) and return a formatted string using template literals. 

function createInvoice(customerName, amount) {
  return `
Customer Name: ${customerName} , Amount: ₹${amount}`;
}

console.log(createInvoice("Ram", 5000));