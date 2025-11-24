import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import Port from "../Playable/Port";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHChainAnim')
@ccclass('OEHChainAnim')
export default class OEHChainAnim extends ObjectEventHandler
{
    @property(
        {
            type: sp.Skeleton
        }
    )
    target: sp.Skeleton = null;

    @property(
        {
            type: [String]
        }
    )
    anims: string[] = []

    @property(
        {

        }
    )
    loopAtEnd: boolean = false;

    init()
    {

    }

    how_i_work: string;

    EUpdate(dt: number)
    {
    }

    mechanic(other: cc.Node)
    {
        //this.target.setAnimation(0,"",false)
        if(this.anims.length >= 2)
        {
            this.target.setAnimation(0, this.anims[0], false)
            for(let i = 1; i < this.anims.length; i ++)
            {
                if(i === this.anims.length - 1 && this.loopAtEnd)
                    this.target.addAnimation(0, this.anims[i], true);
                else this.target.addAnimation(0, this.anims[i], false);
            }
        }
        else
        {
            this.target.setAnimation(0, this.anims[0], this.loopAtEnd)
        }
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
