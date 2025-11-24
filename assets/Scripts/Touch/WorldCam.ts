const {ccclass, executeInEditMode} = cc._decorator;

@ccclass
@executeInEditMode
export class WorldCam extends cc.Component {

    static instance: WorldCam = null
    main: cc.Camera = null
    protected onLoad(): void {
        if(CC_EDITOR) {
            if(this.getComponent(cc.Camera) == null) this.destroy();
        }

        this.node.on(cc.Node.EventType.POSITION_CHANGED, this.on_move, this);

        WorldCam.instance = this;
        WorldCam.instance.main = this.getComponent(cc.Camera)
    }

    callback: (cam_pos: cc.Vec3) => void = null;

    on_move() {
        if(!this.callback) return;
        this.callback(this.node.position);
    }

    redirect(cam: cc.Camera)
    {
        if(!!cam) WorldCam.instance.main = cam;
    }

    bind_event(cb: (cam_pos: cc.Vec3) => void)
    {
        this.callback = cb; 
    }
}

