// --- Get references to all the necessary HTML elements ---
let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let genBtn = document.getElementById("genBtn");
let copyIcon = document.getElementById("copyIcon");

// --- Define the character sets for the password ---
let lowerChars = "abcdefghijklmnopqrstuvwxyz";
let upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let allNumbers = "0123456789";
let allSymbols = "~!@#$%^&*"; // Note: parentheses were removed in this version

// --- Event Listener for the Password Length Slider ---
// Display the initial slider value
sliderValue.textContent = inputSlider.value;
// Update the display whenever the slider is moved
inputSlider.addEventListener('input', ()=>{
    sliderValue.textContent = inputSlider.value;
});

// --- Event Listener for the Generate Button ---
// We use .onclick because it was more reliable in your environment
genBtn.onclick = () => {
    passBox.value = generatePassword();
};

// --- Main function to generate the password ---
/**
 * Generates a random password based on selected character types and desired length.
 *
 * The function constructs a character set (`allChars`) by checking which options are selected
 * (lowercase, uppercase, numbers, symbols) and concatenating the corresponding character strings.
 * It then generates a password of the length specified by `inputSlider.value`, randomly picking
 * characters from the constructed set. If no character types are selected, it returns an empty string.
 *
 * @function
 * @returns {string} The generated password, or an empty string if no character types are selected.
 *
 * @example
 * // Assuming lowercase, uppercase, and numbers are checked, and inputSlider.value is 8:
 * const password = generatePassword();
 * // password might be: "aB3dE1fG"
 */
function generatePassword(){
    let genPassword = "";
    let allChars = "";

    // Build the character set based on which boxes are checked
    allChars  += lowercase.checked ? lowerChars : "";
    allChars  += uppercase.checked ? upperChars : "";
    allChars  += numbers.checked ? allNumbers : "";
    allChars  += symbols.checked ? allSymbols : "";

    // If no boxes are checked, return an empty password
    if(allChars == "" || allChars.length == 0){
        return genPassword;
    }
    
    // Loop to create the password character by character
    let i = 1;
    while(i <= inputSlider.value){
        genPassword += allChars.charAt(Math.floor(Math.random() * allChars.length));
        i++;
    }

    // Return the final generated password
    return genPassword;
}

// --- Event Listener for the Copy Icon ---
copyIcon.addEventListener('click', ()=>{
    // Check if the password box is not empty
    if(passBox.value != "" || passBox.value.length >= 1){
        // Copy the password to the clipboard
        navigator.clipboard.writeText(passBox.value);
        
        // Provide visual feedback by changing the icon
        copyIcon.innerText = "check";
        copyIcon.title = "Password Copied";

        // Change the icon back after 3 seconds
        setTimeout(()=>{
            copyIcon.innerHTML = "content copy"; // Use correct icon name with a space
            copyIcon.title = "";
        }, 3000);
    }
});