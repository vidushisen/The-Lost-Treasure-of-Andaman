import * as THREE from "three";

const material = (color, roughness = 0.85) =>
  new THREE.MeshStandardMaterial({ color, roughness });

function addTree(scene, x, z, scale = 1) {
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.18*scale,.27*scale,2.6*scale,10), material(0x6c4930));
  trunk.position.set(x, 1.3*scale, z);
  scene.add(trunk);
  const crown = new THREE.Mesh(new THREE.SphereGeometry(1.45*scale,18,14), material(0x1d6948));
  crown.position.set(x,3.2*scale,z); crown.scale.y=1.15; scene.add(crown);
}
function addPalm(scene, x, z, scale = 1) {
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.16*scale,.28*scale,4*scale,10),material(0x8b6844));
  trunk.position.set(x,2*scale,z); trunk.rotation.z=-.12; scene.add(trunk);
  for(let i=0;i<7;i++){
    const a=i*Math.PI*2/7;
    const leaf=new THREE.Mesh(new THREE.BoxGeometry(2.8*scale,.09*scale,.32*scale),material(0x237c4b));
    leaf.position.set(x+Math.cos(a)*1.25*scale,4*scale+Math.sin(a)*.35*scale,z+Math.sin(a)*1.25*scale);
    leaf.rotation.y=-a; leaf.rotation.z=.18; scene.add(leaf);
  }
}
export function createIsland(scene) {
  const base = new THREE.Mesh(new THREE.CylinderGeometry(42,47,5,64),material(0x315b3c));
  base.position.y=-2.8; base.receiveShadow=true; scene.add(base);
  const beach = new THREE.Mesh(new THREE.CylinderGeometry(39,43,.7,64),material(0xd9c18b));
  beach.position.y=-.1; scene.add(beach);

  for(let i=0;i<46;i++){
    const a=i*2.399, r=12+(i%9)*2.7, x=Math.cos(a)*r, z=Math.sin(a)*r;
    if(Math.abs(x)<8 && z>0 && z<20) continue;
    i%3===0 ? addPalm(scene,x,z,.7+(i%4)*.12) : addTree(scene,x,z,.65+(i%4)*.14);
  }
  for(let i=0;i<18;i++){
    const a=i*2.4,r=24+(i%3)*2;
    const rock=new THREE.Mesh(new THREE.SphereGeometry(.8+(i%3)*.4,12,9),material(0x68756a));
    rock.position.set(Math.cos(a)*r,.25,Math.sin(a)*r); scene.add(rock);
  }
  // Ancient temple silhouette
  for(const x of [-5,5]) for(const z of [-23,-31]){
    const pillar=new THREE.Mesh(new THREE.BoxGeometry(.8,4,.8),material(0x766e5b));
    pillar.position.set(x,2,z); scene.add(pillar);
  }
  const roof=new THREE.Mesh(new THREE.BoxGeometry(12,.8,10),material(0x716b58));
  roof.position.set(0,4,-27); scene.add(roof);
  const floor=new THREE.Mesh(new THREE.BoxGeometry(9,2,7),material(0x4d5147));
  floor.position.set(0,1,-27); scene.add(floor);
  // Cave entrance frame
  const caveFrame=new THREE.Mesh(new THREE.BoxGeometry(12,4,1),material(0x303c38));
  caveFrame.position.set(0,2,-38); scene.add(caveFrame);
  const opening=new THREE.Mesh(new THREE.BoxGeometry(4,2.6,.2),new THREE.MeshBasicMaterial({color:0x071319}));
  opening.position.set(0,1.3,-37.35); scene.add(opening);
}