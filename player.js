import * as THREE from "three";
import { GAME_CONFIG } from "./config.js";

export class Player {
  constructor(camera, input) {
    this.camera = camera;
    this.input = input;
    this.velocityY = 0;
    this.onGround = true;
    this.position = camera.position;
    this.position.set(0, GAME_CONFIG.player.eyeHeight, 12);
  }
  update(dt, underwater = false) {
    const speed = underwater ? 3.2 : GAME_CONFIG.player.walkSpeed;
    const forward = new THREE.Vector3(-Math.sin(this.input.yaw), 0, -Math.cos(this.input.yaw));
    const right = new THREE.Vector3(Math.cos(this.input.yaw), 0, -Math.sin(this.input.yaw));
    const move = new THREE.Vector3();
    if (this.input.down("KeyW") || this.input.down("ArrowUp")) move.add(forward);
    if (this.input.down("KeyS") || this.input.down("ArrowDown")) move.sub(forward);
    if (this.input.down("KeyA") || this.input.down("ArrowLeft")) move.sub(right);
    if (this.input.down("KeyD") || this.input.down("ArrowRight")) move.add(right);
    if (move.lengthSq()) this.position.add(move.normalize().multiplyScalar(speed * dt));

    this.position.x = THREE.MathUtils.clamp(this.position.x, -37, 37);
    this.position.z = THREE.MathUtils.clamp(this.position.z, -43, 23);

    if (this.input.down("Space") && this.onGround && !underwater) {
      this.velocityY = GAME_CONFIG.player.jumpSpeed;
      this.onGround = false;
    }
    if (!underwater) {
      this.velocityY -= GAME_CONFIG.player.gravity * dt;
      this.position.y += this.velocityY * dt;
      if (this.position.y <= GAME_CONFIG.player.eyeHeight) {
        this.position.y = GAME_CONFIG.player.eyeHeight;
        this.velocityY = 0;
        this.onGround = true;
      }
    } else {
      this.position.y = THREE.MathUtils.clamp(this.position.y, -2.6, 1.8);
      if (this.input.down("Space")) this.position.y += 2.2 * dt;
      if (this.input.down("ShiftLeft")) this.position.y -= 2.2 * dt;
    }
    this.camera.rotation.order = "YXZ";
    this.camera.rotation.y = this.input.yaw;
    this.camera.rotation.x = this.input.pitch;
  }
}