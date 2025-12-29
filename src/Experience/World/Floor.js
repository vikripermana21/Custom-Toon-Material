import Experience from "../Experience";
import * as THREE from "three";

export default class Floor {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.setInstance();
  }

  setInstance() {
    this.geometry = new THREE.PlaneGeometry(20, 20);
    this.material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#2e8b57"),
    });
    this.instance = new THREE.Mesh(this.geometry, this.material);
    this.instance.receiveShadow = true;
    this.instance.rotation.x = -Math.PI / 2;
    this.instance.receiveShadow = true;
    this.scene.add(this.instance);
  }
}
