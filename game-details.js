// 1. Opretter en detaljevisning, når brugeren vælger et spilkort.
const spilDetaljer = {
    "Cluedo": {
        beskrivelse: "Opklar mordgåden! Find ud af, hvem der gjorde det, hvor og med hvilket våben.",
        regler: [
            { titel: "Målet", tekst: "Find frem til den mistænkte, gerningsstedet og våbnet, før de andre spillere gør det." },
            { titel: "Sådan spiller I", tekst: "Slå med terningen, bevæg din figur rundt på spillepladen, og gå ind i rummene. Når du er i et rum, kan du fremsætte et forslag om en mistænkt, et våben og rummet. De andre spillere viser efter tur et kort, hvis de kan afkræfte dit forslag." },
            { titel: "Sådan vinder I", tekst: "Brug dine noter til at udelukke kort. Når du mener, at du kender løsningen, fremsætter du en anklage. Den første spiller med den rigtige kombination vinder." }
        ]
    },
    "Mysterium": {
        beskrivelse: "Samarbejd om at løse et mystisk mord. Én spiller er et spøgelse, som giver ledetråde gennem billeder.",
        regler: [
            { titel: "Målet", tekst: "Samarbejd om at finde den rigtige mistænkte, det rigtige sted og det rigtige mordvåben." },
            { titel: "Sådan spiller I", tekst: "Én spiller er spøgelset og må ikke forklare løsningen med ord. Spøgelset giver billedkort som ledetråde. De øvrige spillere taler sammen og bruger billederne til at vælge mellem deres muligheder." },
            { titel: "Finalen", tekst: "Når alle har fundet deres kombination, vælger gruppen den endelige løsning ud fra spøgelseskortene. I vinder sammen, hvis I udpeger den rigtige kombination." }
        ]
    },
    "Deception": {
        beskrivelse: "Opklar et mystisk mord ved at undersøge spor og afsløre morderen, som gemmer sig blandt spillerne.",
        regler: [
            { titel: "Målet", tekst: "De fleste spillere skal finde morderen og mordvåbnet. Morderen forsøger at undgå at blive afsløret." },
            { titel: "Sådan spiller I", tekst: "Spillerne får hemmelige roller. Efterforskeren præsenterer spor, som gruppen bruger til at diskutere mulige løsninger. Morderen og eventuelle medskyldige forsøger at lede mistanken væk fra sig." },
            { titel: "Sådan afgøres spillet", tekst: "Gruppen vælger en mistænkt og et våben. Efterforskerholdet vinder, hvis det finder den rigtige løsning; morderen vinder, hvis gruppen tager fejl." }
        ]
    },
    "Hitster": {
        beskrivelse: "Lyt til populære hits, placer sangene på tidslinjen, og bliv aftenens musikekspert!",
        regler: [
            { titel: "Målet", tekst: "Vær den første spiller, der får placeret det aftalte antal sange korrekt på sin tidslinje." },
            { titel: "Sådan spiller I", tekst: "Scan et sangkort med appen, og lyt til sangen. Læg kortet på din tidslinje dér, hvor du tror, sangen hører hjemme i forhold til udgivelsesåret på dine andre kort." },
            { titel: "Kontrollér svaret", tekst: "Vend kortet og se udgivelsesåret. Hvis kortet står rigtigt i tidslinjen, beholder du det. Hvis ikke, lægges det væk. Fortsæt på skift." }
        ]
    },
    "Bezzerwizzer": {
        beskrivelse: "Test din viden, vælg dine stærkeste kategorier, og udfordr de andre i en sjov quiz.",
        regler: [
            { titel: "Målet", tekst: "Svar rigtigt på spørgsmål, og flyt dit hold eller din brik frem mod målet." },
            { titel: "Sådan spiller I", tekst: "Vælg eller fordel spørgsmålskategorier efter reglerne i jeres udgave. Træk et spørgsmål, læs det højt, og lad den aktive spiller eller det aktive hold svare." },
            { titel: "Point og sejr", tekst: "Rigtige svar giver fremgang. Brug spillets Bezzerwizzer-brikker efter reglerne i æsken til at udfordre eller ændre rækkefølgen. Den første, der når målet, vinder." }
        ]
    },
    "Partners": {
        beskrivelse: "Spil sammen med din makker, læg en god strategi, og få alle jeres brikker i mål.",
        regler: [
            { titel: "Målet", tekst: "Spil i makkerpar, og hjælp hinanden med at få alle jeres brikker fra start til mål." },
            { titel: "Sådan spiller I", tekst: "Spillerne skiftes til at bruge kort til at flytte brikkerne. Vælg trækket med omtanke, og hold øje med både dine egne brikker og makkerens. Følg kortenes særlige instruktioner." },
            { titel: "Samarbejde", tekst: "I vinder som par, når begge makkeres brikker er kommet i mål. Brug kortene strategisk, og følg reglerne for start, sikkerhedsfelter og hjemfelt i jeres udgave." }
        ]
    },
    "Ludo": {
        beskrivelse: "Slå med terningen, flyt dine brikker rundt på spillepladen, og bliv den første til at få alle brikker i mål.",
        regler: [
            { titel: "Målet", tekst: "Få alle dine brikker hele vejen rundt på pladen og ind i dit målområde før de andre." },
            { titel: "Sådan spiller I", tekst: "Slå med terningen på skift. Brug slaget til at sætte en brik i spil eller flytte en brik frem. Hvis du lander på en modstanders brik, sendes den normalt tilbage til start." },
            { titel: "Sådan vinder I", tekst: "Følg de særlige regler for at komme ud fra start og ind i mål. Den første spiller, der får alle sine brikker sikkert i mål, vinder." }
        ]
    },
    "Twister": {
        beskrivelse: "Sæt hænder og fødder på de rigtige farver, og hold balancen længst muligt!",
        regler: [
            { titel: "Målet", tekst: "Hold balancen, mens du placerer hænder og fødder på de farver, spinneren viser." },
            { titel: "Sådan spiller I", tekst: "Én spiller drejer spinneren og læser farve og kropsdel op. Alle følger instruktionen uden at vælte eller støtte sig med albue eller knæ." },
            { titel: "Sådan vinder I", tekst: "Hvis du falder eller ikke kan udføre instruktionen, er du ude. Den sidste spiller på måtten vinder." }
        ]
    },
    "Grab the mic": {
        beskrivelse: "Træk et kort med et ord, og vær hurtigst til at gribe mikrofonen og synge en sang, der indeholder ordet.",
        regler: [
            { titel: "Målet", tekst: "Saml flest point ved hurtigt at finde en sang, der passer til ordet på kortet." },
            { titel: "Sådan spiller I", tekst: "Træk et kort og læs ordet højt. Spillerne leder efter en sang, der indeholder ordet. Den, der først griber mikrofonen og synger et passende eksempel, får turen." },
            { titel: "Point", tekst: "Aftal på forhånd, hvordan I afgør, om sangen passer, og hvor mange point der gives. Spil et bestemt antal runder eller indtil en spiller når den aftalte pointgrænse." }
        ]
    },
    "Hint": {
        beskrivelse: "Forklar, tegn, mim eller nyn, mens dit hold forsøger at gætte de rigtige svar.",
        regler: [
            { titel: "Målet", tekst: "Hjælp dit hold med at gætte flest mulige ord og ryk frem mod målet." },
            { titel: "Sådan spiller I", tekst: "Træk et kort, og giv holdet et hint på den måde, som kortet eller feltet kræver: forklar, tegn, mim eller nyn. Brug ikke de ord eller tegn, som jeres udgave forbyder." },
            { titel: "Sådan vinder I", tekst: "Holdet får point eller rykker frem for rigtige gæt inden for den aftalte tid. Holdet, der først når målet, vinder." }
        ]
    },
    "Tegn og gæt": {
        beskrivelse: "Tegn ord og begreber, mens de andre spillere forsøger at gætte, hvad du tegner. Et sjovt og kreativt spil for hele familien.",
        regler: [
            { titel: "Målet", tekst: "Få dit hold til at gætte flest ord ved hjælp af tegninger." },
            { titel: "Sådan spiller I", tekst: "Træk et ordkort. Tegn ordet, mens dit hold gætter. Du må ikke skrive bogstaver eller tal, og du må ikke sige selve ordet." },
            { titel: "Point og sejr", tekst: "Gæt så mange ord som muligt, før tiden løber ud. Giv point efter jeres regler. Holdet med flest point eller først i mål vinder." }
        ]
    },
    "Det dårlige selskab": {
        beskrivelse: "Fuldfør sjove og skøre sætninger med dine kort, og vælg de svar, der får de andre til at grine mest.",
        regler: [
            { titel: "Målet", tekst: "Skriv eller spil det svar, der passer bedst til spørgsmålet og får gruppen til at grine." },
            { titel: "Sådan spiller I", tekst: "En spiller læser et spørgsmål eller en sætning højt. De andre vælger et svarkort fra hånden og afleverer det med bagsiden opad. Den, der læste spørgsmålet, blander svarene og læser dem op." },
            { titel: "Point og sejr", tekst: "Spørgeren vælger sit favorit-svar. Spilleren bag kortet får pointet. Skift spørger, og spil det aftalte antal runder." }
        ]
    },
    "Uno": {
        beskrivelse: "Match farver og tal, brug specialkort, og kom først af med alle dine kort.",
        regler: [
            { titel: "Målet", tekst: "Bliv den første spiller, der kommer af med alle sine kort." },
            { titel: "Sådan spiller I", tekst: "Læg et kort, der matcher farven eller tallet på det øverste kort. Hvis du ikke kan lægge et kort, trækker du et kort efter reglerne. Brug specialkort til at ændre farve eller påvirke næste spiller." },
            { titel: "Husk UNO", tekst: "Når du har ét kort tilbage, skal du sige “UNO”. Runden slutter, når en spiller lægger sit sidste kort. Følg æskens regler for point og strafkort." }
        ]
    },
    "Skip-bo": {
        beskrivelse: "Læg kort i rækkefølge fra 1 til 12, brug dine jokere smart, og bliv den første til at komme af med alle dine kort.",
        regler: [
            { titel: "Målet", tekst: "Bliv den første til at tømme din personlige bunke med Skip-Bo-kort." },
            { titel: "Sådan spiller I", tekst: "Spillerne bygger fælles bunker i rækkefølge fra 1 til 12. På din tur trækker du kort og lægger de kort, du kan, fra hånden, din personlige bunke eller dine aflæggerbunker. Skip-Bo-kort fungerer som jokere." },
            { titel: "Sådan vinder I", tekst: "Prøv især at lægge det øverste kort fra din personlige bunke. Den første spiller, der lægger hele sin bunke, vinder." }
        ]
    },
    "Kortspil": {
        beskrivelse: "Et kortspil, du kan spille på mange måder. Aftal reglerne, før I går i gang.",
        regler: [
            { titel: "Vælg en variant", tekst: "“Kortspil” er en fælles betegnelse og ikke navnet på én bestemt kortspilsvariant. Vælg derfor det spil, I vil spille, og brug reglerne til netop den variant." },
            { titel: "Aftal reglerne", tekst: "Aftal antal spillere, kortfordeling, turorden og hvordan man vinder, før første runde begynder." },
            { titel: "Bemærk", tekst: "For at vise præcise instruktioner på siden skal kortspillet have et bestemt navn, for eksempel Rummy, 500 eller Krig." }
        ]
    },
    "Kalaha": {
        beskrivelse: "Flyt kuglerne rundt på spillepladen, og prøv at samle så mange som muligt i din egen store skål. Det kræver både taktik og overblik.",
        regler: [
            { titel: "Målet", tekst: "Saml flere kugler eller sten i din egen store skål end modstanderen." },
            { titel: "Sådan spiller I", tekst: "Vælg en af dine små skåle, tag alle stenene op, og fordel dem én ad gangen rundt på pladen efter spillets retning. Nogle ture giver et ekstra træk eller mulighed for at tage sten; følg reglerne for jeres bræt." },
            { titel: "Sådan vinder I", tekst: "Spillet slutter, når en spillers side er tom. Tæl stenene i de store skåle. Spilleren med flest sten vinder." }
        ]
    },
    "Bedstemor med slaw i": {
        beskrivelse: "Vend kortene, og hold øje med de andre spilleres kort. Når to kort har samme værdi, gælder det om at være hurtigst til at slå i bordet.",
        regler: [
            { titel: "Målet", tekst: "Vær hurtig til at opdage kort med samme værdi, og saml flest kort." },
            { titel: "Sådan spiller I", tekst: "Spillerne vender på skift et kort, så alle kan se det. Hold øje med værdierne. Når to synlige kort har samme værdi, gælder det om først at slå i bordet." },
            { titel: "Sådan vinder I", tekst: "Den hurtigste spiller vinder kortene efter jeres regler. Fortsæt, indtil kortene er brugt, og tæl derefter jeres bunker." }
        ]
    },
    "Klods major": {
        beskrivelse: "Fjern forsigtigt en klods fra tårnet, og læg den øverst. Pas på, at tårnet ikke vælter!",
        regler: [
            { titel: "Målet", tekst: "Fjern og placér klodser uden at vælte tårnet." },
            { titel: "Sådan spiller I", tekst: "På din tur fjerner du én klods fra tårnet, normalt fra et niveau under det øverste færdige lag. Brug kun én hånd, og læg klodsen øverst for at bygge tårnet højere." },
            { titel: "Sådan vinder I", tekst: "Spillerne skiftes. Den spiller, der får tårnet til at vælte, taber. Den sidste spiller, der gennemfører et træk uden at vælte tårnet, vinder." }
        ]
    },
    "Vildkatten": {
        beskrivelse: "Vend et billedkort, og find det tilsvarende billede på spillepladen før de andre spillere. Her gælder det om at være hurtig og opmærksom.",
        regler: [
            { titel: "Målet", tekst: "Find flest billeder på spillepladen før de andre spillere." },
            { titel: "Sådan spiller I", tekst: "Vend et billedkort, og se godt på motivet. Alle leder samtidig efter det samme billede på spillepladen. Peg på eller dæk billedet efter reglerne i jeres udgave." },
            { titel: "Sådan vinder I", tekst: "Den, der finder motivet først, beholder kortet eller får point. Fortsæt med nye kort, og vind ved at samle flest." }
        ]
    },
    "Pensum": {
        beskrivelse: "Et quizspil, hvor alle svarer på samme tid. Spørgsmålene varierer fra lette til svære.",
        regler: [
            { titel: "Målet", tekst: "Saml flest point ved at svare rigtigt på quizspørgsmål." },
            { titel: "Sådan spiller I", tekst: "Læs et spørgsmål højt. Alle spillere skriver eller vælger deres svar samtidig, så ingen kan kopiere de andres svar. Afslør svarene sammen, og kontrollér facit." },
            { titel: "Point og sejr", tekst: "Giv point for rigtige svar efter reglerne i spillet. Spørgsmålene kan have forskellige sværhedsgrader. Den med flest point efter det aftalte antal runder vinder." }
        ]
    },
    "Mod spil": {
        beskrivelse: "Et quizspil for hele familien, hvor du selv vælger kategori og sværhedsgrad. Brug din viden og taktik til at slå modstanderne.",
        regler: [
            { titel: "Målet", tekst: "Svar rigtigt på spørgsmål, og brug dine valg til at samle flest point eller nå målet først." },
            { titel: "Sådan spiller I", tekst: "Vælg en kategori og en sværhedsgrad. Læs spørgsmålet højt, og lad den aktive spiller eller det aktive hold svare. Brug spillets taktiske muligheder efter reglerne i jeres udgave." },
            { titel: "Sådan vinder I", tekst: "Giv point for rigtige svar. Spil det aftalte antal runder eller indtil en spiller når målscoren. Den med flest point eller først i mål vinder." }
        ]
    },
    "Danmark quiz": {
        beskrivelse: "Test din viden om Danmark med spørgsmål om historie, geografi, kultur og sport.",
        regler: [
            { titel: "Målet", tekst: "Saml flest point ved at svare rigtigt på spørgsmål om Danmark." },
            { titel: "Sådan spiller I", tekst: "Spillerne skiftes til at trække et spørgsmålskort. Læs spørgsmålet og eventuelle svarmuligheder højt. Den aktive spiller svarer, før facit afsløres." },
            { titel: "Point og sejr", tekst: "Giv point for rigtige svar efter reglerne på kortet eller i æsken. Spil et aftalt antal runder. Spilleren med flest point vinder." }
        ]
    },
    "Trivial Pursuit": {
        beskrivelse: "Et klassisk quizspil med spørgsmål om geografi, underholdning, historie, kunst og litteratur, naturvidenskab og sport.",
        regler: [
            { titel: "Målet", tekst: "Saml en spillekile fra hver kategori, og kom først tilbage til midten for at svare på det afgørende spørgsmål." },
            { titel: "Sådan spiller I", tekst: "Slå med terningen, flyt din brik, og besvar et spørgsmål fra feltets kategori. Et rigtigt svar kan give dig en ny tur. Når du lander på et kategorifelt, kan du vinde den tilsvarende kile." },
            { titel: "Sådan vinder I", tekst: "Når du har samlet alle kategorikiler, skal du nå midten og svare rigtigt på det afsluttende spørgsmål. Følg jeres udgaves regler for kategorier og flytning." }
        ]
    },
    "Betrayal at House on the Hill": {
        beskrivelse: "Udforsk et hjemsøgt hus sammen. Men pas på — en af jer kan blive forræder, og så begynder kampen for overlevelse.",
        regler: [
            { titel: "Målet", tekst: "Udforsk huset, find nyttige genstande, og overlev den særlige rædselshistorie, som opstår under spillet." },
            { titel: "Sådan spiller I", tekst: "Spillerne udforsker huset sammen ved at bevæge sig gennem rum. Når en spiller åbner et nyt område, tilføjes en rumbrik. Hændelser og varsler ændrer situationen og gør karaktererne stærkere eller svagere." },
            { titel: "Rædselsscenariet", tekst: "Når et varsel udløser scenariet, læses den relevante historie i hemmelighed. En spiller kan blive forræder, mens de andre forsøger at gennemføre deres mål. Vinderen afhænger af scenariet i æsken." }
        ]
    }
};

