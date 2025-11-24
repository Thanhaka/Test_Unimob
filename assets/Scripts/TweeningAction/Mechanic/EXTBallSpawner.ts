import { ScalerEffect } from "../../Component/ExtendObjects";
import SpawnRect from "../../EndGame/SpawnRect";

import { e_gfm_reg } from "../../Support/Decorators";
import { game_support } from "../../Support/GameSupport";
import { supporter } from "../../Support/Support";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const { ccclass, property } = cc._decorator;

@ccclass('EXTBallSpawnerHelper')
export class EXTBallSpawnerHelper {

    @property(
        {
            type: cc.Prefab,
            tooltip: "Drag the prefab sample to spawn here.",
            visible() {
                return !this.nSample;
            }
        }
    )
    sample: cc.Prefab = null;

    @property(
        {
            type: cc.Node,
            tooltip: "Drag the sample node instead of the prefab to spawn here.",
            displayName: "Node Sample",
            visible() {
                return !this.sample;
            }
        }
    )
    nSample: cc.Node = null;

    @property(
        {
            type: cc.Node,
            tooltip: "Drag the target `parent` you want to add all you ball to. Leave it null if you want the `parent` is this node.",
            visible() {
                return this.sample || this.nSample;
            }
        }
    )
    targetParent: cc.Node = null

    @property(SpawnRect)
    spawnRect: SpawnRect = null;

    @property()
    enable_effect: boolean = false;

    @property(
        {
            type: ScalerEffect,
            visible() { return this.enable_effect; }
        }
    )
    scaler: ScalerEffect = new ScalerEffect();


    _destroyedNum: number = 0;

    _cloner: cc.Node = null;

    _log: string = "[BaseSpawner] Log: ";


    action(action: cc.Tween<any>): cc.Tween<any> {
        action.call(() => {

            if (this.nSample) this.nSample.active = false;
            if (this.nSample) {
                this._cloner = cc.instantiate(this.nSample);
                this._cloner.active = true;
                this.nSample.removeFromParent(true);
            }
            else if (this.sample) {
                this._cloner = cc.instantiate(this.sample);
            }

            console.log("Run Spawner");

            if (this._cloner) {
                let ret = cc.instantiate(this._cloner);
                let x = this.spawnRect.node.x;
                let y = this.spawnRect.node.y;
                // if (this.spawnRect) {
                //     let rect = this.spawnRect.getRect();

                //     x = Math.random() * rect.width + rect.x;
                //     y = Math.random() * rect.height + rect.y;

                // }
                //this._storage.push(ret);
                ret.setPosition(x, y);
                this.targetParent.addChild(ret);
                ret.group = this._cloner.group;

                if (this.targetParent) {
                    if (!this.targetParent.activeInHierarchy) {
                        ret.removeFromParent(true)
                    }

                    game_support.setNewParent(ret, this.targetParent);
                    supporter.log(ret.position.x, "  ------  ", this.targetParent.x)
                }
            }
        })
        return action;
    }
}


@e_gfm_reg(_ExtO_S_)
@ccclass('EXTBallSpawner')
export class EXTBallSpawner extends EXTObject {

    _descripton: string = "Spawner from node to target parent";
    @property(
        {
            override: true,
            visible() { return false; }
        }
    )
    duration: number = 0;
    @property(
        {
            type: EXTBallSpawnerHelper,
            tooltip: "Target direction."
        }
    )
    action: EXTBallSpawnerHelper = new EXTBallSpawnerHelper();

    _gen(action: cc.Tween): cc.Tween<any> {
        return this.action.action(action);
    }



}
