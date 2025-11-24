import {FastComponent} from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Custom Animation/Cinematic Hand')
export default class FCCinematicHand extends FastComponent
{
    _log: string = "[FCCinematicHand] Log: ";

    @property(
        {
            type: cc.Vec2
        }
    )
    target: cc.Vec2 = cc.v2(0,0);

    @property(
        {

        }
    )
    angle: number = 0;

    @property(
        {

        }
    )
    delay: number = 0;


    protected init()
    {
        this._temp = this.node.position;
    }

    protected mechanic()
    {
        cc.tween(this.node)
            .repeatForever(
                cc.tween(this.node)
                    .to(1, {position: cc.v3(this.target)})
                    .by(0.5, {angle: this.angle, scale: -0.2})
                    .by(0.5, {angle: -this.angle, scale: 0.2})
                    .to(0.5, {opacity: 0})
                    .to(0, {position: this._temp})
                    .delay(this.delay)
                    .to(0.25, {opacity: 255})
            )
            .start()
    }

    preException(): void {
    }
}
