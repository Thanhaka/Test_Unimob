import {EGCBase} from "./EGCBase";
import {game_support} from "../Support/GameSupport";

const {ccclass, property, menu} = cc._decorator;

export enum QuestCondition
{
    BOTH,
    OR
}

/** //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 */
@ccclass
@menu('EndGame/Kill Enemies')
export default class EGKillEnemies extends EGCBase
{

    _log: string = "[EGKillEnemies] Log: ";

    @property(
        {
            type: cc.Enum(QuestCondition),
            tooltip: "BOTH: Must pass these two conditions. \nOR: Only need to pass one of these two conditions."
        }
    )
    condition: QuestCondition = QuestCondition.BOTH;

    @property(
        {
            type: cc.Integer,
            min: 0,
            tooltip: "Enter the amount of the enemy here.",
        }
    )
    enemyNum: number= 0;


    @property(
        {
            type: [cc.Node],
            tooltip: "Drag all your enemies node that must be killed."
        }
    )
    nodeEnemies: cc.Node[] = [];

    _killedEnemies = 0;

    dispatch(target: cc.Node, callback: Function): void
    {
        this._killedEnemies++;
        for(let i = 0; i < this.nodeEnemies.length; i++)
        {
            if(this.nodeEnemies[i] === target)
            {
                this.nodeEnemies.splice(i, 1);
            }
        }
        callback();
        this.finish = this.isFinish();
    }

    isFail(): boolean
    {
        return false;
    }

    isFinish(): boolean
    {
        switch (this.condition)
        {
            case QuestCondition.BOTH:
                return game_support.returnBooleanWithMessage(this.nodeEnemies.length <= 0 && this._killedEnemies === this.enemyNum, this.logString("KILL AMOUNTS OF ENEMIES AND THOSE ONE NEED TO BE KILLED."));
            case QuestCondition.OR:
                return game_support.returnBooleanWithMessage(this.nodeEnemies.length <= 0 || this._killedEnemies === this.enemyNum, this.logString("KILL AMOUNTS OF ENEMIES OR THOSE ONE NEED TO BE KILLED."));
        }
    }

    preException(): void
    {
        this.assert(this.enemyNum > 0 || this.nodeEnemies.length > 0, this.logString("No need to kill enemy to pass the quest ??."));
    }

    protected onLoad()
    {
        super.onLoad();
    }

    protected start()
    {

    }
}
