import Experience from "../Experience";
import * as THREE from "three";
import vertexShader from "../Shaders/Toon/toon.vert";
import fragmentShader from "../Shaders/Toon/toon.frag";

export default class Sphere {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.camera = this.experience.camera;

    this.setInstance();
  }

  setInstance() {
    this.geometry = new THREE.SphereGeometry();
    this.geometry2 = new THREE.PlaneGeometry();
    this.material = new THREE.ShaderMaterial({
      lights: true,
      uniforms: {
        ...THREE.UniformsLib.lights,
        uColor: { value: new THREE.Color("#2e8b57") },
        uGlossiness: { value: 4.0 },
      },
      vertexShader,
      fragmentShader,
    });

    this.instance = new THREE.Mesh(this.geometry, this.material);
    this.instance.position.y = 1;
    this.scene.add(this.instance);

    this.instance2 = new THREE.Mesh(this.geometry2, this.material);
    this.instance2.position.y = 1;
    this.instance2.position.x = 1;
    this.instance2.rotation.y = Math.PI / 2;

    this.scene.add(this.instance2);
  }

  update() {
    this.instance2.lookAt(
      this.camera.instance.position.x,
      0,
      this.camera.instance.position.z,
    );
  }
}
