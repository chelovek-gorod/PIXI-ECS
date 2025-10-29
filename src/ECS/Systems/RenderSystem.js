import { COMPONENT_TYPE, SYSTEM_TYPE } from "../constants"
import System from './System'

export default class RenderSystem extends System {
    constructor(ecs) {
        super(ecs, SYSTEM_TYPE.RenderSystem)
        this.camera = null
        this.cameraX = 0
        this.cameraY = 0
        this.maxCornerDistance = 0
        this.zoomFactor = 1
    }

    setCamera(camera) {
        this.camera = camera
    }

    updateCameraCache() {
        if (!this.camera) return
        
        this.cameraX = this.camera.x
        this.cameraY = this.camera.y
        this.zoomFactor = this.camera.zoom
        
        this.maxCornerDistance = Math.sqrt(
            this.camera.viewportHalfWidth * this.camera.viewportHalfWidth + 
            this.camera.viewportHalfHeight * this.camera.viewportHalfHeight
        ) / this.zoomFactor
    }

    update() {
        if (this.camera) this.updateCameraCache()

        const transforms = this.componentsStorage[COMPONENT_TYPE.TransformComponent]
        const renders = this.componentsStorage[COMPONENT_TYPE.RenderComponent]
        const count = this.entityIds.length

        for (let i = 0; i < count; i++) {
            const transform = transforms[i]
            const render = renders[i]
            
            // Позиция
            render.displayObject.position.x = transform.position.x
            render.displayObject.position.y = transform.position.y
            
            // Скейл
            render.displayObject.scale.x = transform.scale.x
            render.displayObject.scale.y = transform.scale.y

            // Видимость
            if (this.camera) {
                render.displayObject.visible = this.isVisibleFast(transform, render)
            }
        }

        super.processQueues()
    }

    isVisibleFast(transform, render) {
        const dx = transform.position.x - this.cameraX
        const dy = transform.position.y - this.cameraY
        const distanceSq = dx * dx + dy * dy
        
        const totalDistance = this.maxCornerDistance + (render.viewRadius * this.zoomFactor)
        return distanceSq < totalDistance * totalDistance
    }
}