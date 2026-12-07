const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");

const includeLowercase = document.getElementById("includeLowercase");
const includeUppercase = document.getElementById("includeUppercase");
const includeNumbers = document.getElementById("includeNumbers");
const includeSymbols = document.getElementById("includeSymbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const message = document.getElementById("message");


generateBtn.addEventListener("click", function () {

    const length = Number(lengthInput.value); 

    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let allowedCharacters = "";

    if (includeLowercase.checked) {
        allowedCharacters += lowercase;
    }

    if (includeUppercase.checked) {
        allowedCharacters += uppercase;
    }

    if (includeNumbers.checked) {
        allowedCharacters += numbers;
    }

    if (includeSymbols.checked) {
        allowedCharacters += symbols;
    }


    if (allowedCharacters.length === 0) {
        passwordInput.value = "";
        message.textContent = "Please select at least one option.";
        return;
    }


    if (length < 1 || length > 50) {
        passwordInput.value = "";
        message.textContent = "Password length must be between 1 and 50.";
        return;
    }


    let password = "";

    for (let i = 0; i < length; i++) {

        const randomIndex = Math.floor(
            Math.random() * allowedCharacters.length
        );
        
        password += allowedCharacters[randomIndex];
        
    }


    passwordInput.value = password;

    message.textContent = "Password generated!";
});

// copyBtn.onclick = function () {
copyBtn.addEventListener("click", function () {

    if (passwordInput.value === "") {
        message.textContent = "Generate a password first.";
        return;
    }

    navigator.clipboard.writeText(passwordInput.value);

    message.textContent = "Password copied!";
});