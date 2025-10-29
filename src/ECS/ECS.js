import { tickerAdd } from "../app/application"
import { COMPONENT_TYPE, SYSTEM_TYPE, SYSTEM_ORDER, SYSTEM_REGISTRY } from "./constants"

export default class ECS {
    constructor() {
        this.entities = new Map()
        this.nextEntityId = 0
        this.systems = this.createSystemsMap()
        this.orderedSystems = this.createOrderedSystems()

        tickerAdd(this)
    }

    createSystemsMap() {
        const systemsMap = new Map()
        SYSTEM_ORDER.forEach(systemType => {
            const SystemClass = SYSTEM_REGISTRY[systemType]
            if (SystemClass) {
                systemsMap.set(systemType, new SystemClass(this))
            }
        })
        return systemsMap
    }

    createOrderedSystems() {
        return SYSTEM_ORDER
            .map(systemType => this.systems.get(systemType))
            .filter(system => system !== undefined)
    }

    createEntity() {
        const id = this.nextEntityId++
        this.entities.set(id, { id, components: {} })
        return id
    }

    deleteEntity(entityId) {
        this.removeEntityFromAllSystems(entityId)
        this.entities.delete(entityId)
    }
    removeEntityFromAllSystems(entityId) {
        for (const system of this.orderedSystems) {
            system.removeEntity(entityId)
        }
    }

    addComponentToEntity(entityId, componentName, componentData) {
        const entity = this.entities.get(entityId)
        if (entity) entity.components[componentName] = componentData
    }

    removeComponentFromEntity(entityId, componentName) {
        const entity = this.entities.get(entityId)
        if (entity) delete entity.components[componentName]
    }

    addComponentsToSystem(entityId, systemType) {
        const system = this.systems.get(systemType)
        if (system) system.addEntity(entityId)
    }

    removeComponentsFromSystem(entityId, systemType) {
        const system = this.systems.get(systemType)
        if (system) system.removeEntity(entityId)
    }

    getComponent(entityId, componentName) {
        const entity = this.entities.get(entityId)
        if (!entity) {
            console.warn(`Entity ${entityId} not found`)
            return null
        }
        const component = entity.components[componentName]
        if (!component) {
            console.warn(`Component ${componentName} not found in entity ${entityId}`)
            return null
        }
        return component
    }
    getEntityTransform(entityId) {
        return this.getComponent(entityId, COMPONENT_TYPE.TransformComponent)
    }
    getEntityPosition(entityId) {
        const entityTransform = this.getEntityTransform(entityId)
        return entityTransform.position
    }

    setCamera(camera) {
        const renderSystem = this.systems.get(SYSTEM_TYPE.RenderSystem)
        if (renderSystem) renderSystem.setCamera(camera)
        else console.warn('RenderSystem not found in ECS')
    }

    /*
    // FORCE ADD SYSTEM 
    addSystem(systemType, systemInstance) {
        this.systems.set(systemType, systemInstance)
        this.orderedSystems = this.createOrderedSystems()
    }

    // FORCE REMOVE SYSTEM 
    removeSystem(systemType) {
        this.systems.delete(systemType)
        this.orderedSystems = this.createOrderedSystems()
    }
    */

    tick(time) {
        this.orderedSystems.forEach(system => system.update(time.deltaMS))
    }
}