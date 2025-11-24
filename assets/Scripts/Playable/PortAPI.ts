
import MraidOpener from "./MraidOpener";
import Port from "./Port";

const {ccclass, property} = cc._decorator;

@ccclass
export default class PortAPI extends cc.Component 
{

    NEXT(event, duration: number = 0)
    {
        this.scheduleOnce( () =>
        {
            Port.instance.next();
        }, duration)
        
    }

    RELOAD(event, duration: number = 0)
    {
        this.scheduleOnce( () =>
        {
            Port.instance.reload();
        }, duration)
    }

    ENABLE_MRAID()
    {
        Port.instance.activeMraid();
    }

    OFF_MRAID()
    {
        Port.instance.inactiveMraid();
    }

    DO_PLASH(){
        Port.instance.doFlash();
    }

    ExcuteMraid(){
        MraidOpener._instance.execute();
    }
}
