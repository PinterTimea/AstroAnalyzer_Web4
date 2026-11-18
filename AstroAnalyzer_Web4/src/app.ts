// Kijelentjük a TypeScriptnek, hogy az 'angular' globálisan elérhető a CDN-ből
declare var angular: any;

class AstroController {
    // Listák és alapadatok a legördülőkhöz
    public varosok: ICity[] = VAROS_LISTA;
    public fokuszOpciok: string[] = [
        "Általános személyiségelemzés",
        "Karrier és hivatás",
        "Párkapcsolat és érzelmi világ"
    ];

    // Adatlista (Mentett horoszkóp elemzések)
    public szemelyek: IPersonRecord[] = [];
    public kivalasztottSzemely: IPersonRecord | null = null;
    public aktualisElemzes: IChartAnalysis | null = null;

    // Keresés és szűrés modelljei
    public searchText: string = "";
    public elemSzuro: string = "";

    // Űrlap modell (Új elem felvételéhez / szerkesztéséhez)
    public formModel = {
        id: 0,
        nev: "Teszt Elek",
        email: "teszt.elek@horoszkop.hu",
        szulDatum: "2000-05-15",
        szulIdo: "12:30",
        varos: VAROS_LISTA[0], // Fontos: ugyanaz az objektum-referencia az ng-options miatt!
        fokusz: "Általános személyiségelemzés",
        extraKerdesek: 1,
        kedvezmenySzazalek: 10
    };

    // Élő előnézeti számítások és visszajelző üzenet
    public elonezetElemzes: IChartAnalysis | null = null;
    public elonezetAr = { netto: 0, kedvezmeny: 0, afa: 0, brutto: 0 };
    public visszajelzesUzenet: string = "";

    constructor() {
        this.initkezdoAdatok();
        this.frissitElonezet();
    }

    // Kezdő adatok betöltése TypeScriptből (vagy localStorage-ból, ha már mentettünk)
    private initkezdoAdatok(): void {
        const mentett = localStorage.getItem("astro_web4_records");
        if (mentett) {
            try {
                this.szemelyek = JSON.parse(mentett);
            } catch (e) {
                this.szemelyek = [];
            }
        }

        if (this.szemelyek.length === 0) {
            const kezdoAdatok = [
                { nev: "Teszt Elek", email: "elek@ekke.hu", datum: "2000-05-15", ido: "12:30", varosIdx: 0, fokusz: "Általános személyiségelemzés", extra: 1, kedv: 10, kesz: false },
                { nev: "Kovács Anna", email: "anna.kovacs@astro.hu", datum: "1995-11-08", ido: "06:15", varosIdx: 1, fokusz: "Párkapcsolat és érzelmi világ", extra: 2, kedv: 0, kesz: true },
                { nev: "Nagy Bence", email: "bence.nagy@szolnok.hu", datum: "1998-03-25", ido: "18:45", varosIdx: 2, fokusz: "Karrier és hivatás", extra: 0, kedv: 20, kesz: false },
                { nev: "Varga Csilla", email: "csilla@horoszkop.hu", datum: "2002-02-04", ido: "09:00", varosIdx: 3, fokusz: "Általános személyiségelemzés", extra: 3, kedv: 15, kesz: false }
            ];

            kezdoAdatok.forEach((k, idx) => {
                const varosObj = this.varosok[k.varosIdx];
                const elemzes = AstroCalculator.kepletEsPontozasSzamitas(k.datum, k.ido, varosObj, k.nev, k.fokusz);
                const ar = AstroCalculator.computePrice(k.fokusz, k.extra, k.kedv);

                this.szemelyek.push({
                    id: idx + 1,
                    nev: k.nev,
                    email: k.email,
                    szulDatum: k.datum,
                    szulIdo: k.ido,
                    varos: varosObj,
                    fokusz: k.fokusz,
                    extraKerdesek: k.extra,
                    kedvezmenySzazalek: k.kedv,
                    fizetettAr: ar.brutto,
                    napJegy: elemzes.poziciok[0].jegy,
                    holdJegy: elemzes.poziciok[1].jegy,
                    ascJegy: elemzes.poziciok[2].jegy,
                    dominansElem: elemzes.dominansElem,
                    harmoniaIndex: elemzes.harmoniaIndex,
                    elkeszult: k.kesz
                });
            });
            this.mentesLocalStorageba();
        }

        if (this.szemelyek.length > 0) {
            this.kivalasztSzemely(this.szemelyek[0]);
        }
    }

