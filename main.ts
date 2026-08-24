let HUMEDAD = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.temperature())
    if (input.temperature() < 8) {
        basic.showArrow(ArrowNames.South)
    }
    basic.pause(1000)
    basic.showNumber(input.temperature())
    if (input.temperature() > 30) {
        basic.showArrow(ArrowNames.North)
    }
    basic.showNumber(input.temperature())
})
input.onButtonPressed(Button.B, function () {
    HUMEDAD = pins.analogReadPin(AnalogPin.P0)
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
    if (pins.analogReadPin(AnalogPin.P0) < 200) {
        basic.showString("-H")
    }
    if (pins.analogReadPin(AnalogPin.P0) > 600) {
        basic.showString("+H")
    }
})
