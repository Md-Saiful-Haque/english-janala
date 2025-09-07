const createElements = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return(htmlElements.join(" "));
};

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loading = (status) => {
    if(status === true){
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("word-container").classList.add("hidden");
    }
    else{
        document.getElementById("word-container").classList.remove("hidden");
        document.getElementById("spinner").classList.add("hidden");
    }
}

const loadLesson = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLesson(json.data))
}
const removeActive = () => {
const lessonBtns = document.querySelectorAll(".btn-lesson");
lessonBtns.forEach((btn) => btn.classList.remove("active"))
}

const loadLevelWord = (id) => {
    loading(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then((res) => res.json())
    .then((data) => {
        removeActive () //remove active class
        const clickBtn = document.getElementById(`lesson-btn-${id}`)
        clickBtn.classList.add("active") //active all class
        displayLevelWord(data.data)
    })
}

const loadWordDetail = async (id) => {
    const url =`https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data)
}

const displayWordDetails = (word) => {
    const detailsContainer = document.getElementById("details-container");
    detailsContainer.innerHTML = `
    <div class="">
        <h2 class="text-[30px] font-semibold">${word.word} (<i class="fa-solid fa-microphone-lines"></i>: ${word.pronunciation})</h2>
      </div>
      <div class="">
        <p class="text-[20px] font-semibold">Meaning</p>
        <p class="text-[20px] font-bangla font-medium">${word.meaning}</p>
      </div>
      <div class="">
        <p class="text-[20px] font-semibold">Example</p>
        <p class="text-[20px] font-bangla font-medium">${word.sentence}</p>
      </div>
      <div class="">
        <p class="text-[20px] font-medium">সমার্থক শব্দ গুলো (synonyms)</p>
        <div class="">${createElements(word.synonyms)}</div>
      </div>
    `;
    document.getElementById("word_modal").showModal()

}
// id: 26
// level: 2
// meaning: "ভালবাসা / পূজা করা"
// pronunciation: "এডোর"
// word: "Adore"

const displayLevelWord = (words) => {
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";

    if(words.length == 0){
            wordContainer.innerHTML = `
        <div class="text-center col-span-full p-10 space-y-4">
          <div class="flex justify-center">
          <img src="./assets/alert-error.png" alt="">
          </div>
          <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
          <h3 class="text-[32px] font-medium font-bangla">নেক্সট Lesson এ যান</h3>
        </div>
        `
        }

    words.forEach(word => {
        console.log(word);

      const card = document.createElement("div");
      card.innerHTML=`
      <div class="bg-white shadow-sm text-center rounded-[10px] px-5 py-10">
           <h1 class="text-[32px] font-bold">${word.word}</h1>
           <p class="my-6 font-medium">Meaning /Pronounciation</p>
           <h1 class="text-[25px] font-medium font-bangla">${word.meaning} / ${word.pronunciation}</h1>
           <div class="flex justify-between items-center mt-7">
            <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF60]"><i class="fa-solid fa-circle-info"></i></button>
            <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF60]"><i class="fa-solid fa-volume-high"></i></button>
           </div>
        </div>
      `  
      wordContainer.append(card)
    })
    loading(false);
    return;
}


const displayLesson = (lessons) => {
    // 1.get the container & empty
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";

    // 2.get into every lesson
    for(let lesson of lessons) {
    const btnDiv = document.createElement("div")
    btnDiv.innerHTML = `
            <button id ="lesson-btn-${lesson.level_no}" onclick = "loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary btn-lesson">
            <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}</button>
            `
        
        levelContainer.append(btnDiv)
    }            
}
loadLesson()
