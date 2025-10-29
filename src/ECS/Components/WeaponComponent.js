export default class WeaponComponent {
    constructor(type, sellType, reloadTimeout, isReadyToShut = true) {
        this.type = type
        this.reloadTimeout = reloadTimeout,
        this.targetPoint = null,
        this.sellType = sellType,
        this.readyTimeout = isReadyToShut ? 0 : reloadTimeout
    }
}