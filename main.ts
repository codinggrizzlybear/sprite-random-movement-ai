namespace spriteAI {

    let _trackedSprites: Sprite[] = []
    let _trackedSpeeds: number[] = []
    let _trackedIntervals: number[] = []

    /**
     * Add basic random movement AI to a sprite.
     * The sprite will randomly change direction at the given interval.
     * @param sprite the sprite to add AI to
     * @param speed maximum speed in any direction
     * @param switchInterval time in ms between direction changes
     */
    //% blockId=sprite_ai_add_basic_movement
    //% block="add basic movement AI to $sprite speed $speed and switch intervals $switchInterval ms"
    //% sprite.shadow=variables_get
    //% sprite.defl=mySprite
    //% speed.defl=35
    //% switchInterval.defl=1000
    //% weight=100
    export function addBasicMovementAI(sprite: Sprite, speed: number, switchInterval: number) {
        removeBasicMovementAI(sprite)
        _trackedSprites.push(sprite)
        _trackedSpeeds.push(speed)
        _trackedIntervals.push(switchInterval)
        control.runInParallel(function () {
            while (_trackedSprites.indexOf(sprite) >= 0) {
                let i = _trackedSprites.indexOf(sprite)
                let s = _trackedSpeeds[i]
                let iv = _trackedIntervals[i]
                sprite.setVelocity(randint(0 - s, s), randint(0 - s, s))
                pause(iv)
            }
            sprite.setVelocity(0, 0)
        })
    }

    /**
     * Remove basic movement AI from a sprite and stop its movement.
     * @param sprite the sprite to remove AI from
     */
    //% blockId=sprite_ai_remove_basic_movement
    //% block="remove basic movement AI from $sprite"
    //% sprite.shadow=variables_get
    //% sprite.defl=mySprite
    //% weight=90
    export function removeBasicMovementAI(sprite: Sprite) {
        let idx = _trackedSprites.indexOf(sprite)
        if (idx >= 0) {
            _trackedSprites.removeAt(idx)
            _trackedSpeeds.removeAt(idx)
            _trackedIntervals.removeAt(idx)
        }
    }

    /**
     * Get the current AI speed of a sprite.
     * Returns 0 if the sprite has no AI.
     * @param sprite the sprite to check
     */
    //% blockId=sprite_ai_get_speed
    //% block="get $sprite AI speed"
    //% sprite.shadow=variables_get
    //% sprite.defl=mySprite
    //% weight=80
    export function getSpeed(sprite: Sprite): number {
        let idx2 = _trackedSprites.indexOf(sprite)
        if (idx2 >= 0) {
            return _trackedSpeeds[idx2]
        }
        return 0
    }

    /**
     * Get the current AI switch interval of a sprite.
     * Returns 0 if the sprite has no AI.
     * @param sprite the sprite to check
     */
    //% blockId=sprite_ai_get_switch_interval
    //% block="get $sprite AI switch interval"
    //% sprite.shadow=variables_get
    //% sprite.defl=mySprite
    //% weight=70
    export function getSwitchInterval(sprite: Sprite): number {
        let idx3 = _trackedSprites.indexOf(sprite)
        if (idx3 >= 0) {
            return _trackedIntervals[idx3]
        }
        return 0
    }

    /**
     * Check if a sprite currently has basic movement AI.
     * @param sprite the sprite to check
     */
    //% blockId=sprite_ai_has_basic_movement
    //% block="$sprite has basic movement AI"
    //% sprite.shadow=variables_get
    //% sprite.defl=mySprite
    //% weight=60
    export function hasBasicMovementAI(sprite: Sprite): boolean {
        return _trackedSprites.indexOf(sprite) >= 0
    }
}
