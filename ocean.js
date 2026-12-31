import * as THREE from "three";
import { GAME_CONFIG } from "./config.js";

export class Ocean {
  constructor(scene) {
    this.geometry = new THREE.PlaneGeometry(500, 500, 80, 80);
    this.material = new THREE.MeshPhongMaterial({
      color: 0x168ca4, shininess: 90, transparent: true, opacity: 0.92
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.rotation.x = -Math.PI / 2;
    this.mesh.position.y = GAME_CONFIG.world.seaLevel;
    scene.add(this.mesh);
  }
  update(time) {
    this.mesh.position.y = GAME_CONFIG.world.seaLevel + Math.sin(time * 1.5) * 0.08;
  }
}