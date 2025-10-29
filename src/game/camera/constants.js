import { createEnum } from "../../utils/functions"

export const CAMERA_KEYBOARD_SPEED = 0.5
export const CAMERA_FOLLOW_SPEED = 0.01
export const CAMERA_CURSOR_SPEED = 0.001
export const CAMERA_SCROLL_ZONE = 100 // пикселей от края экрана
export const CAMERA_SCROLL_SPEED = 0.1 // скорость скролла в пикс/сек

export const CAMERA_ROTATION_SPEED = 0.01
export const CAMERA_ZOOM_SPEED = 0.01

export const CAMERA_CONTROL_MODE = createEnum([
    'NONE',
    'FOLLOW_TARGET', 
    'KEYBOARD',
    'CURSOR',
    'TOUCH_DRAG'
])

export const KEYBOARD_CONTROLS = {
    MOVE_RIGHT: 'ArrowRight',
    MOVE_LEFT: 'ArrowLeft', 
    MOVE_UP: 'ArrowUp',
    MOVE_DOWN: 'ArrowDown'
}

// ДЛЯ followControls()
export const DEFAULT_CONTROL_CONFIG = {
    keyboard: KEYBOARD_CONTROLS,
    uiCallbacks: null // { moveRight: () => boolean, moveLeft: () => boolean, ... }
}

/*
КАК УПРАВЛЯТЬ КАМЕРОЙ ЧЕРЕЗ UI

// 1. Создаем кнопки (пример)
this.uiButtons = {
    up: new Button('↑'),
    down: new Button('↓'), 
    left: new Button('←'),
    right: new Button('→')
}

// 2. Добавляем на сцену и настраиваем позиции
this.addChild(this.uiButtons.up)
this.uiButtons.up.position.set(100, 100)
// ... остальные кнопки

// 3. Включаем камеру с UI контролами
this.camera.followControls({
    uiCallbacks: {
        moveUp: () => this.uiButtons.up.isPressed,
        moveDown: () => this.uiButtons.down.isPressed,
        moveLeft: () => this.uiButtons.left.isPressed, 
        moveRight: () => this.uiButtons.right.isPressed
    }
})

// 4. В классе Button должен быть флаг isPressed
class Button extends PIXI.Container {
    constructor(text) {
        super()
        this.isPressed = false
        
        this.background = new PIXI.Graphics()
        this.background.rect(0, 0, 50, 50)
        this.background.fill(0x333333)
        this.addChild(this.background)
        
        this.eventMode = 'static'
        this.on('pointerdown', () => this.isPressed = true)
        this.on('pointerup', () => this.isPressed = false)
        this.on('pointerupoutside', () => this.isPressed = false)
    }
}

*/