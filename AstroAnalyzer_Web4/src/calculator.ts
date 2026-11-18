// --- INTERFÉSZEK (Típusdefiníciók) ---

interface IZodiacSign {
    id: number;
    nev: string;
    rovid: string;
    elem: string;
    minoseg: string;
    polaritas: string;
    evszak: string;
    szin: string;
    bootstrapClass: string;
}

interface ICity {
    id: number;
    name: string;
    country: string;
    lat: number;
    lon: number;
    tz: string;
}

interface IPlanetPosition {
    bolygo: string;
    suly: number;
    index: number;
    jegy: string;
    fok: number;
    abszolutFok: number;
    elem: string;
    minoseg: string;
    szin: string;
}

interface IScoreItem {
    nev: string;
    pont: number;
    szazalek: number;
}

interface IChartAnalysis {
    poziciok: IPlanetPosition[];
    elemek: IScoreItem[];
    minosegek: IScoreItem[];
    polaritas: IScoreItem[];
    evszakok: IScoreItem[];
    dominansElem: string;
    hianyzoElemek: string[];
    harmoniaIndex: number;
    szovegesElemzes: string;
}

interface IPersonRecord {
    id: number;
    nev: string;
    email: string;
    szulDatum: string; // YYYY-MM-DD
    szulIdo: string;   // HH:mm
    varos: ICity;
    fokusz: string;
    extraKerdesek: number;
    kedvezmenySzazalek: number;
    fizetettAr: number;
    napJegy: string;
    ascJegy: string;
    holdJegy: string;
    dominansElem: string;
    harmoniaIndex: number;
    elkeszult: boolean;
}

// --- ADATOK (A Python JEGY_ADATOK és PONTERTEKEK alapján) ---

const JEGY_ADATOK: IZodiacSign[] = [
    { id: 0, nev: "Kos ♈", rovid: "Kos", elem: "Tűz 🔥", minoseg: "Kardinális", polaritas: "Pozitív (Aktív)", evszak: "Tavasz 🌱", szin: "#FF6B6B", bootstrapClass: "bg-danger" },
    { id: 1, nev: "Bika ♉", rovid: "Bika", elem: "Föld 🌍", minoseg: "Szilárd (Fix)", polaritas: "Negatív (Befogadó)", evszak: "Tavasz 🌱", szin: "#51CF66", bootstrapClass: "bg-success" },
    { id: 2, nev: "Ikrek ♊", rovid: "Ikrek", elem: "Levegő 💨", minoseg: "Változó", polaritas: "Pozitív (Aktív)", evszak: "Tavasz 🌱", szin: "#FFD43B", bootstrapClass: "bg-warning text-dark" },
    { id: 3, nev: "Rák ♋", rovid: "Rák", elem: "Víz 💧", minoseg: "Kardinális", polaritas: "Negatív (Befogadó)", evszak: "Nyár ☀️", szin: "#339AF0", bootstrapClass: "bg-info text-dark" },
    { id: 4, nev: "Oroszlán ♌", rovid: "Oroszl.", elem: "Tűz 🔥", minoseg: "Szilárd (Fix)", polaritas: "Pozitív (Aktív)", evszak: "Nyár ☀️", szin: "#FF6B6B", bootstrapClass: "bg-danger" },
    { id: 5, nev: "Szűz ♍", rovid: "Szűz", elem: "Föld 🌍", minoseg: "Változó", polaritas: "Negatív (Befogadó)", evszak: "Nyár ☀️", szin: "#51CF66", bootstrapClass: "bg-success" },
    { id: 6, nev: "Mérleg ♎", rovid: "Mérleg", elem: "Levegő 💨", minoseg: "Kardinális", polaritas: "Pozitív (Aktív)", evszak: "Ősz 🍂", szin: "#FFD43B", bootstrapClass: "bg-warning text-dark" },
    { id: 7, nev: "Skorpió ♏", rovid: "Skorp.", elem: "Víz 💧", minoseg: "Szilárd (Fix)", polaritas: "Negatív (Befogadó)", evszak: "Ősz 🍂", szin: "#339AF0", bootstrapClass: "bg-info text-dark" },
    { id: 8, nev: "Nyilas ♐", rovid: "Nyilas", elem: "Tűz 🔥", minoseg: "Változó", polaritas: "Pozitív (Aktív)", evszak: "Ősz 🍂", szin: "#FF6B6B", bootstrapClass: "bg-danger" },
    { id: 9, nev: "Bak ♑", rovid: "Bak", elem: "Föld 🌍", minoseg: "Kardinális", polaritas: "Negatív (Befogadó)", evszak: "Tél ❄️", szin: "#51CF66", bootstrapClass: "bg-success" },
    { id: 10, nev: "Vízöntő ♒", rovid: "Vízöntő", elem: "Levegő 💨", minoseg: "Szilárd (Fix)", polaritas: "Pozitív (Aktív)", evszak: "Tél ❄️", szin: "#FFD43B", bootstrapClass: "bg-warning text-dark" },
    { id: 11, nev: "Halak ♓", rovid: "Halak", elem: "Víz 💧", minoseg: "Változó", polaritas: "Negatív (Befogadó)", evszak: "Tél ❄️", szin: "#339AF0", bootstrapClass: "bg-info text-dark" }
];

