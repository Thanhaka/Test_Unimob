import { FastComponent } from "../../Component/FastComponent";
import { game_support } from "../../Support/GameSupport";
import executeInEditMode = cc._decorator.executeInEditMode;
import { ScalerEffect } from "../../Component/ExtendObjects";
import { ByTo } from "../../Component/ENUM";
import { supporter } from "../../Support/Support";
import SpawnRect from "../../EndGame/SpawnRect";

const { ccclass, property } = cc._decorator;


@ccclass
@executeInEditMode()
export abstract class FCBaseSpawner extends FastComponent {
    @property({ readonly: true, visible() { return false; } })
    loaded: boolean = false;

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

    @property()
    random_scale_sample: boolean = false;

    @property({
        type: cc.Vec2,
        visible() { return this.random_scale_sample; },
    })
    scale_target_start: cc.Vec2 = cc.Vec2.ONE;

    @property({
        type: cc.Vec2,
        visible() {
            return this.random_scale_sample;
        },
    })
    scale_target_end: cc.Vec2 = new cc.Vec2(1.1, 1.1);

    @property({
        type: cc.Enum(ByTo),
        visible() {
            return this.random_scale_sample;
        },
    })
    type: ByTo = ByTo.By;

    protected init() {
        if (CC_EDITOR && !this.loaded) {
            this.loaded = true;
            this.node.width = 50;
            this.node.height = 50;
        }
        if (!CC_EDITOR) {
            if (this.nSample) this.nSample.active = false;
            if (this.nSample) {
                this._cloner = cc.instantiate(this.nSample);
                this._cloner.active = true;
                this.nSample.removeFromParent(true);
            }
            else if (this.sample) {
                this._cloner = cc.instantiate(this.sample);
            }
        }
    }


    _log: string = "[BaseSpawner] Log: ";

    preException(): void {
        if (CC_EDITOR) return;
        this.assert(!!this.nSample || !!this.sample, this.logString("There is no sample to clone."));
    }

    clone() {
        if (this._cloner) {
            let ret = cc.instantiate(this._cloner);
            let x = this.node.x;
            let y = this.node.y;
            if (this.spawnRect) {
                let rect = this.spawnRect.getRect();

                x = Math.random() * rect.width + rect.x;
                y = Math.random() * rect.height + rect.y;

            }
            //this._storage.push(ret);
            if (this.random_scale_sample) {
                if (this.type === ByTo.By) {
                    ret.scaleX *= Math.random() * (this.scale_target_end.x - this.scale_target_start.x) + this.scale_target_start.x;
                    ret.scaleY = ret.scaleX;
                }
                else if(this.type === ByTo.To){
                    ret.scaleX = Math.random() * (this.scale_target_end.x - this.scale_target_start.x) + this.scale_target_start.x;
                    ret.scaleY = Math.random() * (this.scale_target_end.y - this.scale_target_start.y) + this.scale_target_start.y;
                }   
            }
            ret.setPosition(x, y);
            this.node.addChild(ret);
            ret.group = this._cloner.group;

            if (this.targetParent) {
                if (!this.targetParent.activeInHierarchy) {
                    ret.removeFromParent(true)
                }

                game_support.setNewParent(ret, this.targetParent);
            }
        }
    }


}
