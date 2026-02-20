// email
export const isValidEmail = (email) => {
  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  return emailRegex.test(email);
};

 /*
    password--
    Conditions:
    - minimum 6 characters
    - at least 1 uppercase letter
    - at least 1 number
  */
export const isValidPassword = (password) => {
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d).{6,}$/;

  return passwordRegex.test(password);
};


// name
export const isValidName = (name) => {
  return name.trim().length >= 2;
};