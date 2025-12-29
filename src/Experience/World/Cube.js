import Experience from "../Experience";
import * as THREE from "three";
import vertexShader from "../Shaders/Toon/toon.vert";
import fragmentShader from "../Shaders/Toon/toon.frag";

export default class Cube {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.time = this.experience.time;

    this.setInstance();
  }

  setInstance() {
    this.geometry = new THREE.BoxGeometry(2, 5, 2);
    this.material = new THREE.MeshStandardMaterial();

    this.instance = new THREE.Mesh(this.geometry, this.material);
    this.instance.castShadow = true;
    this.instance.position.y = 1;
    this.instance.position.x = 3;
    this.instance.position.z = -4;
    this.scene.add(this.instance);
  }

  update() {
    this.instance.position.z = Math.sin(this.time.elapsed * 0.001) * 3;
  }
}
