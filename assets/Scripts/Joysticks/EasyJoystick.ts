const {ccclass, property} = cc._decorator;

export enum JoystickType{
    FIXED = 0,
    DYNAMIC = 1
}

@ccclass
export default class EasyJoystick extends cc.Component {

    @property({ type: cc.Enum(JoystickType)})
    joystickType: JoystickType = JoystickType.FIXED;
    
    @property(cc.Node)
    stick: cc.Node = null;

    @property(cc.Node)
    ring: cc.Node = null;

    @property(Number)
    radius: number = 100;

    public direction: cc.Vec2 = cc.Vec2.ZERO;

    public static readonly E_JOYSTICK_MOVE = "joystick_move";
    public static readonly E_JOYSTICK_END = "koystick_end";

    private start_pos : cc.Vec2 = cc.Vec2.ZERO;

    protected onLoad(): void {
        if (this.joystickType == JoystickType.DYNAMIC){
            this.ring.active = false;
            this.stick.active = false;
        }

        this.start_pos = this.ring.getPosition();
    }
}
