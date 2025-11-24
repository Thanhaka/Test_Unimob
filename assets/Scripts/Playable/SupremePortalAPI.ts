
import { TouchManager } from "../Touch/TouchManager";
import MraidOpener from "./MraidOpener";
import { SupremePortal } from "./SupremePortal";

const {ccclass, property} = cc._decorator;

@ccclass
export default class SupremePortAPI extends cc.Component {
    
    ExcuteMraid(){
        MraidOpener._instance.execute();
    }
    ENABLE_MRAID(){
        MraidOpener._instance.node.active = true;
    }
    DO_FLASH(){
        SupremePortal.instance();
    }
    DO_RESET(){
        TouchManager.instance.reset();
    }
}