    private mentesLocalStorageba(): void {
        localStorage.setItem("astro_web4_records", JSON.stringify(this.szemelyek));
    }

    // Esemény 1: Űrlap mezőinek változásakor élőben újraszámolja az előnézetet és az árat
    public frissitElonezet(): void {
        if (!this.formModel.varos) {
            this.formModel.varos = this.varosok[0];
        }
        this.elonezetElemzes = AstroCalculator.kepletEsPontozasSzamitas(
            this.formModel.szulDatum,
            this.formModel.szulIdo,
            this.formModel.varos,
            this.formModel.nev,
            this.formModel.fokusz
        );
        this.elonezetAr = AstroCalculator.computePrice(
            this.formModel.fokusz,
            this.formModel.extraKerdesek,
            this.formModel.kedvezmenySzazalek
        );
    }

    // Esemény 2: Új személy / horoszkóp mentése vagy meglévő módosítása (ng-submit)
    public mentes(formValid: boolean): void {
        if (!formValid || !this.formModel.nev || this.formModel.nev.trim().length < 3) {
            this.visszajelzesUzenet = "Hiba: Kérlek tölts ki minden kötelező mezőt helyesen!";
            return;
        }

        this.frissitElonezet();
        if (!this.elonezetElemzes) return;

        if (this.formModel.id > 0) {
            // Meglévő módosítása
            const index = this.szemelyek.findIndex(s => s.id === this.formModel.id);
            if (index !== -1) {
                this.szemelyek[index] = {
                    id: this.formModel.id,
                    nev: this.formModel.nev.trim(),
                    email: this.formModel.email.trim(),
                    szulDatum: this.formModel.szulDatum,
                    szulIdo: this.formModel.szulIdo,
                    varos: this.formModel.varos,
                    fokusz: this.formModel.fokusz,
                    extraKerdesek: AstroCalculator.safePositiveNumber(this.formModel.extraKerdesek, 20),
                    kedvezmenySzazalek: AstroCalculator.safePositiveNumber(this.formModel.kedvezmenySzazalek, 50),
                    fizetettAr: this.elonezetAr.brutto,
                    napJegy: this.elonezetElemzes.poziciok[0].jegy,
                    holdJegy: this.elonezetElemzes.poziciok[1].jegy,
                    ascJegy: this.elonezetElemzes.poziciok[2].jegy,
                    dominansElem: this.elonezetElemzes.dominansElem,
                    harmoniaIndex: this.elonezetElemzes.harmoniaIndex,
                    elkeszult: this.szemelyek[index].elkeszult
                };
                this.kivalasztSzemely(this.szemelyek[index]);
                this.visszajelzesUzenet = `✅ "${this.formModel.nev}" horoszkóp adatai sikeresen frissítve!`;
            }
        } else {
            // Új elem hozzáadása
            const ujId = this.szemelyek.length > 0 ? Math.max(...this.szemelyek.map(s => s.id)) + 1 : 1;
            const ujRekord: IPersonRecord = {
                id: ujId,
                nev: this.formModel.nev.trim(),
                email: this.formModel.email.trim(),
                szulDatum: this.formModel.szulDatum,
                szulIdo: this.formModel.szulIdo,
                varos: this.formModel.varos,
                fokusz: this.formModel.fokusz,
                extraKerdesek: AstroCalculator.safePositiveNumber(this.formModel.extraKerdesek, 20),
                kedvezmenySzazalek: AstroCalculator.safePositiveNumber(this.formModel.kedvezmenySzazalek, 50),
                fizetettAr: this.elonezetAr.brutto,
                napJegy: this.elonezetElemzes.poziciok[0].jegy,
                holdJegy: this.elonezetElemzes.poziciok[1].jegy,
                ascJegy: this.elonezetElemzes.poziciok[2].jegy,
                dominansElem: this.elonezetElemzes.dominansElem,
                harmoniaIndex: this.elonezetElemzes.harmoniaIndex,
                elkeszult: false
            };

            this.szemelyek.unshift(ujRekord);
            this.kivalasztSzemely(ujRekord);
            this.visszajelzesUzenet = `✅ Új elemzés ("${ujRekord.nev}") sikeresen hozzáadva a listához!`;
        }

        this.mentesLocalStorageba();
        this.urlapAlaphelyzet();
    }

