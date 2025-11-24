import {QuestCondition} from "./EGKillEnemy";
import {EGCBase} from "./EGCBase";
import {game_support} from "../Support/GameSupport";
import MainPin from "../Object/Pin/MainPin";

const {ccclass, property, menu} = cc._decorator;

@ccclass('EGPullPins')
@menu('EndGame/Pull Pin')
export default class EGPullPins extends EGCBase
{
    _log: string = "[EGPullPins] Log: ";

    @property(
        {
            type: cc.Enum(QuestCondition)
        }
    )
    condition: QuestCondition = QuestCondition.BOTH;

    @property(
        {
            type: cc.Integer,
            tooltip: "",
            min: 0,
        }
    )
    pinsNum: number = 0;

    @property(
        {
            type: [MainPin],
            tooltip: "",
        }
    )
    pinsCertain: MainPin[] = [];

    @property(
        {
            type: cc.Float,
            tooltip: "The delay time to force the player to lose the game.",
            min: 0
        }
    )
    delay: number = 3;

    //@property(
    //    {
    //        type: TimerClock
    //    }
    //)
    //clock: TimerClock = null;

    _pulledPin: number = 0;

    dispatch(target: cc.Node, callback: Function): void
    {
        this._pulledPin++;
        this.quickLog("PullPin: " + this._pulledPin.toString() + "/" + this.pinsNum);
        for(let i = 0; i < this.pinsCertain.length; i ++)
        {
            if(this.pinsCertain[i].node === target)
            {
                this.pinsCertain.splice(i, 1);
                this.quickLog("Pin was removed at: " + i.toString() + ", the amount left: " + this.pinsCertain.length);
            }
        }

        //if(this.clock)
        //{
        //    this.clock.node.active = true;
        //}

        this.finish = this.isFinish();

    }

    isFail(): boolean {
        return false;
    }

    isFinish(): boolean
    {
        switch (this.condition)
        {
            case QuestCondition.BOTH:
                return game_support.returnBooleanWithMessage(this._pulledPin >= this.pinsNum && this.pinsCertain.length <=0, this.logString("Finish pull BOTH pin"));
            case QuestCondition.OR:
                return game_support.returnBooleanWithMessage(this._pulledPin >= this.pinsNum || this.pinsCertain.length <=0, this.logString("Finish pull OR pin"));
        }
        return false;
    }

    preException(): void
    {
        this.assert(this.pinsNum > 0 || this.pinsCertain.length >0, this.logString("There is no condition to pass the quest"));
    }

    stopAwait()
    {
        //game_support.stopAwait(this.node);
        cc.Tween.stopAllByTarget(this.node)
    }
}
