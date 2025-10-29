import { SYSTEM_TYPE, COMPONENT_TYPE } from "../constants"
import System from './System'

export default class TurnSystem extends System {
    constructor(ecs) {
        super(ecs, SYSTEM_TYPE.TurnSystem)
    }

    update(deltaTime) {
        for (let i = 0; i < this.entityIds.length; i++) {
            this.componentsStorage[COMPONENT_TYPE.TransformComponent][i].direction
                += this.componentsStorage[COMPONENT_TYPE.RotationComponent][i].rotationSpeed * deltaTime
        }
        
        // IMPORTANT !!
        super.processQueues()
    }
}