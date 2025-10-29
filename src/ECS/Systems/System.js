import { SYSTEM_USE_COMPONENTS } from "../constants"

export default class System {
    constructor(ecs, systemType) {
        this.ecs = ecs
        this.type = systemType
        this.requiredComponents = SYSTEM_USE_COMPONENTS[this.type]
        
        this.entityIds = []
        this.componentsStorage = {}
        this.requiredComponents.forEach(compType => {
            this.componentsStorage[compType] = []
        })
        
        this.toAdd = []
        this.toRemove = []
    }

    addEntity(entityId) {
        this.toAdd.push(entityId)
    }

    removeEntity(entityId) {
        this.toRemove.push(entityId)
    }

    executeAdd(entityId) {
        const entity = this.ecs.entities.get(entityId)
        if (!entity) return

        const hasAllComponents = this.requiredComponents.every(compType => 
            entity.components[compType]
        )
        
        if (!hasAllComponents) {
            console.warn(`Entity ${entityId} missing components for ${this.type}`)
            return
        }

        this.entityIds.push(entityId)
        
        this.requiredComponents.forEach(compType => {
            this.componentsStorage[compType].push(entity.components[compType])
        })
    }

    executeRemove(entityId) {
        const index = this.entityIds.indexOf(entityId)
        if (index === -1) return

        const lastIndex = this.entityIds.length - 1

        this.entityIds[index] = this.entityIds[lastIndex]
        
        this.requiredComponents.forEach(compType => {
            this.componentsStorage[compType][index] = this.componentsStorage[compType][lastIndex]
        })
        
        this.entityIds.pop()
        this.requiredComponents.forEach(compType => {
            this.componentsStorage[compType].pop()
        })
    }

    processQueues() {
        for (const entityId of this.toRemove) {
            this.executeRemove(entityId)
        }
        this.toRemove.length = 0
        
        for (const entityId of this.toAdd) {
            this.executeAdd(entityId)
        }
        this.toAdd.length = 0
    }

    getComponents(index) {
        const components = {}
        this.requiredComponents.forEach(compType => {
            components[compType] = this.componentsStorage[compType][index]
        })
        return components
    }
}