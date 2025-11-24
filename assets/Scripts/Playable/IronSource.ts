//LOAD the game, but do not start it until the ad is visible
var screenSize: any;
window.addEventListener("load", function ()
{
    // @ts-ignore
    (dapi.isReady()) ? onReadyCallback() : dapi.addEventListener("ready", onReadyCallback);
    //here you can put other code that not related to presenting any media information - do not play any audio/video/images at this moment
    //use this to prepare your creative to be shown(i.e. do necessary calculations or pre-loads)
});
function onReadyCallback() {
    //no need to listen to this event anymore
    // @ts-ignore
    dapi.removeEventListener("ready", onReadyCallback);
    // @ts-ignore
    dapi.addEventListener("audioVolumeChange", audioVolumeChangeCallback); //this event is used to get info about any volume state change
    // @ts-ignore
    let isAudioEnabled = !!dapi.getAudioVolume();
    // @ts-ignore
    if (dapi.isViewable())
    {
        adVisibleCallback({ isViewable: true });
    }

    // @ts-ignore
    dapi.addEventListener("viewableChange", adVisibleCallback); //this event is used to know when the ad was visible/hidden
    // @ts-ignore
    dapi.addEventListener("adResized", adResizeCallback); //this event is used recalculate ad UI items(mostly upon rotation)
}
function startGame() {
    //start your game here
    // @ts-ignore
    screenSize = dapi.getScreenSize();
    //(add your own code here)
}
function pauseGame() {
    //pause your game here(add your own code here)
}
function adVisibleCallback(event) {
    console.log("isViewable " + event.isViewable);
    if (event.isViewable)
    {
        // @ts-ignore
        screenSize = dapi.getScreenSize();
        //START or RESUME the ad (add your own code here)
        event.startGame(); //example of function that can be called to start game
    } else {
        //PAUSE the ad and MUTE sounds or DO nothing if creative hasnât been launched yet (add your own code here)
        event.pauseGame(); //example of function that can be called to pause game
    }
}
function adResizeCallback(event) {
    screenSize = event;
    console.log("ad was resized width " + event.width + " height " + event.height);
}
//When user clicks on the download button - use openStoreUrl function
function userClickedDownloadButton(event)
{
    // @ts-ignore
    dapi.openStoreUrl();
}
function audioVolumeChangeCallback(volume) {
    let isAudioEnabled = !!volume;
    if (isAudioEnabled) {
        //START or turn on the sound(add your own code here)
    } else {
        //PAUSE the turn off the sound(add your own code here)
    }
}