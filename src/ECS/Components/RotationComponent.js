export default class RotationComponent {
    constructor(rotationSpeed = 0, targetTransformComponent = null) {
        this.rotationSpeed = rotationSpeed
        this.targetTransformComponent = targetTransformComponent
    }
}