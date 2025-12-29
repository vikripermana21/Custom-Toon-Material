import Experience from "../Experience";
import Cube from "./Cube";
import Environment from "./Environment";
import Floor from "./Floor";
import Sphere from "./Sphere";

export default class World {
  constructor() {
    this.experience = new Experience();

    this.environment = new Environment();
    this.sphere = new Sphere();
    this.floor = new Floor();
    this.cube = new Cube();
  }

  update() {
    this.sphere.update();
    this.cube.update();
  }
}
