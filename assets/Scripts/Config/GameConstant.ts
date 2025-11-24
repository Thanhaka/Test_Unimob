import size = cc.size;
import {game_support} from "../Support/GameSupport";


export const game_constant =
{
    skin_uuid: game_support.generateUUID(),
    visibleSize: size(720, 1280),
    halfVisibleSize()
    {
        return this.getVisibleSize(0.5, 0.5)
    },
    getVisibleSize(scaleX: number = 1, scaleY: number = 1)
    {
        return size(this.visibleSize.width * scaleX, this.visibleSize.height * scaleY)
    },
    line: "--------------------------------------------------------------------------------------------------------------------------------------------------------------",
    easing_list: [
        'linear',
        'quadIn',
        'quadOut',
        'quadInOut',
        'cubicIn',
        'cubicOut',
        'cubicInOut',
        'quartIn',
        'quartOut',
        'quartInOut',
        'quintIn',
        'quintOut',
        'quintInOut',
        'sineIn',
        'sineOut',
        'sineInOut',
        'expoIn',
        'expoOut',
        'expoInOut',
        'circIn',
        'circOut',
        'circInOut',
        'elasticIn',
        'elasticOut',
        'elasticInOut',
        'backIn',
        'backOut',
        'backInOut',
        'bounceIn',
        'bounceOut',
        'bounceInOut',
        'smooth',
        'fade'
    ]
}
