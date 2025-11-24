import { FastComponent } from "../Component/FastComponent";
import MraidOpener from "../Playable/MraidOpener";
import TouchManager from "../Touch/TouchManager";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Playable/Mraid-API')
export default class FCMraidAPI extends FastComponent
{
    protected mechanic() {
        this.DIRECT_OPEN();
    }

    preException(): void {
    }

    DIRECT_OPEN()
    {
        MraidOpener.getInstance().execute();
        TouchManager.instance.reset()
    }

    ACTIVE()
    {
        MraidOpener.getInstance().enable();
        TouchManager.instance.reset()
    }

    DEACTIVE()
    {
        MraidOpener.getInstance().disable();
        TouchManager.instance.reset()
    }
}
