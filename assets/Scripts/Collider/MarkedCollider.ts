import { ExpertComponent } from "../Component/ExpertComponent";
import { ExpertEventHandler } from "../Component/ExpertEventHandler";
import { ICollide } from "../IExtend/ICollide";
import { game_support } from "../Support/GameSupport";
import { supporter } from "../Support/Support";

const {ccclass, property, executeInEditMode} = cc._decorator;

export namespace TS
{
    export type OnCallBack = (other: MarkedCollide) => void;
}

@ccclass
@executeInEditMode
export default class MarkedCollide extends ExpertComponent implements ICollide
{
    @property(
        {
            type: [String]
        }
     )
    stringg: string[] = [];

    @property(
        {
            type: [ExpertEventHandler]
        }
    )
    on_collide_events: ExpertEventHandler[] = [];

    @property(
        {
            type: [ExpertEventHandler]
        }
    )
    stay_collide_events: ExpertEventHandler[] = [];
    
    @property(
        {
            type: [ExpertEventHandler]
        }
    )
    exit_collide_events: ExpertEventHandler[] = [];

    _onCollide(other: any) 
    {
        this._fast_events(other, this.on_collide_events);
    }

    _onStayCollide(other: any) 
    {
        this._fast_events(other, this.stay_collide_events);
    }

    _onExitCollide(other: any) 
    {
        this._fast_events(other, this.exit_collide_events);
    }

    preException(): void {

    }

    onCollisionEnter(other, self)
    {
        this._fast_callback(other.node, (other: MarkedCollide) => {other._onCollide(this.node);} )
    }

    onCollisionStay(other, self)
    {
        this._fast_callback(other.node, (other: MarkedCollide) => {other._onStayCollide(this.node)});
    }

    onCollisionExit(other, self)
    {
        this._fast_callback(other.node, (other: MarkedCollide) => {other._onExitCollide(this.node)});
    }

    protected _fast_callback(target: cc.Node, func: TS.OnCallBack)
    {
        let aura = target.getComponents(MarkedCollide);

        for(const ret of aura)
        {
            func(ret);
        }
    }

    protected _fast_events(target: cc.Node, events: ExpertEventHandler[])
    {
        for(const ret of events)
        {
            ret.execute();
        }
    }

    protected update(dt: number): void 
    {
        if(CC_EDITOR)
        {
            this.stringg = supporter.removeContainChar(supporter.getMethodsAsString(this.constructor.prototype), game_support.exptions_char_arr);
        }
    }

    init()
    {
        console.log(this.constructor.prototype)
    }


}
