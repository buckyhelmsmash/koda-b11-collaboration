import verifyUserInput from "../utils/verification.js";
import { menuCategories } from "../data/items.js";

function separateCamelCase(str) {
  const upperChar = str.slice(0, 1).toUpperCase() + str.slice(1);
  return upperChar.replace(/([a-z])([A-Z])/g, "$1 $2");
}

export async function orderMenu(userAnswer) {
  console.log("  ====================== ");
  console.log(" |         MENU         │");
  console.log(" |======================|");
  menuCategories.forEach((category, index) => {
    const name = separateCamelCase(Object.keys(category)[0]);
    console.log(" │  " + (index + 1) + ". " + name);
  });
  console.log(" │   0. Keluar          │");
  console.log("  ====================== ");
  console.log();

  const answer = (await userAnswer("Pilih kategori: ")).trim();
  const choice = verifyUserInput.menuItem(answer, menuCategories.length);

  if (answer === "0") {
    return;
  }

  if (choice === false) {
    console.log("Pilihan tidak ada!!");
    return;
  }

  await menuSelection(menuCategories[choice - 1], userAnswer);
}

export const menuSelection = async (data, userAnswer) => {
  const items = Array.isArray(data) ? data : Object.values(data)[0];

  let show = true;

  while (show) {
    const categoryName = separateCamelCase(Object.keys(data)[0]);
    console.log("=============== " + categoryName + " ===============\n");
    items.forEach((item, index) => {
      console.log(index + 1 + ". " + item.name + " : " + item.price);
    });
    console.log("\n=============================================");
    console.log("Ketik 'keluar' untuk kembali ke main menu\n");

    const answer = (await userAnswer("Pilih menu pilihan anda : ")).trim();

    if (answer.toLowerCase() === "keluar") {
      show = false;
    } else {
      const picked = verifyUserInput.menuItem(answer, items.length);
      const itemSelect = picked === false ? undefined : items[picked - 1];

      if (itemSelect) {
        const quanAnswer = (await userAnswer("Masukan jumlah item : ")).trim();
        if (verifyUserInput.quantiy(quanAnswer)) {
          addToCart(itemSelect, Number(quanAnswer));
          console.log("Berhasil ditambahkan ke Keranjang");
          const cont = (
            await userAnswer("Apakah ingin lanjut berbelanja ? (ya/tidak) : ")
          )
            .trim()
            .toLowerCase();
          if (cont === "tidak" || cont === "t") {
            show = false;
          }
        } else {
          console.log("Jumlah tidak valid");
        }
      } else {
        console.log("Pilihan tidak ada!!");
      }
    }
    console.clear();
  }
};
