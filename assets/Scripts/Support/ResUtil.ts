

export class ResUtil {

    private static mapPrefab: Map<string, cc.Prefab> = new Map<string, cc.Prefab>();
    private static loadLevelByName(name: string, callback: Function = null, errCb: Function = null) {
        let dir = "prefabs/levels/" + name;
        this.loadPrefab(dir, callback, errCb);
    }

    private static loadRoomByName(name: string, callback: Function = null, errCb: Function = null) {
        let dir = "prefabs/rooms/" + name;
        this.loadPrefab(dir, callback, errCb);
    }

    public static loadScreenByName(name: string, callback: Function = null, errCb: Function = null) {
        let dir = "prefabs/screens/" + name;
        this.loadPrefab(dir, callback, errCb);
    }

    public static loadPrefab(dir: string, callback: Function, errCb: Function) {
        cc.resources.load(dir, (err, prefab: cc.Prefab) => {
            if (err) {
                cc.log(err);
                if (errCb) errCb(err);
                return;
            }

            if (callback) {
                cc.log("loadPrefab: " + dir);
                callback(prefab);
            }
        });
    }
}