const spilListeElement = document.getElementById("spil-liste");
const detaljeSide = document.createElement("section");
detaljeSide.id = "spil-detalje";
detaljeSide.hidden = true;
detaljeSide.setAttribute("aria-live", "polite");
document.body.appendChild(detaljeSide);

// 2. Indsætter detaljevisningen før footer, hvis den findes, ellers tilføjes den til body.
const footerElement = document.querySelector("footer, .footer, #footer");

if (footerElement?.parentNode) {
    footerElement.parentNode.insertBefore(detaljeSide, footerElement);
} else {
    document.body.appendChild(detaljeSide);
}

const sideElementer = [
    document.querySelector("header"),
    document.querySelector(".kontroller"),
    document.getElementById("spil-liste"),
    document.querySelector(".hero")
].filter(Boolean);

let valgtKort = null;

function visSpilDetaljer(kort) {
    const titel = kort.querySelector("h3")?.textContent.trim();
    if (!titel) return;

    const info = spilDetaljer[titel] || {
        beskrivelse: "Læs om spillet, og følg instruktionerne i spillets æske.",
        regler: [{ titel: "Spillets regler", tekst: "Der er endnu ikke tilføjet en kort regeloversigt til dette spil." }]
    };
    const billede = kort.querySelector("img");
    const kategori = kort.querySelector(".tag")?.textContent.trim() || "Brætspil";

    valgtKort = kort;
    detaljeSide.replaceChildren();

    const tilbageKnap = document.createElement("button");
    tilbageKnap.type = "button";
    tilbageKnap.className = "spil-detalje__tilbage";
    tilbageKnap.textContent = "← Tilbage til alle spil";
    tilbageKnap.addEventListener("click", gaaTilbageTilSpil);
    detaljeSide.appendChild(tilbageKnap);

    const top = document.createElement("div");
    top.className = "spil-detalje__top";

    if (billede) {
        const stortBillede = document.createElement("img");
        stortBillede.className = "spil-detalje__billede";
        stortBillede.src = billede.getAttribute("src");
        stortBillede.alt = `Æsken til ${titel}`;
        top.appendChild(stortBillede);
    }

    const intro = document.createElement("div");
    intro.className = "spil-detalje__intro";
    const kategoriTekst = document.createElement("p");
    kategoriTekst.className = "spil-detalje__kategori";
    kategoriTekst.textContent = kategori;
    const overskrift = document.createElement("h1");
    overskrift.textContent = titel;
    const beskrivelse = document.createElement("p");
    beskrivelse.className = "spil-detalje__beskrivelse";
    beskrivelse.textContent = info.beskrivelse;
    intro.append(kategoriTekst, overskrift, beskrivelse);
    top.appendChild(intro);
    detaljeSide.appendChild(top);

    const regelOverskrift = document.createElement("h2");
    regelOverskrift.className = "spil-detalje__regler-titel";
    regelOverskrift.textContent = "Sådan spiller I";
    detaljeSide.appendChild(regelOverskrift);

    const regelGrid = document.createElement("div");
    regelGrid.className = "spil-detalje__regler";
    info.regler.forEach((regel) => {
        const blok = document.createElement("article");
        blok.className = "spil-regel";
        const h3 = document.createElement("h3");
        h3.textContent = regel.titel;
        const p = document.createElement("p");
        p.textContent = regel.tekst;
        blok.append(h3, p);
        regelGrid.appendChild(blok);
    });
    detaljeSide.appendChild(regelGrid);

    sideElementer.forEach((element) => { element.hidden = true; });
    detaljeSide.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    detaljeSide.querySelector(".spil-detalje__tilbage").focus({ preventScroll: true });
}

