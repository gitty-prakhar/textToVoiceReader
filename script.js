let speech = new SpeechSynthesisUtterance();
let voices = [];
let voiceSelect = document.querySelector("select");
let btn = document.querySelector("button");
let textarea = document.querySelector("textarea");

function loadVoices(){
    voices = window.speechSynthesis.getVoices();
    voiceSelect.innerHTML = "";
    voices.forEach((voice, index)=>{
        let option = document.createElement("option");
        option.value = index;
        option.textContent = voice.name + " (" + voice.lang + ")";
        voiceSelect.appendChild(option);
    });
}

window.speechSynthesis.onvoiceschanged = loadVoices;

voiceSelect.addEventListener("change", ()=>{
    speech.voice = voices[voiceSelect.value];
});

btn.addEventListener("click", ()=>{
    if(textarea.value === ""){
        alert("Please write something first!");
        return;
    }

    window.speechSynthesis.cancel(); 
    speech.text = textarea.value;
    window.speechSynthesis.speak(speech);
});
