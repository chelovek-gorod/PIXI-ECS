import { COMPONENT_TYPE, SYSTEM_TYPE } from "../constants"
import System from './System'

export default class MoveSystem extends System {
    constructor(ecs) {
        super(ecs, SYSTEM_TYPE.MoveSystem)
    }

    update(deltaTime) {
        for (let i = 0; i < this.entityIds.length; i++) {
            this.componentsStorage[COMPONENT_TYPE.TransformComponent][i].position.x
                += this.componentsStorage[COMPONENT_TYPE.MovementComponent][i].speedX * deltaTime
            this.componentsStorage[COMPONENT_TYPE.TransformComponent][i].position.y
                += this.componentsStorage[COMPONENT_TYPE.MovementComponent][i].speedY * deltaTime
        }
        
        // IMPORTANT !!
        super.processQueues()
    }
}