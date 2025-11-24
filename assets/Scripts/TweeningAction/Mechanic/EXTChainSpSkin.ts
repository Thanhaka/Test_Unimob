import { e_gfm_reg } from "../../Support/Decorators";
import { supporter } from "../../Support/Support";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTChainSpSkin')
export default class EXTChainSpSkin extends EXTObject
{
    @property(
        {
            visible() {return false},
            override: true
        }
    )
    duration: number = 0;

    @property(sp.Skeleton)
    target: sp.Skeleton = null;

    @property(
        {
            visible() {return this.target;}
        }
    )
    enable_helper: boolean = false;

    @property(
        {
            readonly: true,
            type: [String],
            visible() {return this.enable_helper;}
        }
    )
    skin_list: string[] = [];

    @property(
        {
            displayName: "----------------------",
            readonly: true,
            visible() {return this.enable_helper;}
        }
    )
    NULL: string = "-----------------------------------------------------------------------------------------------------------------------"

    @property(
        {
            visible() {return this.target}
        }
    )
    skin: string = "";

    @property(
        {
            readonly: true,
            visible() {return !!this.MSG}
        }
    )
    MSG: string = "";

    _descripton: string = "Change the target skin of a spine skeleton.";
    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call( () =>
        {
            this.target.setSkin(this.skin);
            this.log(this.skin_list)
        })
        return action;
    }

    e_update(dt: number): void 
    {
        if(!this.target) return;
        //this.skin_list = [];
        
        let ret: string[] = [];

        this.target.skeletonData.getRuntimeData().skins.forEach( value => {ret.push(value.name)})

        this.skin_list = ret;

        if(!supporter.isContain<string>(this.skin, this.skin_list))
        {
            this.MSG = "SKIN NOT FOUND";
        }
        else this.MSG = "";
    }
}
