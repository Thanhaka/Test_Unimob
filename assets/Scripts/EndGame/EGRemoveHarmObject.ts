import {EGCBase} from "./EGCBase";
import {game_support} from "../Support/GameSupport";
import FCBallSpawner from "./FCBallSpawner";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('EndGame/Remove Harm Object')
export default class EGRemoveHarmObject extends EGCBase
{
    _log: string = "[EGRemoveHarmObject] Log: ";

    //@property(
    //    {
    //        type: [ItemSpawner],
    //        tooltip: "Drag all the harm spawner here.",
    //    }
    //)
    //harmfullyObjectSpawner: ItemSpawner[] = [];

    @property(
        {
            type: [FCBallSpawner],
            tooltip: "Drag all the harm spawner here.",
        }
    )
    harmfullyObjectSpawner: FCBallSpawner[] = [];

    dispatch(target: cc.Node, callback: Function): void
    {
        this.finish = this.isFinish();
    }

    isFail(): boolean {
        return false;
    }

    isFinish(): boolean {
        return game_support.returnBooleanWithMessage(this.harmfullyObjectSpawner.every( (i) => i.allBallDestroyed()), this.logString("ALL HARM OBJECT SPAWNER HAS BEEN DESTROYED"));
    }

    preException(): void {
    }

    protected onLoad() {
        super.onLoad();
    }

    protected start() {
    }
}
