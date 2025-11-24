import { FCBaseSpawner } from "../FastComponent/Spawner/FCBaseSpawner";


const {ccclass, property, executeInEditMode, menu} = cc._decorator;

@ccclass
@executeInEditMode
@menu('Fast Component/Spawner/Ball Spawner')
export default class FCBallSpawner extends FCBaseSpawner
{
    @property(
        {
            tooltip: "Enable this will create check box to instantly spawn these node direct to it target parent."
         }
    )
    enableMagicSpawner: boolean = false;

    @property(
        {
            tooltip: "Magically spawn all the node.",
            visible()
            {
                return this.enableMagicSpawner;
            }
        }
    )
    instanceSpawn: boolean = false;

    @property
    number: number = 1;

    protected onLoad()
    {
        super.onLoad();
        //if(CC_EDITOR && this.enableMagicSpawner)
        //{
        //    this.nSample = cc.instantiate(this._cloner);
        //    this.node.addChild(this.nSample);
        //    this.nSample.active = false;
        //}
    }

    mechanic()
    {
        for(let i = 0; i < this.number; i++)
        {
            this.clone();
        }
    }

    protected update(dt: number) {
        if(CC_EDITOR && this.enableMagicSpawner)
        {
            if(this.instanceSpawn)
            {
                this.instanceSpawn = false;
                this.mechanic();
            }
        }
    }
    public ballSpaceOut(ball: cc.Node, deActive = true)
    {
        this._destroyedNum ++;
        if(deActive) ball.active = false;
    }

    getDestroyNum()
    {
        return this._destroyedNum;
    }

    getBallNum()
    {
        return this.number;
    }

    allBallDestroyed()
    {
        if(this.number <= 0) return true;
        return this._destroyedNum >= this.number;
    }

    _log: string = "[BallSpawner] Log: "


}

