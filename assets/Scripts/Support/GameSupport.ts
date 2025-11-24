import {supporter} from "./Support";
import {gm} from "./GameMaster";
import { ExpFraction } from "./Math/Fraction";
import NotifyNode from "../Wizzard/NotifyNode";
import { CleanType } from "../Component/ENUM";

const {ccclass, property} = cc._decorator;

/**
 * @des A class contain many helpful functions that help you lazier to code.
 * @des game_support need to import many other things so this only work with cocos creator game.
 *
 * @author pTSern
 */
export const game_support =
{
    

    /**
     *
     * @param target The node target
     * @param delay The delay time
     * @note Delay > Change Opacity > Callback
     *
     */
    customFade(target: cc.Node, delay: number)
    {
        cc.tween(target)
            .sequence(
                cc.tween(target).to(delay, { opacity: 0 }),
                cc.tween(target).to(delay, { opacity: 255}))
            .repeatForever()
            .start();
    },

    convertToWorldSpace(target: cc.Node, self: cc.Node, pos: cc.Vec3 = cc.v3(0, 0, 0))
    {
        let ts = target.convertToWorldSpaceAR(pos);
        return self.convertToNodeSpaceAR(ts);
    },

    setNewParent(self: cc.Node, parent: cc.Node, pos: cc.Vec3 = cc.v3(0, 0, 0))
    {
        let ts = self.convertToWorldSpaceAR(pos);
        self.setParent(parent);
        self.setPosition(parent.convertToNodeSpaceAR(ts));
    },

    setNewChild(child: cc.Node, parent: cc.Node, pos: cc.Vec3 = cc.v3(0,0,0))
    {
        let ts = child.convertToWorldSpaceAR(pos);
        parent.addChild(child);
        child.setPosition(parent.convertToWorldSpaceAR(ts));
    },

    returnBooleanWithMessage(cond: boolean, trueMessage: string = "", falseMessage: string = "")
    {
        if(cond)
        {
            if(!!trueMessage) gm.log(trueMessage);
            return true;
        }
        if(!!falseMessage) gm.log(falseMessage);
        return false;
    },

    antiDuplicateFunction(node: cc.Node, name: any)
    {
        const components = node.getComponents(cc.Component);

        const duplicates = components.filter(component => component !== this && component instanceof name);

        supporter.Assert(duplicates.length <= 1, "[" + name.name + ("] ERROR: Detect duplicate Component in which one should not be duplicated."), true, node)

    },

    awaitToSomething(target, timer: number, callback: Function)
    {
        cc.tween(target).delay(timer).call( callback).start();
        return target;
    },
    stopAwait(target)
    {
        cc.Tween.stopAllByTarget(target);
    },

    generateUUID(prefix: string = '')
    {
        return prefix + supporter.GenerateUN().toString();
    },

    loadPrefab(dir: string, callback: Function, errCb: Function)
    {
        let start = Date.now();
        cc.resources.load(dir, (err, prefab: cc.Prefab) =>
        {
            if (err)
            {
                supporter.error(err);
                if (errCb) errCb(err);
                return;
            }

            if (callback) 
            {
                let end = Date.now();
                supporter.log("[GameSupport] Loaded `" + dir + "` in " + (end - start)/1000 + "ms");
                callback(prefab);
            }
        });
    },

    directLoadPrefab(prefab: cc.Prefab)
    {
    },

    refreshAsset(dir: string)
    {
        Editor.assetdb.refresh(dir);
    },

    exptions_char_arr: ["_", "constructor", "init", "update", "onCollisionEnter", "onLoad", "onCollisionExit", "onCollisionStay", "onLoad", "start", "onEnable", "onDestroy", "onDisable", "preException", "antiDuplicate"],

    /**
     * | 
     * @param tween 
     * @returns 
     */
    getTargetFromTween(tween: cc.Tween): cc.Node
    {
        //@ts-ignore
        return tween.set()._target;
    },



    /**
     * 
     * @param percent The percent of the rate of the gacha.
     * @note
     * | The percent rate must be > 0.
     * 
     * @example 
     * | You want to create a 50 - 50 gacha.
     * ```
     * game_support.d_gacha(50);    // The method itself will do the 50/100 then, so u no need to worry about.
     * ```
     */
    d_gacha(percent: number,)
    {
        if(percent <= 0) return false;
        if(percent >= 100) return true;

        return this.f_gacha(ExpFraction.create_from_decimal(percent/100));
    },

    f_gacha(rate: ExpFraction)
    {
        
        rate.short_cut();
        let luck = supporter.RandomInt(1, rate.d);

        console.log(luck, (rate.n - (rate.d / 2)) - 1, rate.n + "/"+rate.d)
        
        if(rate.n * 2 <= rate.d && luck % 2 == 0 && luck <= rate.n * 2) return {luck: luck, rate: true, total: rate.d};

        if(rate.n * 2 > rate.d)
        {
            if(luck % 2 == 0) return {luck: luck, rate: true, total: rate.d};
            if(luck % 2 != 0 && luck/2 <= (rate.n - (rate.d / 2)) - 1) return {luck: luck, rate: true, total: rate.d};
        }

        return {luck: luck, rate: false, total: rate.d};
    },

    gacha(numerator: number, denominator: number)
    {
        if(numerator > denominator) return true;
        return this.f_gacha(ExpFraction.create(numerator, denominator));
    },

    remove_component<T extends cc.Component>(node: cc.Node, type: {prototype: T})
    {
        if(node.getComponent(type))
        {
            node.removeComponent(typeof type);
            game_support.remove_component(node, type);
        }
    },

    instance_pop_up(node: cc.Node, message: string)
    {
        let child = new cc.Node("NOTIFY");
        child.color = cc.Color.YELLOW;
        

        let lab = child.addComponent(cc.Label);
        lab.string = message;

        let x = child.addComponent(NotifyNode);
        x.set(3, 0.25, 0.25, 0.5, CleanType.NODE);
        x.execute();
        node.addChild(child);
    }
}