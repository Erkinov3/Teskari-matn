const form = document.querySelector("form");
const input = document.querySelector("input[name='text']");

const result = document.createElement("p");
result.style.marginTop = "15px";
result.style.fontSize = "20px";
result.style.textAlign = "center";
form.appendChild(result);

form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const text = input.value;

    if (text.trim() === "") {
        result.textContent = "⚠️ Iltimos, matn kiriting";
        return;
    }

    const reversed = text.split("").reverse().join("");
    result.textContent = "Reverse: " + reversed;
});

