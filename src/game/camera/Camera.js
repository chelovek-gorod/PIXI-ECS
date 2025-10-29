import { Sprite, Texture } from "pixi.js"
import { EventHub, events } from '../../app/events'
import { CAMERA_FOLLOW_SPEED, CAMERA_KEYBOARD_SPEED, CAMERA_CURSOR_SPEED,
    CAMERA_SCROLL_ZONE, CAMERA_SCROLL_SPEED, CAMERA_CONTROL_MODE,
    KEYBOARD_CONTROLS } from './constants.js'
import { tickerAdd, tickerRemove, getAppScreen, getInputCapabilities } from '../../app/application.js'

export class Camera {
    constructor(gameContainer) {
        this.gameContainer = gameContainer
        this.x = 0
        this.y = 0
        this.rotation = 0
        this.zoom = 1
        this.viewportHalfWidth = 400
        this.viewportHalfHeight = 300
        this.targetPosition = null
        this.controlMode = CAMERA_CONTROL_MODE.NONE
        this.moveSpeed = CAMERA_KEYBOARD_SPEED
        this.keys = {}
        this.isDragging = false
        this.lastTouchX = 0
        this.lastTouchY = 0
        this.customControls = {}

        this.screenResize( getAppScreen() )
        
        EventHub.on(events.screenResize, this.screenResize, this)
        tickerAdd(this)
    }

    followPosition(position, followSpeed = CAMERA_FOLLOW_SPEED) {
        this.cleanupCurrentMode()
        this.targetPosition = position
        this.controlMode = CAMERA_CONTROL_MODE.FOLLOW_TARGET
        this.moveSpeed = followSpeed
    }

    followPointer() {
        this.cleanupCurrentMode()
        const caps = getInputCapabilities()
        
        if (caps.touch) {
            this.controlMode = CAMERA_CONTROL_MODE.TOUCH_DRAG
            this.setupTouchListeners()
        } else {
            this.controlMode = CAMERA_CONTROL_MODE.CURSOR
            this.moveSpeed = CAMERA_CURSOR_SPEED
            this.setupMouseListeners()
        }
    }

    followControls(controlConfig = {}) {
        this.cleanupCurrentMode()
        this.controlMode = CAMERA_CONTROL_MODE.KEYBOARD
        this.setupCustomControls(controlConfig)
    }

    setFreeMode() {
        this.cleanupCurrentMode()
        this.controlMode = CAMERA_CONTROL_MODE.NONE
        this.targetPosition = null
    }

    cleanupCurrentMode() {
        if (this.controlMode === CAMERA_CONTROL_MODE.KEYBOARD) {
            this.removeKeyboardListeners()
        } else if (this.controlMode === CAMERA_CONTROL_MODE.CURSOR) {
            this.removeMouseListeners()
        } else if (this.controlMode === CAMERA_CONTROL_MODE.TOUCH_DRAG) {
            this.removeTouchListeners()
        }
        this.targetPosition = null
        this.keys = {}
        this.isDragging = false
        this.customControls = {}
    }

    setupMouseListeners() {
        this.mouseMoveHandler = (event) => {
            const screen = getAppScreen()
            const mouseX = event.global.x
            const mouseY = event.global.y
            
            let scrollX = 0, scrollY = 0
            
            if (mouseX < CAMERA_SCROLL_ZONE) scrollX = -1
            else if (mouseX > screen.width - CAMERA_SCROLL_ZONE) scrollX = 1
            
            if (mouseY < CAMERA_SCROLL_ZONE) scrollY = -1
            else if (mouseY > screen.height - CAMERA_SCROLL_ZONE) scrollY = 1
            
            if (scrollX !== 0 || scrollY !== 0) {
                this.targetPosition = {
                    x: this.x + scrollX * CAMERA_SCROLL_SPEED,
                    y: this.y + scrollY * CAMERA_SCROLL_SPEED
                }
            } else {
                this.targetPosition = null
            }
        } 
        
        this.cameraHitArea = new Sprite(Texture.WHITE)
        this.cameraHitArea.alpha = 0
        this.cameraHitArea.eventMode = 'static'
        this.cameraHitArea.on('pointermove', this.mouseMoveHandler)
        
        this.updateHitAreaSize( getAppScreen() )
        this.gameContainer.addChildAt(this.cameraHitArea, 0)
    }
    
    updateHitAreaSize(screenData) {
        this.cameraHitArea.width = screenData.width * 3
        this.cameraHitArea.height = screenData.height * 3
        this.cameraHitArea.x = -screenData.width
        this.cameraHitArea.y = -screenData.height
    }

    removeMouseListeners() {
        if (this.mouseMoveHandler) {
            this.cameraHitArea.off('pointermove', this.mouseMoveHandler)
        }
        if (this.cameraHitArea) {
            this.cameraHitArea.destroy()
        }
    }

    setupTouchListeners() {
        this.touchStartHandler = (event) => {
            this.isDragging = true
            this.lastTouchX = event.global.x
            this.lastTouchY = event.global.y
        }
        
        this.touchMoveHandler = (event) => {
            if (this.isDragging) {
                const deltaX = event.global.x - this.lastTouchX
                const deltaY = event.global.y - this.lastTouchY
                
                this.targetPosition = {
                    x: this.x - deltaX / this.zoom,
                    y: this.y - deltaY / this.zoom
                }
                
                this.lastTouchX = event.global.x
                this.lastTouchY = event.global.y
            }
        }
        
        this.touchEndHandler = () => {
            this.isDragging = false
            this.targetPosition = null
        }
        
        this.gameContainer.eventMode = 'static'
        this.gameContainer.on('pointerdown', this.touchStartHandler)
        this.gameContainer.on('pointermove', this.touchMoveHandler)
        this.gameContainer.on('pointerup', this.touchEndHandler)
        this.gameContainer.on('pointerupoutside', this.touchEndHandler)
    }

