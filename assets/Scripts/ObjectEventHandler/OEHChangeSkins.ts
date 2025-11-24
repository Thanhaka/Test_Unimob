import OEHBlockSignals from "./OEHBlockSignals";
import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHChangeSkins')
@ccclass('OEHChangeSkins')
export default class OEHChangeSkins extends ObjectEventHandler {

    init() {
    }

    @property(
        {
            type: sp.Skeleton
        }
    )
    spine: sp.Skeleton = null;

    @property(
        {
        }
    )
    targetSkin: string = "";

    @property()
    isChangeThisSkin: boolean = true;

    @property(
        {
            type: [String]
        }
    )
    skins: string[] = [];

    _sd: sp.spine.SkeletonData = null;

    mechanic()
    {
        this._sd = this.spine.skeletonData.getRuntimeData();
        let skin = new sp.spine.Skin("VIPPRO");
        let base = this._sd.findSkin(this.targetSkin);

        if(this.isChangeThisSkin)
        {
            let temp = null;
            for(const ret of this._sd.skins)
            {
                if(ret.name === "VIPPRO")
                {
                    temp = ret;
                    break;
                }
            }
            if(temp)
            {
                base = temp;
                this._sd.skins.pop();
            }
        }
        skin.addSkin(base);

        for(const ret of this.skins)
        {
            let temp = this._sd.findSkin(ret);
            skin.addSkin(temp);
        }

        this._sd.skins.push(skin);
        this.spine.setSkin(skin.name);
    }

    findSkin(skin: string)
    {
        let s = this._sd.findSkin(skin);
        this.assert(!!s, "This spine: " + this.spine + " does not contain any skin name: " + skin);
        return s;
    }

    preException(): void
    {
    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    onEnter() {
    }

    updater(dt: number) {
    }
}
