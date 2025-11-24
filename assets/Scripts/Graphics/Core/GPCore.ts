import executeInEditMode = cc._decorator.executeInEditMode;
import requireComponent = cc._decorator.requireComponent;
import {ExpertComponent} from "../../Component/ExpertComponent";
import GPCircle from "../GPCircle";

const {ccclass, property} = cc._decorator;

@ccclass
@executeInEditMode()
@requireComponent(cc.Graphics)
export abstract class GPCore extends ExpertComponent
{
    private rad_size: number = 24;
    protected graphics: cc.Graphics = null;

    @property(
        {

        }
    )
    protected refresh: boolean = false;

    init()
    {
        this.graphics = this.node.getComponent(cc.Graphics);
    }
    preException(): void
    {
    }

    protected genNode(name: string, color: cc.Color)
    {
        let node = new cc.Node();
        node.name = name;
        node.setContentSize(this.rad_size*2, this.rad_size*2)

        let gr = node.addComponent(cc.Graphics);
        gr.strokeColor = color;
        gr.fillColor = color;

        let cir = node.addComponent(GPCircle);
        cir.setup(this.rad_size, true)

        this.node.addChild(node);
        return node;
    }

    protected abstract generatePhysic();

    protected update(dt: number)
    {
        if(CC_EDITOR)
        {
            this.editorUpdate();
            if(this.isReady() && this.refresh)
            {
                this.readyUpdate();
            }
        }

    }

    protected abstract readyUpdate();
    protected editorUpdate() {};

    protected isReady(): boolean
    {
        return !!this.graphics;
    }
}
