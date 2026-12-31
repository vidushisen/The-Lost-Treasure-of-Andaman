import * as THREE from "three";
import { GAME_CONFIG } from "./config.js";

export class Missions {
  constructor(scene, ui) {
    this.scene = scene;
    this.ui = ui;
    this.chapter = 0;
    this.clues = 0;
    this.relics = 0;
    this.targets = [];
    const targetData = [
      [-4,.1,9,"WEATHERED MAP",0xffd36a,"map"],
      [13,-1.8,-8,"SUNKEN RELIC",0x46e4ee,"relic"],
      [3,.2,-15,"STONE TABLET",0x7dff9a,"tablet"],
      [0,.2,-29,"ANCIENT SIGIL",0xc68aff,"sigil"],
      [0,.2,-47,"THE TREASURE",0xffc247,"treasure"]
    ];
    for (const [x,y,z,label,color,kind] of targetData) this.addTarget(x,y,z,label,color,kind);
    this.refresh();
  }
  addTarget(x,y,z,label,color,kind) {
    const group = new THREE.Group();
    group.position.set(x,y,z);
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(.42,20,14),
      new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.45,roughness:.3})
    );
    orb.position.y=.75; group.add(orb);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.65,.045,8,32),new THREE.MeshStandardMaterial({color:0xffd36a,metalness:.3,roughness:.3}));
    ring.rotation.x=Math.PI/2; ring.position.y=.25; group.add(ring);
    this.scene.add(group);
    this.targets.push({group,label,kind,active:true});
  }
  findNearby(position) {
    let closest=null, distance=4;
    for(const target of this.targets){
      if(!target.active) continue;
      const d=target.group.position.distanceTo(position);
      if(d<distance){distance=d;closest=target;}
    }
    return closest;
  }
  interact(target) {
    if(!target || !target.active) return false;
    const expected=["map","relic","tablet","sigil","treasure"][this.chapter];
    if(target.kind!==expected) return false;
    target.active=false; target.group.visible=false;
    if(target.kind==="relic") this.relics++;
    this.clues++;
    if(target.kind==="treasure"){
      this.ui.finish();
    } else {
      this.chapter++;
      this.refresh();
      this.ui.toast(`CHAPTER ${String(this.chapter+1).padStart(2,"0")} UNLOCKED`);
    }
    return true;
  }
  refresh() {
    const data=GAME_CONFIG.chapters[this.chapter];
    this.ui.setMission(this.chapter,data,this.clues,this.relics);
  }
}