import {EGCollectItems} from "../EndGame/EGCollectGem";

const {ccclass, property} = cc._decorator;

@ccclass
export default class FilledEndGameAPI extends cc.Component 
{
    @property(
        {
            type: EGCollectItems
        }
    )
    api_ref!: EGCollectItems;

    @property( 
        {
        }
    )
    remove_at_end: boolean = false;

    @property(
        {
            min: 0,
            visible() 
            {
                return this.remove_at_end;
            }
        }
    )
    delay_remove: number = 0;

    _sprite_!: cc.Sprite;

    protected onLoad(): void 
    {
        this._sprite_ = this.node.getComponent(cc.Sprite);    
        if(!this._sprite_) this._sprite_ = this.node.addComponent(cc.Sprite);

        this._sprite_.type = cc.Sprite.Type.FILLED;
    }

    protected update(dt: number): void 
    {
        const u = this.api_ref.percentage;
        this._sprite_.fillRange = u;
        if(u >= 1 && this.remove_at_end)
        {
            this.scheduleOnce(() => 
                              {
                                  this.node.destroy();
                              }, this.delay_remove)
        }

    }
}
