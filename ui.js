export class UI {
  constructor() {
    this.chapterName=document.querySelector("#chapter-name");
    this.title=document.querySelector("#mission-title");
    this.text=document.querySelector("#mission-text");
    this.progress=document.querySelector("#progress-bar");
    this.clues=document.querySelector("#clue-count");
    this.relics=document.querySelector("#relic-count");
    this.prompt=document.querySelector("#interaction-prompt");
    this.environment=document.querySelector("#environment-label");
    this.finishScreen=document.querySelector("#finish-screen");
  }
  setMission(index,data,clues,relics) {
    this.chapterName.textContent=`CHAPTER ${String(index+1).padStart(2,"0")}`;
    this.title.textContent=data.title;
    this.text.textContent=data.objective;
    this.progress.style.width=`${index/5*100}%`;
    this.clues.textContent=clues;
    this.relics.textContent=relics;
  }
  setPrompt(message){this.prompt.textContent=message;}
  setEnvironment(message){this.environment.textContent=message;}
  toast(message){this.prompt.textContent=message;}
  finish(){this.progress.style.width="100%";this.finishScreen.classList.remove("hidden");}
}