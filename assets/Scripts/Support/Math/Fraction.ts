import { supporter } from "../Support";

/**
 * @description 
 * | A class to define the Fraction
 * 
 * @reference
 * https://github.com/pTSern/XMonopoly/tree/main/Classes/ZyUwU/math/ZYFraction.h
 * https://github.com/pTSern/XMonopoly/tree/main/Classes/ZyUwU/math/ZYFraction.cpp 
 * 
 * @author pTSern
 */
export class ExpFraction
{

/**
 * # ALL VARIABLES
 */    

    /**
     */
    private numerator: number;                  //< The numerator of the fraction.
    private denominator: number;                //< The denominator of the fraction.
    private _log: string = "";                  //< The log string.



/**
 * # GETER, SETTER FUNCTIONS
 */

    /**
     */
    public set set_numerator(value: number) {this.numerator = value}
    public set set_denominator(value: number) 
    {
        if(value === 0)
        {
            this.error("Can not set denominator to zero");
            return;
        } 
        this.denominator = value;
    }

    public get get_numerator(): number { return this.numerator}
    public get get_denominator(): number { return this.denominator}

    public get n(): number { return this.numerator}
    public get d(): number { return this.denominator}



/**
 * # CONSTRUCTOR
 */

    /**
     * @description
     * | The constructor to create an ExpFraction.
     * 
     * @param numerator 
     * @param denominator 
     * 
     * @private
     */
    private constructor(numerator: number, denominator: number) 
    {
        this._log = "[" + cc.js.getClassName(this) + "]";
        this.numerator = Math.round(numerator);    
        this.denominator = Math.round(denominator);
    }

/**
 * # STATIC FUNCTIONS 
 */

    /**
     * 
     */
    public static _max_decimal_length: number = 1000000;       

    /**
     * @description
     * | A static method to easily create a new fraction.
     * 
     * @param numerator The numerator of the fraction.
     * @param denominator The denominator of the fraction.
     * @param [short_cut=true] Auto short-cut this fraction or not.
     * 
     * @returns A fraction. 
     * 
     * @note
     * | It can be return `ExpFraction.ONE` fraction if `denominator` is `0`.
     * 
     * | The fraction itself force the `numerator` and `denominator` to be the `Integer` type.
     * 
     * @example
     * ```
     * let f = ExpFraction.create(5, 10, true);
     * f.to_string(); // The console should printf out: `1/2`.
     * 
     * let v = ExpFraction.create(5, -10, false);
     * v.to_string(); // The console should printf out: `-5/10`.
     * 
     * let z = ExpFraction.create(1, 0);
     * z.to_string(); // The console should printf out: `1/1`.
     * 
     * let x = ExpFraction.create(1.25, 3.2);
     * x.to_string(); // The console should printf out: `1/3`.
     * ```
     */
    public static create(numerator: number, denominator: number, short_cut: boolean = true): ExpFraction
    {
        let ret = new ExpFraction(numerator, denominator);
        if(!ret.is_valid())
        {
            return ExpFraction.ONE;
        }
        ret.auto_format();
        if(short_cut) ret.short_cut();
        return ret;
    }

    public static create_from_decimal(decimal: number)
    {
        let numerator = decimal * this._max_decimal_length;
        const denominator = this._max_decimal_length;

        const common_factor = supporter.gcd(numerator, denominator);

        numerator /= common_factor;

        const r = denominator / common_factor;

        return ExpFraction.create(numerator, r);
    }

    public static get ZERO()
    {
        let ret = new ExpFraction(0, 1);
        return ret;
    }

    public static get ONE()
    {
        let ret = new ExpFraction(1, 1);
        return ret;
    }

/**
 * # OPERATOR
 */    

    protected quick_math<T>(func: (target: T) => void, target: T, targets: T[]) 
    {
        func(target);
        for(const ret of targets)
        {
            func(ret);
        }
        return this;
    }

    public s_add(target: ExpFraction, short_cut: boolean = true)    
    {
        let ret = target.clone();
        this.quick_reduce_to_common_denominator(ret, short_cut);

        this.set_numerator = ret.n + this.n;
        if(short_cut) this.short_cut();

        this.auto_format();
        return this;
    }

    public add(target: ExpFraction, ...targets: ExpFraction[])
    {
        return this.quick_math(this.s_add.bind(this), target, targets);
    }

    public s_sub(target: ExpFraction, short_cut: boolean = true)
    {
        let ret = target.clone();
        this.quick_reduce_to_common_denominator(ret, short_cut);

        this.set_numerator = ret.n - this.n;
        if(short_cut) this.short_cut();

        this.auto_format();
        return this;
    }

    public sub(target: ExpFraction, ...targets: ExpFraction[])
    {
        return this.quick_math(this.s_sub.bind(this), target, targets);
    }

    public s_multiple(target: ExpFraction, short_cut: boolean = true)
    {
        let ret = target.clone();
        if(short_cut)
        {
            this.short_cut();
            ret.short_cut();
        }

        this.set_numerator = ret.n * this.n;
        this.set_denominator = ret.d * this.d;

        if(short_cut) this.short_cut();

        this.auto_format();
        return this;
    }

