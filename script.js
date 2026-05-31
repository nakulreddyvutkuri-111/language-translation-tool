// Translate Text
async function translateText() {

    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (text.trim() === "") {
        alert("Please enter text to translate!");
        return;
    }

    try {

        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`
        );

        const data = await response.json();

        document.getElementById("outputText").value =
            data.responseData.translatedText;

    } catch (error) {

        console.error(error);
        alert("Translation Failed");
    }
}

// Copy Text
function copyText() {

    const outputText =
        document.getElementById("outputText").value;

    if (outputText.trim() === "") {
        alert("No translated text to copy!");
        return;
    }

    navigator.clipboard.writeText(outputText)
        .then(() => {
            alert("Copied Successfully!");
        })
        .catch((err) => {
            console.error(err);
            alert("Copy Failed!");
        });
}