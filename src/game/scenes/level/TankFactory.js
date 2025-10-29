import { Sprite } from "pixi.js"
import { atlases } from "../../../app/assets"
import { COMPONENT_TYPE, COMPONENT_REGISTRY, SYSTEM_TYPE } from "../../../ECS/constants"

export default class TankFactory {
    constructor(ecs, gameContainer) {
        this.ecs = ecs
        this.gameContainer = gameContainer
    }

    addTank(x = 0, y = 0, baseSpeed = 100) {
        const direction = Math.PI * 2 * Math.random()
        const speed = (baseSpeed * 0.25) + Math.random() * (baseSpeed * 0.75)
        const speedX = Math.cos(direction) * speed
        const speedY = Math.sin(direction) * speed
        const displayObject = new Sprite(atlases.enemies.textures.enemy_hard)
        displayObject.anchor.set(0.5)
        displayObject.rotation = direction
        displayObject.position.set(x, y)
        this.gameContainer.addChild(displayObject)

        const tankId = this.ecs.createEntity()

        this.ecs.addComponentToEntity(
            tankId,
            COMPONENT_TYPE.TransformComponent, 
            new COMPONENT_REGISTRY.TransformComponent(x, y, direction, 1)
        )

        this.ecs.addComponentToEntity(
            tankId,
            COMPONENT_TYPE.MovementComponent, 
            new COMPONENT_REGISTRY.MovementComponent(speedX, speedY)
        )

        this.ecs.addComponentToEntity(
            tankId,
            COMPONENT_TYPE.RenderComponent, 
            new COMPONENT_REGISTRY.RenderComponent(displayObject)
        )

        this.ecs.addComponentsToSystem(tankId, SYSTEM_TYPE.MoveSystem)
        this.ecs.addComponentsToSystem(tankId, SYSTEM_TYPE.RenderSystem)
        
        return tankId
    }
}