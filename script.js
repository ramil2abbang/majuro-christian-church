// =========================
// BIBLE VERSE FINDER
// =========================

const searchBtn = document.querySelector(".search-btn");
const searchInput = document.querySelector(".search-box input");

const verseTitle = document.querySelector(".verse-display h2");
const verseText = document.querySelector(".verse-text");
const versionText = document.querySelector(".version");

const exampleButtons = document.querySelectorAll(".example-btn");

// Buttons
const copyBtn = document.querySelector(".copy-btn");
const saveBtn = document.querySelector(".save-btn");
const shareBtn = document.querySelector(".share-btn");
const readMoreBtn = document.querySelector(".read-more");

// =========================
// SEARCH FUNCTION
// =========================

async function fetchVerse(reference) {

    if(reference.trim() === ""){
        alert("Please enter a Bible verse.");
        return;
    }

    try {

        verseTitle.innerHTML = "Loading...";
        verseText.innerHTML = "Fetching verse...";
        versionText.innerHTML = "";

        const response = await fetch(
            `https://bible-api.com/${reference}`
        );

        const data = await response.json();

        if(data.error){

            verseTitle.innerHTML = "Verse Not Found";
            verseText.innerHTML = "Please check the verse reference.";
            versionText.innerHTML = "";

            return;
        }

        // Show verse
        verseTitle.innerHTML = data.reference;
        verseText.innerHTML = data.text;
        versionText.innerHTML = data.translation_name;

    } catch(error){

        verseTitle.innerHTML = "Error";
        verseText.innerHTML = "Something went wrong.";
        versionText.innerHTML = "";

        console.log(error);
    }
}

// =========================
// SEARCH BUTTON
// =========================

searchBtn.addEventListener("click", () => {

    fetchVerse(searchInput.value);

});

// =========================
// ENTER KEY SEARCH
// =========================

searchInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){

        fetchVerse(searchInput.value);
    }

});

// =========================
// QUICK EXAMPLES
// =========================

exampleButtons.forEach(button => {

    button.addEventListener("click", () => {

        const verse = button.innerText;

        searchInput.value = verse;

        fetchVerse(verse);

    });

});

// =========================
// COPY BUTTON
// =========================

copyBtn.addEventListener("click", () => {

    const textToCopy = `
${verseTitle.innerText}

${verseText.innerText}

${versionText.innerText}
`;

    navigator.clipboard.writeText(textToCopy);

    copyBtn.innerHTML = `
    <i class="fa-solid fa-check"></i>
    Copied!
    `;

    setTimeout(() => {

        copyBtn.innerHTML = `
        <i class="fa-regular fa-copy"></i>
        Copy
        `;

    }, 2000);

});

// =========================
// SAVE BUTTON
// =========================

saveBtn.addEventListener("click", () => {

    const savedVerses =
        JSON.parse(localStorage.getItem("savedVerses")) || [];

    const currentVerse = {
        title: verseTitle.innerText,
        text: verseText.innerText
    };

    savedVerses.push(currentVerse);

    localStorage.setItem(
        "savedVerses",
        JSON.stringify(savedVerses)
    );

    saveBtn.innerHTML = `
    <i class="fa-solid fa-heart"></i>
    Saved
    `;

    setTimeout(() => {

        saveBtn.innerHTML = `
        <i class="fa-regular fa-heart"></i>
        Save
        `;

    }, 2000);

});

// =========================
// SHARE BUTTON
// =========================

shareBtn.addEventListener("click", async () => {

    const shareText = `
${verseTitle.innerText}

${verseText.innerText}
`;

    // Modern sharing
    if(navigator.share){

        try {

            await navigator.share({
                title: verseTitle.innerText,
                text: shareText
            });

        } catch(error){

            console.log(error);
        }

    } else {

        // Fallback copy
        navigator.clipboard.writeText(shareText);

        alert("Verse copied for sharing!");
    }

});

// =========================
// READ MORE BUTTON
// =========================

readMoreBtn.addEventListener("click", (e) => {

    e.preventDefault();

    const verse = "Matthew 6:33";

    searchInput.value = verse;

    fetchVerse(verse);

});

// =========================
// DAILY VERSE AUTO UPDATE
// =========================

const dailyVerseTitle =
    document.querySelector(".daily-verse h3");

const dailyVerseText =
    document.querySelector(".daily-verse p");

// List of verses
const dailyVerses = [

    {
        title: "John 3:16",
        text: "For God so loved the world, that he gave his only Son..."
    },

    {
        title: "Philippians 4:13",
        text: "I can do all things through Christ who strengthens me."
    },

    {
        title: "Psalm 23:1",
        text: "The Lord is my shepherd; I shall not want."
    },

    {
        title: "Jeremiah 29:11",
        text: "For I know the plans I have for you, declares the Lord..."
    },

    {
        title: "Romans 8:28",
        text: "And we know that in all things God works for the good..."
    }

];

// Get today's date number
const today = new Date().getDate();

// Rotate verse daily
const verseIndex = today % dailyVerses.length;

dailyVerseTitle.innerText =
    dailyVerses[verseIndex].title;

dailyVerseText.innerText =
    dailyVerses[verseIndex].text;