basic.showIcon(IconNames.Yes)
basic.forever(function () {
    basic.showIcon(IconNames.Target)
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(pins.digitalReadPin(DigitalPin.P0))
        basic.pause(1000)
    }
    if (pins.digitalReadPin(DigitalPin.P0) < 800) {
        basic.showIcon(IconNames.No)
    }
    if (pins.digitalReadPin(DigitalPin.P0) > 800) {
        basic.showIcon(IconNames.Happy)
        basic.pause(5000)
    }
})
