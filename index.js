import { mainScreen } from "./src/screens/main.js";
import { categoryScreen } from "./src/screens/category.js";
import { itemScreen } from "./src/screens/item.js";
import { quantityScreen } from "./src/screens/quantity.js";
import { cartScreen } from "./src/screens/cart.js";
import { checkoutScreen } from "./src/screens/checkout.js";
import { receiptScreen } from "./src/screens/receipt.js";
import { historyScreen } from "./src/screens/history.js";
import exitMenu from "./src/utils/exit.js";

const screens = {
  main: mainScreen,
  category: categoryScreen,
  item: itemScreen,
  quantity: quantityScreen,
  cart: cartScreen,
  checkout: checkoutScreen,
  receipt: receiptScreen,
  history: historyScreen,
};

try {
  let next = { screen: "main", data: {}, message: "" };

  while (next.screen !== "exit") {
    next = await screens[next.screen]({
      ...next.data,
      message: next.message,
    });
  }

  exitMenu();
} catch (err) {
  // Ctrl+C during any prompt rejects with ExitPromptError
  if (err.name === "ExitPromptError") {
    exitMenu();
  }
  throw err;
}
