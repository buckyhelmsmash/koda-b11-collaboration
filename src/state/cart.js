import { state } from "./index.js";

export function addItem(item, quantity) {
  const exist = state.cart.find((cartItem) => cartItem.menu.name === item.name);
  if (exist) {
    exist.jumlah += quantity;
    exist.subtotal = exist.jumlah * item.price;
    return exist;
  }

  const newEntry = {
    menu: item,
    jumlah: quantity,
    subtotal: item.price * quantity,
  };
  state.cart.push(newEntry);
  return newEntry;
}

export function clearCart() {
  state.cart.length = 0;
}

export function getCartTotals() {
  const rateTax = 0.1;
  const subtotal = state.cart.reduce((total, item) => total + item.subtotal, 0);
  const tax = Math.round(subtotal * rateTax);
  const grandTotal = subtotal + tax;

  return { subtotal, tax, grandTotal };
}
