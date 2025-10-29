import { Container, Sprite } from 'pixi.js'
import { tickerRemove } from '../../../app/application'
import { atlases, images, music } from '../../../app/assets'
import { setMusic } from '../../../app/sound'
import BackgroundTiling from '../../BG/BackgroundTiling'
import ECS from '../../../ECS/ECS'
import TankFactory from './TankFactory'
import { Camera } from '../../camera/Camera.js' // добавляем камеру

export default class Level extends Container {
    constructor() {
        super()
        this.alpha = 0

        this.bg = new BackgroundTiling(images.ceil)
        this.addChild(this.bg)

        this.gameContainer = new Container()
        this.addChild(this.gameContainer)

        const countTanks = 100
        const speedTank = 0.2

        let lastTankId = 0

        this.ecs = new ECS()

        this.tankFactory = new TankFactory(this.ecs, this.gameContainer)
        for (let i = 0; i < countTanks; i++) {
            lastTankId = this.tankFactory.addTank( 0, 0, speedTank)
        }

        this.camera = new Camera(this.gameContainer)
        // передаем камеру в ECS RenderSystem, если нужно оптимизировать рендер для ECS сущностей
        this.ecs.setCamera(this.camera)

        this.camera.followPointer()
        
        /*
        this.camera.followControls({
            keyboard: {
                MOVE_RIGHT: 'ArrowRight',
                MOVE_LEFT: 'ArrowLeft', 
                MOVE_UP: 'ArrowUp',
                MOVE_DOWN: 'ArrowDown'
            }
        })
        */
        
        /*
        if (lastTankId) {
            const lastTankPosition = this.ecs.getEntityPosition(lastTankId)
            this.camera.followPosition(lastTankPosition)
        }
        */

        setMusic([
            music.bgm_0, music.bgm_1, music.bgm_2, music.bgm_3, music.bgm_4, music.bgm_5, music.bgm_6
        ])
    }

    screenResize(screenData) {
        // set scene container in center of screen
        this.position.set( screenData.centerX, screenData.centerY )

        // repeat bg tile in full screen (width and height)
        this.bg.screenResize(screenData)

    }

    kill() {
        tickerRemove(this)
        while(this.children.length) {
            tickerRemove(this.children[0])
            if ('kill' in this.children[0]) this.children[0].kill()
            else this.children[0].destroy()
        }
        this.destroy()
    }
}