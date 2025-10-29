export default class TransformComponent {
    constructor(x = 0, y = 0, direction = 0, scale = 1, scaleY = null) {
        this.position = {x: x ? x : 0, y: y ? y : 0}
        this.direction = direction
        this.scale = {x: scale, y: scaleY ? scaleY : scale}
    }
}