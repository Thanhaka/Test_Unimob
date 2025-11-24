const {ccclass, property, executeInEditMode} = cc._decorator;
​
@ccclass
@executeInEditMode
export default class DupPart extends cc.Component 
{
    @property( 
        {
​
        }
    )
    gen: boolean = false;
​
    @property(
        {
            type: sp.Skeleton
        }
    )
    ske: sp.Skeleton = null;

    @property(
        {
            type: [String],
            readonly: true
        }
    )
    p: string[] = []


    @property(
        [String]
    )
    parts: string[] = [];
​
    once: boolean = true;
    _sync: sp.Skeleton = null;
​
    update(dt)
    {
        if(!CC_EDITOR && this.once) { this.gen = true; this.once = false}
        if(this.ske)
        {
            //this.p = this.ske.skeletonData.getRuntimeData().slots;
        }
        if( this.gen)
        {
            this.gen = false;
​
            let n = new cc.Node("DUP");
            this.node.parent.addChild(n)
            let s = n.addComponent(sp.Skeleton);
            n.setPosition(this.node.getPosition());
​
            s.skeletonData = this.ske.skeletonData;
            s.defaultSkin = "default"
            s.animation = this.ske.animation;

            this.parts.forEach(value => 
                {
                    this.dup(value, s, this.ske)
                })
​
            this.doing();
            this._sync = s;
        }
        
    }
​
    doing()
    {
        let x = (this.ske.skeletonData.getRuntimeData().slots);
        console.log(x)
    }
​
    dup(name: string, set: sp.Skeleton, target: sp.Skeleton)
    {
        let ss = target.findSlot(name);
        let sx = set.findSlot(name);
        let att = ss.getAttachment();
        sx.setAttachment(att);
    }
​
    next_anim()
    {
        this.ske.animation = "Lose";
        this._sync.animation = "Lose";
    }
}