import { createEnum } from "../utils/functions"

import RenderComponent from "./Components/RenderComponent"
import ParentComponent from "./Components/ParentComponent"
import TransformComponent from "./Components/TransformComponent"
import MovementComponent from "./Components/MovementComponent"
import RotationComponent from "./Components/RotationComponent"
import HPComponent from "./Components/HPComponent"
import DamageComponent from "./Components/DamageComponent"
import RewardComponent from "./Components/RewardComponent"

import RenderSystem from "./Systems/RenderSystem"
import MoveSystem from "./Systems/MoveSystem"
import TurnSystem from "./Systems/TurnSystem"

export const COMPONENT_TYPE = createEnum([
    'RenderComponent',
    'ParentComponent',
    'TransformComponent',
    'MovementComponent',
    'RotationComponent',
    'HPComponent',
    'DamageComponent',
    'RewardComponent',
])

export const COMPONENT_REGISTRY = {
    [COMPONENT_TYPE.RenderComponent]: RenderComponent,
    [COMPONENT_TYPE.ParentComponent]: ParentComponent,
    [COMPONENT_TYPE.TransformComponent]: TransformComponent,
    [COMPONENT_TYPE.MovementComponent]: MovementComponent,
    [COMPONENT_TYPE.RotationComponent]: RotationComponent,
    [COMPONENT_TYPE.HPComponent]: HPComponent,
    [COMPONENT_TYPE.DamageComponent]: DamageComponent,
    [COMPONENT_TYPE.RewardComponent]: RewardComponent,
}

export const SYSTEM_TYPE = createEnum([
    'RenderSystem',
    'MoveSystem',
    'TurnSystem',
    'DamageSystem',
    'RepairSystem',
    'ShutSystem'
])

export const SYSTEM_ORDER = [
    SYSTEM_TYPE.TurnSystem,
    SYSTEM_TYPE.MoveSystem,
    SYSTEM_TYPE.CameraSystem,
    SYSTEM_TYPE.RenderSystem
]

export const SYSTEM_USE_COMPONENTS = {
    [SYSTEM_TYPE.RenderSystem]: [COMPONENT_TYPE.TransformComponent, COMPONENT_TYPE.RenderComponent],
    [SYSTEM_TYPE.MoveSystem]: [COMPONENT_TYPE.TransformComponent, COMPONENT_TYPE.MovementComponent],
    [SYSTEM_TYPE.TurnSystem]: [COMPONENT_TYPE.TransformComponent, COMPONENT_TYPE.RotationComponent ],
}

export const SYSTEM_REGISTRY = {
    [SYSTEM_TYPE.RenderSystem]: RenderSystem,
    [SYSTEM_TYPE.MoveSystem]: MoveSystem,
    [SYSTEM_TYPE.TurnSystem]: TurnSystem,
}