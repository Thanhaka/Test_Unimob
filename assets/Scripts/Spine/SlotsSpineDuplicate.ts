import { readonly } from "../Support/Decorators";

const { ccclass, property, executeInEditMode } = cc._decorator;

@ccclass
export default class SlotsSpineDuplicate extends cc.Component {

    @property(sp.Skeleton)
    ske: sp.Skeleton = null;

    @property(
        {
            type: [String],
            readonly: true
        }
    )
    ps: string[] = [];

    @property(
        {
            type: [String],
        }
    )
    vec: string[] = []; 



    once: boolean = true;
    _sync: sp.Skeleton = null;

    @property(cc.Boolean)
    isThief: Boolean = false;

    protected start() {
        this.setAlpha(false);
        let n = new cc.Node("DUP");
        this.node.parent.addChild(n);
        n.scale = this.ske.node.scale;
        if (this.node.scaleX < 0) n.scaleX = -n.scaleX;
        let s = n.addComponent(sp.Skeleton);
        n.setPosition(this.node.getPosition());
        s.skeletonData = this.ske.skeletonData;
        s.defaultSkin = "default";
        s.animation = this.ske.animation;
        //if (!this.isThief) {
        //    this.dup("HandR", s, this.ske)
        //    this.dup("HandR2", s, this.ske)
        //    this.dup("HandR3", s, this.ske)
        //    this.dup("HandR4", s, this.ske)
        //    this.dup("Gloves/GloveR", s, this.ske)
        //}

        this.vec.forEach(v => 
            {
                this.dup(v, s, this.ske)
            })

        this._sync = s;
    }

    dup(name: string, set: sp.Skeleton, target: sp.Skeleton) {
        let ss = target.findSlot(name);
        let sx = set.findSlot(name);
        if (!!ss && !!sx) {
            let att = ss.getAttachment();
            sx.setAttachment(att);
        }
    }

    next_anim(string: string, loop: boolean = false) {
        if (!!this._sync)
            this._sync.setAnimation(0, string, loop);
    }

    addAnimation(name: string, loop: boolean = false, delay: number = 0) {
        if (!!this._sync)
            this._sync.addAnimation(0, name, loop, delay);
    }

    protected onDisable(): void {
        this.setAlpha(true)
    }

    setAlpha(boolean: boolean = false) {
        let a = 0;
        if (boolean) a = 1;
        //if (this.isThief)
            //for (let i = 0; i < this.ske.skeletonData.getRuntimeData().slots.length; i++) 
            //{
            //    //if (!this.ske.skeletonData.getRuntimeData().slots[i].name.includes("HandR")) {
            //    //    this.ske.skeletonData.getRuntimeData().slots[i].color.a = a;
            //    //}

            //    this.vec.forEach(v =>
            //        {
            //            if(!this.ske.skeletonData.getRuntimeData().slots[i].name.includes(v))
            //            {
            //                console.log("Sjkflasjflasj")
            //                this.ske.skeletonData.getRuntimeData().slots[i].color.a = a;
            //            }
            //        })
            //}

            this.ske.skeletonData.getRuntimeData().slots.forEach(v => 
                {
                    this.vec.forEach( r => 
                        {
                            if(!(v.name === r))
                            {
                                console.log("ASKJFLKASJFKLAJk");
                                v.color.a = a;
                            }
                        })
                })
    }

    protected update(dt: number): void {
        if(CC_EDITOR)
        {
            if(this.ps.length <= 0)
            {
                this.ske.skeletonData.getRuntimeData().slots.forEach( v =>
                    {
                        this.ps.push(v.name);
                    })
            }
        }
    }
}