const VAROS_LISTA: ICity[] = [
    { id: 1, name: "Eger", country: "Hungary", lat: 47.9025, lon: 20.3772, tz: "Europe/Budapest" },
    { id: 2, name: "Budapest", country: "Hungary", lat: 47.4979, lon: 19.0402, tz: "Europe/Budapest" },
    { id: 3, name: "Szolnok", country: "Hungary", lat: 47.1621, lon: 20.1825, tz: "Europe/Budapest" },
    { id: 4, name: "Debrecen", country: "Hungary", lat: 47.5316, lon: 21.6273, tz: "Europe/Budapest" },
    { id: 5, name: "Szeged", country: "Hungary", lat: 46.2530, lon: 20.1414, tz: "Europe/Budapest" },
    { id: 6, name: "Pécs", country: "Hungary", lat: 46.0727, lon: 18.2323, tz: "Europe/Budapest" },
    { id: 7, name: "Bécs (Wien)", country: "Austria", lat: 48.2082, lon: 16.3738, tz: "Europe/Vienna" },
    { id: 8, name: "London", country: "UK", lat: 51.5074, lon: -0.1278, tz: "Europe/London" }
];

const PONTERTEKEK: { [key: string]: number } = {
    "Nap ☀️": 2,
    "Hold 🌙": 2,
    "Aszcendens ⬆️": 2,
    "Merkúr ☿": 1,
    "Vénusz ♀": 1,
    "Mars ♂": 1,
    "Jupiter ♃": 1,
    "Szaturnusz ♄": 1
};

// --- SZÁMÍTÁSI MODUL (AstroCalculator) ---

class AstroCalculator {

    // Biztonságos számkonverzió (negatív, üres vagy hibás szöveg szűrése a segédlet szerint)
    public static safePositiveNumber(val: any, maxVal: number = 1000000): number {
        const num = Number(val);
        if (isNaN(num) || num < 0) {
            return 0;
        }
        return num > maxVal ? maxVal : num;
    }

    // Konzultációs és MI elemzési díj kalkuláció (Nettó -> Kedvezmény -> ÁFA -> Bruttó)
    public static computePrice(fokusz: string, extraKerdesInput: any, kedvezmenyInput: any): { netto: number, kedvezmeny: number, afa: number, brutto: number } {
        let alapAr = 8000;
        if (fokusz === "Karrier és hivatás") alapAr = 10000;
        if (fokusz === "Párkapcsolat és érzelmi világ") alapAr = 12000;

        const extraDb = Math.floor(this.safePositiveNumber(extraKerdesInput, 20));
        const kedvSzazalek = this.safePositiveNumber(kedvezmenyInput, 50);

        const nettoOsszesen = alapAr + (extraDb * 1500);
        const kedvezmenyErtek = Math.round(nettoOsszesen * (kedvSzazalek / 100));
        const kedvezmenyesNetto = Math.max(0, nettoOsszesen - kedvezmenyErtek);
        const afaErtek = Math.round(kedvezmenyesNetto * 0.27);
        const bruttoVegosszeg = kedvezmenyesNetto + afaErtek;

        return {
            netto: nettoOsszesen,
            kedvezmeny: kedvezmenyErtek,
            afa: afaErtek,
            brutto: bruttoVegosszeg
        };
    }

    // 360 fok átváltása csillagjegyre és fokra (Python fok_konvertalas megfelelője)
    public static fokKonvertalas(fok: number): { index: number, jegy: IZodiacSign, jegyFok: number, abszolutFok: number } {
        const normFok = ((fok % 360) + 360) % 360;
        const jegyIndex = Math.floor(normFok / 30);
        const jegyFok = Math.round((normFok % 30) * 100) / 100;
        return {
            index: jegyIndex,
            jegy: JEGY_ADATOK[jegyIndex],
            jegyFok: jegyFok,
            abszolutFok: Math.round(normFok * 100) / 100
        };
    }