    // Esemény 3: Személy kiválasztása a listából a részletes MI és Mátrix elemzéshez (ng-click)
    public kivalasztSzemely(szemely: IPersonRecord): void {
        this.kivalasztottSzemely = szemely;
        this.aktualisElemzes = AstroCalculator.kepletEsPontozasSzamitas(
            szemely.szulDatum,
            szemely.szulIdo,
            szemely.varos,
            szemely.nev,
            szemely.fokusz
        );
    }

    // Meglévő személy betöltése az űrlapba szerkesztésre
    public szerkesztSzemely(szemely: IPersonRecord): void {
        // Megkeressük a VAROS_LISTA valódi objektum-referenciáját az ng-options-höz
        const varosRef = this.varosok.find(v => v.id === szemely.varos.id) || this.varosok[0];
        this.formModel = {
            id: szemely.id,
            nev: szemely.nev,
            email: szemely.email,
            szulDatum: szemely.szulDatum,
            szulIdo: szemely.szulIdo,
            varos: varosRef,
            fokusz: szemely.fokusz,
            extraKerdesek: szemely.extraKerdesek,
            kedvezmenySzazalek: szemely.kedvezmenySzazalek
        };
        this.frissitElonezet();
        this.visszajelzesUzenet = `✏️ "${szemely.nev}" adatai betöltve módosításra a bal oldali űrlapba.`;
    }

    // Státusz váltása (Elkészült / Folyamatban) - Dinamikus stílushoz (áthúzás/zöld jelzés)
    public statuszValtas(szemely: IPersonRecord): void {
        szemely.elkeszult = !szemely.elkeszult;
        this.mentesLocalStorageba();
    }

    // Elem törlése a listából
    public torolSzemely(id: number): void {
        this.szemelyek = this.szemelyek.filter(s => s.id !== id);
        this.mentesLocalStorageba();
        if (this.kivalasztottSzemely && this.kivalasztottSzemely.id === id) {
            this.kivalasztottSzemely = this.szemelyek.length > 0 ? this.szemelyek[0] : null;
            if (this.kivalasztottSzemely) {
                this.kivalasztSzemely(this.kivalasztottSzemely);
            } else {
                this.aktualisElemzes = null;
            }
        }
        this.visszajelzesUzenet = "🗑️ Elem törölve a listából.";
    }

    public urlapAlaphelyzet(): void {
        this.formModel = {
            id: 0,
            nev: "",
            email: "",
            szulDatum: "2000-01-01",
            szulIdo: "12:00",
            varos: this.varosok[0],
            fokusz: this.fokuszOpciok[0],
            extraKerdesek: 0,
            kedvezmenySzazalek: 0
        };
        this.frissitElonezet();
    }

    // Számított összesítések a fejléchez (TypeScript alapú összegzés)
    public getOsszesBevetel(): number {
        return this.szemelyek.reduce((acc, curr) => acc + curr.fizetettAr, 0);
    }

    public getAtlagHarmonia(): number {
        if (this.szemelyek.length === 0) return 0;
        const ossz = this.szemelyek.reduce((acc, curr) => acc + curr.harmoniaIndex, 0);
        return Math.round(ossz / this.szemelyek.length);
    }

    // Dinamikus Bootstrap osztályok az őselemekhez (Vizuális visszajelzés adatokból)
    public getElemBadgeClass(elemNev: string): string {
        if (elemNev.indexOf("Tűz") !== -1) return "bg-danger text-white";
        if (elemNev.indexOf("Föld") !== -1) return "bg-success text-white";
        if (elemNev.indexOf("Levegő") !== -1) return "bg-warning text-dark";
        return "bg-info text-dark";
    }
}

// AngularJS modul és vezérlő regisztrálása
angular.module("astroApp", [])
    .controller("AstroController", AstroController);