    public multiple(target: ExpFraction, ...targets: ExpFraction[])
    {
        return this.quick_math(this.s_multiple.bind(this), target, targets);
    }

    public s_divide(target: ExpFraction, short_cut: boolean = true)
    {
        let ret = target.reverse();
        return this.s_multiple(ret, short_cut);
    }

    public divide(target: ExpFraction, ...targets: ExpFraction[])
    {
        return this.quick_math(this.s_divide.bind(this), target, targets);
    }

    public s_mul_num(target: number, short_cut: boolean = true)
    {
        return this.s_multiple(ExpFraction.create(target, 1), short_cut);
    }

    public mul_num(target: number, ...targets: number[])
    {
        return this.quick_math(this.s_mul_num.bind(this), target, targets)
    }

    public s_div_num(target: number, short_cut: boolean = true)
    {
        return this.s_divide(ExpFraction.create(target, 1), short_cut);
    }

    public div_num(target: number, ...targets: number[])
    {
        return this.quick_math(this.s_div_num.bind(this), target, targets)
    }

    public s_add_num(target: number, short_cut: boolean = true)
    {
        return this.s_add(ExpFraction.create(target, 1), short_cut);
    }

    public add_num(target: number, ...targets: number[])
    {
        return this.quick_math(this.s_add_num.bind(this), target, targets)
    }

    public s_sub_num(target: number, short_cut: boolean = true)
    {
        return this.s_sub(ExpFraction.create(target, 1), short_cut);
    }

    public sub_num(target: number, ...targets: number[])
    {
        return this.quick_math(this.s_sub_num.bind(this), target, targets)
    }

/**
 * # SMART MATH FUNCTIONS
 */

    /**
     * @description
     * | Shortcut the fraction. Make its numerator and denominator smaller.
     * 
     * @example
     * ```
     * let f = ExpFraction.create(5, 10, false);
     * f.to_string(); // Console should printf out: `5/10`.
     * f.shot_cut();
     * f.to_string(); // Console should printf out: `1/2`.
     * ```
     */
    short_cut()
    {
        let n = Math.abs(this.n);
        let d = Math.abs(this.d);

        while(n != d)
        {
            if(n > d)
            {
                n -= d;
            }
            else
            {
                d -= n;
            }
        }

        this.numerator /= n;
        this.denominator /= d;
    }

    quick_reduce_to_common_denominator(target: ExpFraction, short_cut: boolean)
    {
        if(!target.is_valid()) return;

        if(short_cut)
        {
            this.short_cut();
            target.short_cut();
        }

        let lcm = supporter.lcm(this.d, target.d);

        this.numerator = (lcm / this.d) * this.n;
        this.denominator = lcm;

        target.set_numerator = (lcm / target.d) * target.n;
        target.set_denominator = lcm;
    }

    to_decimal()
    {
        return this.numerator/this.denominator;
    }

/**
 * # SMART CHECKER FUNCTIONS
 */

    clone(short_cut: boolean = false)
    {
        let ret = ExpFraction.create(this.n, this.d, short_cut);
        return ret;
    }

    reverse(short_cut: boolean = false)
    {
        let ret = ExpFraction.create(this.d, this.n, short_cut);
        return ret;
    }

    /**
     * @description
     * | Auto check if the fraction is valid or not.
     * 
     * @returns False if the fraction is invalid (The `denominator` equal to `0`). True otherwise
     */
    is_valid()
    {
        if(this.denominator === 0)
        {
            this.error("The denominator can not be `0`.");
            return false;
        } 

        return true;
    }

    /**
     * @description 
     * | Auto formatting the fraction
     * 
     * | Convert fraction: `7 / (-10)` => `-7/10`.
     * 
     * @example
     * ```
     * let f = ExpFraction.create(7, -10);
     * f.auto_format(); // Actually, this method is allready called in side the `ExpFraction.create` method.
     * f.to_string(); // Console should printf out: `-7/10`
     * ```
     */
    auto_format()
    {
        if(this.numerator < 0 && this.denominator > 0) return;
        if(this.numerator > 0 && this.denominator > 0) return;

        this.denominator *= -1;
        this.numerator *= -1;
    }

/**
 * # SUPPORT FUNCTIONS
 */

    /**
     * @description
     * | Provide an easy method to exec warn log.
     * 
     * @param msg The warning message.
     */
    warn(...msg: any[])
    {
        supporter.warn(this._log + " Warn: ", msg);
    }

    /**
     * @description
     * | Provide an easy method to exec error log.
     * 
     * @param msg  The error message.
     */
    error(...msg: any[])
    {
        supporter.warn(this._log + " Error: ", msg);
    }

    /**
     * @description
     * | Provide an easy method to log out message.
     * 
     * @param msg The log message.
     */
    log(...msg: any[])
    {
        supporter.log(this._log + " Log: ", msg);
    }

    /**
     * @description
     * | Return a string representation of the fraction.
     * 
     * @return string.
     */
    to_string(): string
    {
        let ret = this.numerator + "/" + this.denominator;
        this.log(ret, this);
        return ret;
    }
}