    removeTouchListeners() {
        if (this.touchStartHandler) {
            this.gameContainer.off('pointerdown', this.touchStartHandler)
        }
        if (this.touchMoveHandler) {
            this.gameContainer.off('pointermove', this.touchMoveHandler)
        }
        if (this.touchEndHandler) {
            this.gameContainer.off('pointerup', this.touchEndHandler)
            this.gameContainer.off('pointerupoutside', this.touchEndHandler)
        }
    }

    setupCustomControls(controlConfig) {
        this.customControls = controlConfig
        
        if (controlConfig.keyboard) {
            this.setupKeyboardListeners(controlConfig.keyboard)
        }
        
        if (controlConfig.uiCallbacks) {
            this.setupUICallbacks(controlConfig.uiCallbacks)
        }
    }

    setupKeyboardListeners(keyMap = KEYBOARD_CONTROLS) {
        this.keydownHandler = (e) => {
            for (const [action, key] of Object.entries(keyMap)) {
                if (e.key === key) this.keys[action] = true
            }
        }
        
        this.keyupHandler = (e) => {
            for (const [action, key] of Object.entries(keyMap)) {
                if (e.key === key) this.keys[action] = false
            }
        }
        
        window.addEventListener('keydown', this.keydownHandler)
        window.addEventListener('keyup', this.keyupHandler)
    }

    setupUICallbacks(uiCallbacks) {
        this.uiCallbacks = uiCallbacks
    }

    removeKeyboardListeners() {
        if (this.keydownHandler) {
            window.removeEventListener('keydown', this.keydownHandler)
        }
        if (this.keyupHandler) {
            window.removeEventListener('keyup', this.keyupHandler)
        }
    }

    updatePosition(deltaTime) {
        if (this.targetPosition) {
            this.x += (this.targetPosition.x - this.x) * this.moveSpeed * deltaTime
            this.y += (this.targetPosition.y - this.y) * this.moveSpeed * deltaTime
        }
        if (this.controlMode === CAMERA_CONTROL_MODE.KEYBOARD) {
            this.handleKeyboardInput(deltaTime)
            this.handleUIInput(deltaTime)
        }
    }

    handleKeyboardInput(deltaTime) {
        let moveX = 0, moveY = 0
        
        if (this.keys['MOVE_RIGHT'] || this.keys['right']) moveX += 1
        if (this.keys['MOVE_LEFT'] || this.keys['left']) moveX -= 1
        if (this.keys['MOVE_DOWN'] || this.keys['down']) moveY += 1
        if (this.keys['MOVE_UP'] || this.keys['up']) moveY -= 1
        
        if (moveX !== 0 || moveY !== 0) {
            const speed = this.moveSpeed * deltaTime
            this.targetPosition = {
                x: this.x + moveX * speed,
                y: this.y + moveY * speed
            }
        } else {
            this.targetPosition = null
        }
    }

    handleUIInput(deltaTime) {
        if (!this.uiCallbacks) return
        
        let moveX = 0, moveY = 0
        
        if (this.uiCallbacks.moveRight?.()) moveX += 1
        if (this.uiCallbacks.moveLeft?.()) moveX -= 1
        if (this.uiCallbacks.moveDown?.()) moveY += 1
        if (this.uiCallbacks.moveUp?.()) moveY -= 1
        
        if (moveX !== 0 || moveY !== 0) {
            const speed = this.moveSpeed * deltaTime
            this.targetPosition = {
                x: this.x + moveX * speed,
                y: this.y + moveY * speed
            }
        } else {
            this.targetPosition = null
        }
    }

    worldToScreen(worldX, worldY) {
        const dx = worldX - this.x
        const dy = worldY - this.y
        
        const rotatedX = dx * Math.cos(this.rotation) - dy * Math.sin(this.rotation)
        const rotatedY = dx * Math.sin(this.rotation) + dy * Math.cos(this.rotation)
        
        return {
            x: rotatedX * this.zoom + this.viewportHalfWidth,
            y: rotatedY * this.zoom + this.viewportHalfHeight
        }
    }

    screenToWorld(screenX, screenY) {
        const dx = (screenX - this.viewportHalfWidth) / this.zoom
        const dy = (screenY - this.viewportHalfHeight) / this.zoom
        
        return {
            x: dx * Math.cos(-this.rotation) - dy * Math.sin(-this.rotation) + this.x,
            y: dx * Math.sin(-this.rotation) + dy * Math.cos(-this.rotation) + this.y
        }
    }

    setPosition(x, y) {
        this.x = x
        this.y = y
    }

    setZoom(zoom) {
        this.zoom = zoom
    }

    setRotation(angle) {
        this.rotation = angle
    }

    tick(time) {
        this.updatePosition(time.deltaMS)
        
        this.gameContainer.position.set(
            -this.x * this.zoom,
            -this.y * this.zoom
        )
        this.gameContainer.scale.set(this.zoom)
        this.gameContainer.rotation = this.rotation
    }

    screenResize(screenData) {
        this.viewportHalfWidth = screenData.centerX
        this.viewportHalfHeight = screenData.centerY
        if (this.cameraHitArea) {
            this.updateHitAreaSize(screenData)
        }
    }

    kill() {
        this.cleanupCurrentMode()
        tickerRemove(this)
        EventHub.off(events.screenResize, this.screenResize)
    }
}