    // Automatikus időzóna és nyári/téli időszámítás (DST) konverzió helyi időből valódi UTC-re
    public static helyiIdoToUtcMillis(ev: number, ho: number, nap: number, ora: number, perc: number, timeZone: string): number {
        try {
            const nyersUtc = Date.UTC(ev, ho - 1, nap, ora, perc);
            const formatter = new Intl.DateTimeFormat("en-US", {
                timeZone: timeZone || "Europe/Budapest",
                year: "numeric", month: "2-digit", day: "2-digit",
                hour: "2-digit", minute: "2-digit", second: "2-digit",
                hour12: false
            });
            const parts = formatter.formatToParts(new Date(nyersUtc));
            const getPart = (type: string) => Number(parts.find(p => p.type === type)?.value || 0);
            let tzHour = getPart("hour");
            if (tzHour === 24) tzHour = 0;

            const tzMillis = Date.UTC(getPart("year"), getPart("month") - 1, getPart("day"), tzHour, getPart("minute"));
            const offsetMillis = tzMillis - nyersUtc;
            return nyersUtc - offsetMillis;
        } catch (e) {
            const nyariIdo = (ho > 3 && ho < 10) || (ho === 3 && nap >= 25) || (ho === 10 && nap < 25);
            const offsetOra = nyariIdo ? 2 : 1;
            return Date.UTC(ev, ho - 1, nap, ora - offsetOra, perc);
        }
    }

    // Aszcendens számítás valódi UTC csillagidővel (Python ephem megfelelője)
    public static aszcendensSzamitas(napokJ2000: number, lat: number, lon: number): number {
        const T = napokJ2000 / 36525.0;
        let gmstDeg = 280.46061837 + 360.98564736629 * napokJ2000 + 0.000387933 * T * T;
        const lstDeg = ((gmstDeg + lon) % 360 + 360) % 360;

        const ramc = (lstDeg * Math.PI) / 180;
        const latRad = (lat * Math.PI) / 180;
        const eps = (23.4392911 * Math.PI) / 180;

        const y = Math.cos(ramc);
        const x = -(Math.sin(eps) * Math.tan(latRad) + Math.cos(eps) * Math.sin(ramc));
        const ascDeg = (Math.atan2(y, x) * 180) / Math.PI;
        return ((ascDeg % 360) + 360) % 360;
    }

