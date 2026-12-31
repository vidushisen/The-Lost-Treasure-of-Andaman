import * as THREE from "three";
import "../styles/main.css";
import { createIsland } from "./island.js";
import { Ocean } from "./ocean.js";
import { Input } from "./input.js";
import { Player } from "./player.js";
import { Missions } from "./missions.js";
import { UI } from "./ui.js";
import { AudioManager } from "./audio.js";
import { SaveSystem } from "./saveSystem.js";

const ui=new UI();
const audio=new AudioManager();
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x8bc8df);
scene.fog=new THREE.Fog(0x8bc8df,45,145);

const camera=new THREE.PerspectiveCamera(72,innerWidth/innerHeight,.1,300);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth,innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
document.body.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xc9ecff,0x34452c,2.1));
const sun=new THREE.DirectionalLight(0xffedcf,3);
sun.position.set(-35,55,25); sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048); scene.add(sun);

createIsland(scene);
const ocean=new Ocean(scene);
const input=new Input(renderer.domElement);
const player=new Player(camera,input);
const missions=new Missions(scene,ui);
const clock=new THREE.Clock();

let active=false, nearby=null;
const startScreen=document.querySelector("#start-screen");
document.querySelector("#start-button").addEventListener("click",()=>{
  active=true; audio.start(); startScreen.classList.add("hidden");
  renderer.domElement.requestPointerLock();
});
document.querySelector("#restart-button").addEventListener("click",()=>location.reload());

window.addEventListener("keydown",event=>{
  if(event.code==="KeyE" && nearby){
    const success=missions.interact(nearby);
    if(success){
      audio.playDiscovery();
      SaveSystem.save({chapter:missions.chapter,clues:missions.clues,relics:missions.relics});
      nearby=null;
    } else {
      ui.setPrompt("Follow the current chapter objective to find the correct discovery.");
    }
  }
});
window.addEventListener("resize",()=>{
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
});

function frame(){
  requestAnimationFrame(frame);
  const dt=Math.min(clock.getDelta(),.04);
  const time=clock.elapsedTime;
  if(active){
    const inLagoon=camera.position.z < -1 && camera.position.x>7 && camera.position.x<20;
    player.update(dt,inLagoon);
    ocean.update(time);
    scene.fog.color.set(inLagoon?0x126b82:0x8bc8df);
    scene.fog.near=inLagoon?8:45; scene.fog.far=inLagoon?48:145;
    scene.background.set(inLagoon?0x126b82:0x8bc8df);
    ui.setEnvironment(inLagoon?"Lagoon · Dive zone":"Island · Surface");
    nearby=missions.findNearby(camera.position);
    ui.setPrompt(nearby?`Press E to discover: ${nearby.label}`:"Explore the island and follow your current objective.");
  }
  renderer.render(scene,camera);
}
frame();