namespace ml {
    export namespace event {
        //% fixedInstance block="waving"
        export const Waving = new MlEvent(2, "waving");
        //% fixedInstance block="thumbs up"
        export const ThumbsUp = new MlEvent(3, "thumbs up");
        //% fixedInstance block="jazz hands"
        export const JazzHands = new MlEvent(4, "jazz hands");
        //% fixedInstance block="تصفيق"
        export const Clap = new MlEvent(5, "تصفيق");
        //% fixedInstance block="أخرى"
        export const Other = new MlEvent(6, "أخرى");
        //% fixedInstance block="قفز"
        export const Jump = new MlEvent(7, "قفز");
        //% fixedInstance block="ثبات"
        export const Still = new MlEvent(8, "ثبات");
        //% fixedInstance block="جري"
        export const Run = new MlEvent(9, "جري");
        //% fixedInstance block="مشي"
        export const Walk = new MlEvent(10, "مشي");
        //% fixedInstance block="رفع"
        export const Raise = new MlEvent(11, "رفع");
        //% fixedInstance block="خفض"
        export const Lower = new MlEvent(12, "خفض");
        //% fixedInstance block="دوائر"
        export const Circles = new MlEvent(13, "دوائر");
        //% fixedInstance block="مستقيم"
        export const Straight = new MlEvent(14, "مستقيم");
        //% fixedInstance block="منحنٍ"
        export const Slouched = new MlEvent(15, "منحنٍ");
        //% fixedInstance block="نعم"
        export const Yes = new MlEvent(16, "نعم");
        //% fixedInstance block="لا"
        export const No = new MlEvent(17, "لا");
        //% fixedInstance block="مساعدة"
        export const Help = new MlEvent(18, "مساعدة");
    }
}

//% color=#2b64c3 block="Workshop"
namespace workshopTest {
    //% block="workshop probe $ev"
    export function probe(ev: MlEvent): void { }
}