    // Teljes képlet, 11 pontos mátrix és szöveges elemzés számítása (Geocentrikus korrekcióval)
    public static kepletEsPontozasSzamitas(szulDatum: string, szulIdo: string, varos: ICity, nev: string, fokusz: string): IChartAnalysis {
        const dParts = (szulDatum || "2000-05-15").split("-").map(Number);
        const tParts = (szulIdo || "12:30").split(":").map(Number);
        const ev = dParts[0] || 2000;
        const ho = dParts[1] || 5;
        const nap = dParts[2] || 15;
        const ora = tParts[0] || 12;
        const perc = tParts[1] || 0;

        const utcMillis = this.helyiIdoToUtcMillis(ev, ho, nap, ora, perc, varos.tz);
        const j2000Utc = Date.UTC(2000, 0, 1, 12, 0, 0);
        const d = (utcMillis - j2000Utc) / (1000 * 60 * 60 * 24);
        const rad = Math.PI / 180;

        // 1. Nap pontos ekliptikai hosszúsága
        const M_sun = (357.5291 + 0.98560028 * d) * rad;
        const L_sun = 280.4665 + 0.98564736 * d + 1.9148 * Math.sin(M_sun) + 0.0200 * Math.sin(2 * M_sun);

        // 2. Hold pontos ekliptikai hosszúsága
        const L_moon_mean = 218.316 + 13.176396 * d;
        const M_moon = (134.963 + 13.064993 * d) * rad;
        const D_moon = (297.850 + 12.190749 * d) * rad;
        const L_moon = L_moon_mean + 6.289 * Math.sin(M_moon) + 1.274 * Math.sin(2 * D_moon - M_moon) + 0.658 * Math.sin(2 * D_moon);

        // 3. Bolygók geocentrikus hosszúsága
        const earthLon = (L_sun + 180) * rad;
        const geocentricLon = (L_helio_deg: number, r_au: number): number => {
            const lRad = L_helio_deg * rad;
            const x = r_au * Math.cos(lRad) - Math.cos(earthLon);
            const y = r_au * Math.sin(lRad) - Math.sin(earthLon);
            return (Math.atan2(y, x) * 180) / Math.PI;
        };

        const nyersFokok: { [key: string]: number } = {
            "Nap ☀️": L_sun,
            "Hold 🌙": L_moon,
            "Aszcendens ⬆️": this.aszcendensSzamitas(d, varos.lat, varos.lon),
            "Merkúr ☿": geocentricLon(252.25 + 4.092334 * d, 0.387),
            "Vénusz ♀": geocentricLon(181.98 + 1.602130 * d, 0.723),
            "Mars ♂": geocentricLon(355.43 + 0.524020 * d, 1.524),
            "Jupiter ♃": geocentricLon(34.35 + 0.083085 * d, 5.203),
            "Szaturnusz ♄": geocentricLon(50.08 + 0.033444 * d, 9.537)
        };

        const poziciok: IPlanetPosition[] = [];
        const elemekMap: { [key: string]: number } = { "Tűz 🔥": 0, "Föld 🌍": 0, "Levegő 💨": 0, "Víz 💧": 0 };
        const minosegekMap: { [key: string]: number } = { "Kardinális": 0, "Szilárd (Fix)": 0, "Változó": 0 };
        const polaritasMap: { [key: string]: number } = { "Pozitív (Aktív)": 0, "Negatív (Befogadó)": 0 };
        const evszakokMap: { [key: string]: number } = { "Tavasz 🌱": 0, "Nyár ☀️": 0, "Ősz 🍂": 0, "Tél ❄️": 0 };

        const osszPont = 11;

        for (const bolygoNev of Object.keys(PONTERTEKEK)) {
            const konv = this.fokKonvertalas(nyersFokok[bolygoNev]);
            const suly = PONTERTEKEK[bolygoNev];

            poziciok.push({
                bolygo: bolygoNev,
                suly: suly,
                index: konv.index,
                jegy: konv.jegy.nev,
                fok: konv.jegyFok,
                abszolutFok: konv.abszolutFok,
                elem: konv.jegy.elem,
                minoseg: konv.jegy.minoseg,
                szin: konv.jegy.szin
            });

            elemekMap[konv.jegy.elem] += suly;
            minosegekMap[konv.jegy.minoseg] += suly;
            polaritasMap[konv.jegy.polaritas] += suly;
            evszakokMap[konv.jegy.evszak] += suly;
        }

        const toScoreArray = (mapObj: { [key: string]: number }): IScoreItem[] => {
            return Object.keys(mapObj).map(k => ({
                nev: k,
                pont: mapObj[k],
                szazalek: Math.round((mapObj[k] / osszPont) * 100)
            }));
        };

        const elemek = toScoreArray(elemekMap);
        const minosegek = toScoreArray(minosegekMap);
        const polaritas = toScoreArray(polaritasMap);
        const evszakok = toScoreArray(evszakokMap);

        const rendezettElemek = [...elemek].sort((a, b) => b.pont - a.pont);
        const dominansElem = rendezettElemek[0].nev;
        const hianyzoElemek = elemek.filter(e => e.pont === 0).map(e => e.nev);

        const maxElteres = rendezettElemek[0].pont - rendezettElemek[rendezettElemek.length - 1].pont;
        const harmoniaIndex = Math.max(35, Math.min(98, 100 - (maxElteres * 7) - (hianyzoElemek.length * 8)));

        const napPoz = poziciok[0];
        const holdPoz = poziciok[1];
        const ascPoz = poziciok[2];
        const domMinoseg = [...minosegek].sort((a, b) => b.pont - a.pont)[0].nev;

        const hianySzoveg = hianyzoElemek.length > 0
            ? `Hiányzó elem(ek) a képletben: ${hianyzoElemek.join(", ")} – ezt a területet tudatos önmunkával érdemes fejleszteni.`
            : `Minden őselem képviselteti magát a képletben, ami ritka természetes kiegyensúlyozottságot ad.`;

        const szovegesElemzes =
            `1. TEMPERAMENTUM ÉS PONTOZÁSI STATISZTIKA: ${nev || "Az elemzett személy"} 11 pontos súlyozott mátrixában a(z) ${dominansElem} elem (${rendezettElemek[0].pont}/11 pt) és a(z) ${domMinoseg} minőség dominál. ${hianySzoveg} Kozmikus Harmónia Index: ${harmoniaIndex}%.\n\n` +
            `2. BIG THREE (NAP–HOLD–ASZCENDENS) SZINTÉZIS: A tudatos énképet a ${napPoz.jegy} Nap (${napPoz.fok}°), az érzelmi reakciókat a ${holdPoz.jegy} Hold (${holdPoz.fok}°), míg a külvilág felé mutatott fellépést a ${ascPoz.jegy} Aszcendens (${ascPoz.fok}°) határozza meg.\n\n` +
            `3. FÓKUSZTERÜLET (${fokusz.toUpperCase()}): A(z) ${dominansElem} túlsúlya és a ${ascPoz.jegy} Aszcendens kombinációja alapján ezen az életterületen a kezdeményezőkészség, az önazonos döntéshozatal és a belső stabilitás meghozza a várt áttörést.`;

        return {
            poziciok,
            elemek,
            minosegek,
            polaritas,
            evszakok,
            dominansElem,
            hianyzoElemek,
            harmoniaIndex,
            szovegesElemzes
        };
    }
}