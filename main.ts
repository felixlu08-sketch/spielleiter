input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    radio.sendNumber(1)
    basic.showIcon(IconNames.ArrowNorth)
    basic.pause(500)
    basic.clearScreen()
    basic.showIcon(IconNames.Yes)
})
radio.setGroup(1)
basic.showIcon(IconNames.Yes)
basic.forever(function () {
	
})
