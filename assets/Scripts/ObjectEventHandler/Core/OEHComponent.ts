import {ExpertComponent} from "../../Component/ExpertComponent";
import OEHContainer from "./OEHContainer";
import executeInEditMode = cc._decorator.executeInEditMode;
import {OEHPreview, OEHPreviewContainer} from "./OEHPreview";
import {game_support} from "../../Support/GameSupport";


const {ccclass, property} = cc._decorator;

@ccclass
@executeInEditMode()
export default class OEHComponent extends ExpertComponent
{
    antiDuplicate = true;

    //*******************************************
    //* VARIABLES
    //*

    @property( {
        displayName: "See more:", 
        tooltip: "Mark me to see all details of this ObjectEventHandler",
    })
    protected viewFullDetails: boolean = false;     

    @property()
    protected container: OEHContainer[] = [];

    /*******************************************
     * EDITOR VARIABLES
     */

    @property(
        {
            displayName: "Create Preview",
            tooltip: "Check this box to create the container by the static function.",
        }
    )
    create: boolean = false;

    @property(
        {
            type: [OEHPreviewContainer],
            readonly: true,
            tooltip: "The preview of the ObjectEventHandler's container.",
            visible() {return this.preview.length > 0},
            displayName: "[Preview-Container]"
        }
    )
    protected preview: OEHPreviewContainer[] = [];

    @property(
        {
            visible()
            {
                if(this.preview.length <= 0) return false;
                for(const ret of this.preview)
                {
                    if(ret.removingMarked) return true;
                }
            }
        }
    )
    private confirm_remove: boolean = false;

    preException(): void
    {

    }

    protected init()
    {
        if(!CC_EDITOR)
        {
            //this.container = OEHContainer.create(this.preview);
            //this.container.onEnter();
            for(let i = 0; i < this.preview.length; i ++)
            {
                this.container[i] = OEHContainer.create(this.preview[i]);
            }
            this.sort(this.container);
            for(const ret of this.container)
            {
                ret.onEnter();
            }
        }
        else
        {
            this.confirm_remove = true;
        }
    }

    protected update(dt: number)
    {
        if(CC_EDITOR)
        {
            this.EDoFlush();
            this.EFlushPreviewContainer();
            this.ECreatePreviewContainer();
            this.EPreviewVisit(dt);
            this.sort(this.preview);
        }
        else
        {
            this.containerVisit(dt);
        }
    }

    private EDoFlush()
    {
        if(this.confirm_remove)
        {
            this.confirm_remove = false;
            let temp: number[] = [];
            for(let i = 0; i < this.preview.length; i++)
            {
                if(this.preview[i].removingMarked)
                {
                    temp.push(i);
                }
            }
            for(let j = temp.length - 1; j >= 0; j--)
            {
                for(let i = this.preview.length - 1; i >= 0; i--)
                {
                    if(temp[j] === i)
                    {
                        temp.splice(j, 1);
                        this.preview.splice(i, 1);
                    }
                }
            }
        }
    }
    private containerVisit(dt)
    {
        for(const ret of this.container)
        {
            ret.visit(dt);
        }
    }

    private EFlushPreviewContainer()
    {
            for (let i = this.preview.length - 1; i >= 0; i--)
            {
                if(!this.preview[i].isValid())
                {
                    //this.preview.splice(i, 1);
                    this.preview[i].markedAsRemove(true);
                    this.confirm_remove = true;
                }
            }
    }

    private EPreviewVisit(dt)
    {
        //this.preview.visit(dt)
        for(const ret of this.preview)
        {
            ret.visit(dt);
        }
    }
    private ECreatePreviewContainer()
    {
        if(this.create)
        {
            this.create = false;
            this._create_preview_container_API();
        }
    }

    public _create_preview_container_API()
    {
        
        let temp = OEHPreviewContainer.create(this);
        if(temp.isValid())
        {
            this.preview.push(temp);
            return temp;
        }
    }

    protected antiDuplicateFunction()
    {
        game_support.antiDuplicateFunction(this.node, OEHComponent);
    }

    onCollisionEnter(other, self)
    {
        if(CC_EDITOR) return;
        for(const ret of this.container)
        {
            ret.onCollider(other, self);
        }
    }

    private sort(target: any[])
    {
        target.sort( (l, r) => {return r.getOrder - l.getOrder}) //< Resort
    }
}
