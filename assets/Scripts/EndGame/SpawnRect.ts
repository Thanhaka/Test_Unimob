import executeInEditMode = cc._decorator.executeInEditMode;

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Spawner/Spawn Rect')
@executeInEditMode()
export default class SpawnRect extends cc.Component
{

    @property({readonly: true, visible(){return false;}})
    loaded: boolean = false;
    onLoad ()
    {
        if(CC_EDITOR && !this.loaded)
        {
            this.loaded = true;
            this.node.width = 50;
            this.node.height = 50;
        }
    }


    protected update(dt: number)
    {
        if(CC_EDITOR)
        {
            this.node.anchorX = 0;
            this.node.anchorY = 0;
        }
    }

    getRect()
    {
        return new cc.Rect(this.node.x, this.node.y, this.node.width, this.node.height);
    }

}
