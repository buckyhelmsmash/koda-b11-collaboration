const verifyUserInput = {
  menuItem: (input, menuLimit) => {
    if (typeof input !== "string" || input.trim() === "") {
      return false;
    }

    const inputCode = Number(input.trim());

    if (Number.isNaN(inputCode)) {
      return false;
    } else if (inputCode <= 0 || inputCode > menuLimit) {
      return false;
    } else {
      return inputCode;
    }
  },
  quantiy: (input) => {
    if (typeof input !== "string" || input.trim() === "") {
      return false;
    }

    const inputCode = Number(input.trim());

    if (Number.isNaN(inputCode)) {
      return false;
    } else if (inputCode <= 0) {
      return false;
    } else {
      return true;
    }
  },
};

export default verifyUserInput;