function gaaTilbageTilSpil() {
    detaljeSide.hidden = true;
    sideElementer.forEach((element) => { element.hidden = false; });
    if (valgtKort) valgtKort.scrollIntoView({ behavior: "smooth", block: "center" });
}
// 3. Tilføjer en "Se spil"-knap til hvert spilkort og håndterer klik og tastetryk for at vise detaljevisningen.
if (spilListeElement) {
    const stil = document.createElement("style");
    stil.textContent = `
        #spil-liste .kort {
            position: relative;
            box-sizing: border-box;
            padding-bottom: 48px;
        }

        #spil-liste .kort__se-spil {
            position: absolute;
            left: 50%;
            bottom: 8px;
            transform: translateX(-50%);
            width: calc(100% - 24px);
            max-width: 180px;
            min-height: 34px;
            padding: 7px 16px;
            border: 0;
            border-radius: 999px;
            background: var(--lysblaa, #3b88a5);
            color: #fff;
            font: inherit;
            font-weight: 600;
            line-height: 1.2;
            cursor: pointer;
        }

        #spil-liste .kort__se-spil:hover {
            filter: brightness(0.94);
        }

        #spil-liste .kort__se-spil:focus-visible {
            outline: 3px solid #111;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(stil);

    spilListeElement.querySelectorAll(".kort").forEach((kort) => {
        kort.tabIndex = 0;
        kort.setAttribute("role", "group");

        const titel = kort.querySelector("h3")?.textContent.trim();
        kort.setAttribute("aria-label", titel ? `Spil: ${titel}` : "Spilkort");

        const seSpilKnap = document.createElement("button");
        seSpilKnap.type = "button";
        seSpilKnap.className = "kort__se-spil";
        seSpilKnap.textContent = "Se spil";
        seSpilKnap.setAttribute(
            "aria-label",
            titel ? `Se regler for ${titel}` : "Se spillets regler"
        );

        kort.appendChild(seSpilKnap);
    });
const kortObserver = new MutationObserver(() => {
    spilListeElement.querySelectorAll(".kort").forEach((kort) => {
    
        if (kort.querySelector(".kort__se-spil")) return;

        const titel = kort.querySelector("h3")?.textContent.trim();

        kort.tabIndex = 0;
        kort.setAttribute("role", "group");
        kort.setAttribute("aria-label", titel ? `Spil: ${titel}` : "Spilkort");

        const seSpilKnap = document.createElement("button");
        seSpilKnap.type = "button";
        seSpilKnap.className = "kort__se-spil";
        seSpilKnap.textContent = "Se spil";
        seSpilKnap.setAttribute(
            "aria-label",
            titel ? `Se regler for ${titel}` : "Se spillets regler"
        );

        kort.appendChild(seSpilKnap);
    });
});

kortObserver.observe(spilListeElement, {
    childList: true,
    subtree: true
});
    spilListeElement.addEventListener("click", (event) => {
        const seSpilKnap = event.target.closest(".kort__se-spil");

        if (seSpilKnap) {
            const kort = seSpilKnap.closest(".kort");
            if (kort) visSpilDetaljer(kort);
            return;
        }

        if (event.target.closest("a, button, input, select")) return;

        const kort = event.target.closest(".kort");
        if (kort) visSpilDetaljer(kort);
    });

    spilListeElement.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;

        const kort = event.target.closest(".kort");
        if (
            !kort ||
            event.target !== kort ||
            event.target.closest("a, button, input, select")
        ) {
            return;
        }

        event.preventDefault();
        visSpilDetaljer(kort);
    });
}
    spilListeElement.addEventListener("click", (event) => {
        if (event.target.closest("a, button, input, select")) return;
        const kort = event.target.closest(".kort");
        if (kort) visSpilDetaljer(kort);
    });

    spilListeElement.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        const kort = event.target.closest(".kort");
        if (!kort || event.target.closest("a, button, input, select")) return;
        event.preventDefault();
        visSpilDetaljer(kort);
    });

