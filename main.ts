controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.anyButton.onEvent(ControllerButtonEvent.Released, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.anyButton.onEvent(ControllerButtonEvent.Repeated, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    PanelOpen = 1
    Verify_User = game.askForString("What is your account user", 24)
    Verify_Pass = game.askForString("What is your account password", 24)
    if ((Verify_User && Verify_Pass) == (Owner_User && Owner_Password)) {
        Nothing_for = game.askForNumber("How much time you want bruh")
        PanelOpen = 0
    } else {
        game.splash("Your not the owner")
        pause(1000)
        PanelOpen = 0
        game.splash("Im going to remove all your time")
        Nothing_for = 0
    }
})
controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
let Verify_Pass = ""
let Verify_User = ""
let Owner_Password = ""
let Owner_User = ""
let Nothing_for = 0
let PanelOpen = 0
PanelOpen = 0
Nothing_for = 0
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    f . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
Owner_User = "NoodleKing"
Owner_Password = "BurbIsSoDumbAndTrash"
forever(function () {
    mySprite.sayText("You have been doing nothing for " + Nothing_for + " sec")
    Nothing_for += 1
    pause(1000)
})
