async function searchWord() {
  let word = document.getElementById("word").value.trim();
  let resultDiv = document.getElementById("result");
  let searchBtn = document.getElementById("searchBtn");
  let returnBtn = document.getElementById("returnBtn");

  if (word === "") {
    resultDiv.innerHTML = "⚠️ Please enter a word.";
    return;
  }

  try {
    let response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

    if (response.ok) {
      let data = await response.json();
      let meaning = data[0].meanings[0].definitions[0].definition;

      resultDiv.innerHTML = `<b>${word}:</b> ${meaning}`;
      searchBtn.style.display = "none";      // hide search button
      returnBtn.style.display = "inline";    // show return button
    } else {
      resultDiv.innerHTML = "❌ Word not found.";
    }
  } catch (error) {
    resultDiv.innerHTML = "⚠️ Error fetching data.";
  }
}

function resetSearch() {
  let wordInput = document.getElementById("word");
  let resultDiv = document.getElementById("result");
  let searchBtn = document.getElementById("searchBtn");
  let returnBtn = document.getElementById("returnBtn");

  wordInput.value = "";           // clear input
  resultDiv.innerHTML = "";       // clear result
  searchBtn.style.display = "inline";  // show search button
  returnBtn.style.display = "none";    // hide return button
}
