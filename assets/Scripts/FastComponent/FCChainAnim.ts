import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass()
@menu('Fast Component/Spine/ChainAnim')
export default class FCChainAnim extends FastComponent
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

    mechanic()
    {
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

    preException(): void {
    }
}
