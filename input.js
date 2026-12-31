export class Input {
  constructor(element) {
    this.keys = new Set();
    this.yaw = 0;
    this.pitch = 0;
    this.locked = false;
    this.element = element;

    window.addEventListener("keydown", e => this.keys.add(e.code));
    window.addEventListener("keyup", e => this.keys.delete(e.code));
    document.addEventListener("pointerlockchange", () => {
      this.locked = document.pointerLockElement === this.element;
    });
    document.addEventListener("mousemove", e => {
      if (!this.locked) return;
      this.yaw -= e.movementX * 0.0022;
      this.pitch -= e.movementY * 0.0022;
      this.pitch = Math.max(-1.3, Math.min(1.3, this.pitch));
    });
    element.addEventListener("click", () => {
      if (document.pointerLockElement !== element) element.requestPointerLock();
    });
  }
  down(code) { return this.keys.has(code); }
  clear() { this.keys.clear(); }
}