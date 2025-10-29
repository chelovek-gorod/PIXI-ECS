function getDisplayObjectViewRadius(displayObject) {
    if (displayObject?.width && displayObject?.height) {
        return Math.sqrt(
            displayObject.width * displayObject.width + displayObject.height * displayObject.height
        )
    }
    
    return Math.sqrt( 128 * 128 + 128 * 128 )
}

export default class RenderComponent {
    constructor(displayObject, viewWidth = 0, viewHeight = 0) {
        this.displayObject = displayObject
        
        this.viewRadius = viewWidth > 0 && viewHeight > 0
            ? Math.sqrt(viewWidth * viewWidth + viewHeight * viewHeight)
            : getDisplayObjectViewRadius(displayObject)
    }
}