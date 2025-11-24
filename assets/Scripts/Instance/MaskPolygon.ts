const {ccclass, property, requireComponent, executeInEditMode, menu} = cc._decorator;

@ccclass
@requireComponent(cc.Mask)
@executeInEditMode
@menu("MeshTexture/Mask Polygon")
export class MaskPolygon extends cc.Component {
    @property(cc.Graphics)
    protected _graph: cc.Graphics = null

    @property([cc.Vec2])
    protected _poly: cc.Vec2[] = [cc.v2(-100, 0), cc.v2(100, 0), cc.v2(0, 100), cc.v2(0, -100)]
    @property([cc.Vec2])
    get poly() { return this._poly }
    set poly(value: cc.Vec2[]) {
        this._poly = value;
        this._refresh()
    }

    protected _refresh() {
        if(!this._graph) {
            this._graph = this.getComponent(cc.Mask)['_graphics']     
        }
        this._graph.clear()
        for (const ret of this.poly) {
            if (this.poly.indexOf(ret) === 0) this._graph.moveTo(ret.x, ret.y);
            else this._graph.lineTo(ret.x, ret.y)
        }

        this._graph.close();
        this._graph.fill()
    }

    protected onLoad(): void {
        this._graph = this.getComponent(cc.Mask)['_graphics']     
    }

    protected onEnable(): void {
        this._refresh()  
    }

    protected log(...ps: any[])
    {
        if(CC_EDITOR) Editor.log(...ps, '')
        else console.log(...ps)
    }
}
