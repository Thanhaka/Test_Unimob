import { e_gfm_reg } from "../../Support/Decorators";
import {supporter} from "../../Support/Support";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

enum MARK_STATUS
{
    NONE,
    ADD,
    ROOT_SKIN
}

@ccclass('EXTAddSpSkinHelper')
class EXTAddSpSkinHelper
{
    @property(
        {
            readonly: true
        }
    )
    name: string = "";

    @property(
        {
            tooltip: "Pin me to add.",
            type: cc.Enum(MARK_STATUS)
        }
    )
    mark: MARK_STATUS = MARK_STATUS.NONE;

    @property(
        {
            type: cc.Integer,
            min: 0
        }
    )
    zOrder: number = 0;

    public static create(name: string)
    {
        let ret = new EXTAddSpSkinHelper();
        ret.name = name;
        return ret;
    }
}

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTAddSpSkin')
export default class EXTAddSpSkin extends EXTObject
{
    _descripton: string = "Add a skin to current skin.";

    @property(
        {
            visible() 
            {

                return false;
            }
            ,override: false
        }
    )
    duration: number = 0;

    @property(
        {
            type: sp.Skeleton
        }
    )
    skeleton: sp.Skeleton = null;

    @property()
    _enable_helper_: boolean = false;
    @property()
    get enable_helper() 
    {
        return this._enable_helper_;
    }
    set enable_helper(value: boolean)
    {
        this._enable_helper_ = value;
        if(value)
        {
            this.execute_help();
        }
    }

    execute_help()
    {
       this.temp = this.skeleton;
       this.helpers = [];
       let temp = this.skeleton.skeletonData.getRuntimeData().skins;
       for(const ret of temp)
       {
           this.helpers.push(EXTAddSpSkinHelper.create(ret.name));
       }
    }

    @property()
    sufix_skin_name: string = supporter.GenerateUUID();

    @property(
        {
            type: sp.Skeleton,
            visible() {return false;}
        }
    )
    temp: sp.Skeleton = null

    @property(
        {
            type: [EXTAddSpSkinHelper],
            visible() {return this.enable_helper}
        }
    )
    helpers: EXTAddSpSkinHelper[] = [];

    @property(
        {
            visible() {return false;},
            type: EXTAddSpSkinHelper,
            readonly: true
        }
    )
    last: EXTAddSpSkinHelper = null;

    protected _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call( () =>
        {
            let spx = this.skeleton.skeletonData.getRuntimeData();
            let skin = new sp.spine.Skin(this.sufix_skin_name);
            let base = spx.findSkin(this.last.name);
            skin.addSkin(base);
            for(let i = 0; i < this.helpers.length; i++)
            {
                if(this.helpers[i].mark === MARK_STATUS.ADD)
                {
                    let target = spx.findSkin(this.helpers[i].name);
                    skin.addSkin(target);
                }
            }

            spx.skins.push(skin);
            this.skeleton.setSkin(skin.name);
        })
        return action;
    }

    e_update(dt: number): void 
    {
        this.auto_root();
    }

    auto_root()
    {
        let vec = this.helpers.filter(v => {
            return ((v.mark === MARK_STATUS.ROOT_SKIN) ) 
        });

        if(vec.length > 1)
        {
            for(const ret of vec)
            {
                if(ret === this.last) 
                {
                    ret.mark = MARK_STATUS.ADD;
                }
            }
            vec.filter( v => {if(v.mark === MARK_STATUS.ROOT_SKIN) {this.last = v;} })
        }
        else
        {
            if(!this.last) 
            {
                this.last = vec[0];
                return;
            }
        }
        
    }


}
