/* This file, related code, assets, styling and indicia are Copyright (c) Friv.com - Unauthorised reproduction is prohibited. All rights reserved. */

var ver = "v X.XX";
var debug = false;
//alert(ver);

if (debug) {
    debugText.style.display = "block";
    setInterval(function () {
        debugText.innerHTML = "Debugging Info - Tap to remove. Build: " + ver + "<br>innerHeight:" + innerHeight + "  screen.height:" + screen.height + "  Ratio:" + (innerHeight / screen.height);
    }, 1000);

    debugText.addEventListener("click", function () {
        debugText.style.display = "none";
    });
}

var lang = navigator.language.toLowerCase();

var british = false;
if (lang == "en-gb") {
    british = true;
}



if (debug) {

    //ar-lemonada
    //az-verdana
    //bg-verdana
    //el-verdana
    //fa-lemonada
    //he-heebo
    //hi-seems-ok-with-default
    //hy-seems-ok-with-default
    //ja-improve
    //ka-improve
    //ko-sans-serif
    //mk-verdana
    //ru-verdana
    //sr-verdana
    //th-seems-ok-with-default
    //uk-verdana
    //ur-lemonada
    //vi-verdana
    //zh-seems-ok-with-default

    //["ar", "az", "bg", "bs", "ca", "cs", "da", "de", "el", "es", "et", "fa", "fi", "fr", "he", "hi", "hr", "hu", "hy", "id", "it", "ja", "ka", "ko", "lt", "lv", "mk", "ms", "nb", "nl", "pl", "pt", "ro", "ru", "sk", "sl", "sq", "sr", "sv", "tl", "th", "tr", "uk", "ur", "uz", "vi", "zh"];

    //lang = "zh"; //spoof lang
}

var shortLang = lang.slice(0, 2);

const d = new Date();
let day = d.getDate();

//COOKIES
/////////

var pageViews = -1;
var gamePlays = -1;
var dressupCounter = -1;

//pageview
var n = localStorage.getItem('visitsCounter');
if (n === null) {
    n = 0;
}
pageViews = n;
console.log("cookie pageviews: " + pageViews);

//gameplays
var x = localStorage.getItem('gamePlays');
if (x === null) {
    x = 0;
}

gamePlays = x;

function gamePlaysIncrement() {
    gamePlays++;
    localStorage.setItem("gamePlays", gamePlays);
    console.log("cookie gameplays increment");
}

console.log("cookie gameplays: " + gamePlays);

const gamePlaysIncrementTimeout = setTimeout(gamePlaysIncrement, 100000);

///LOCALISED FONTS
//////////////////

// First, make sure the DOM is fully loaded before trying to access the element
document.addEventListener('DOMContentLoaded', function () {

    //const infoBoxDesc = document.getElementById('infoBoxDesc');

    if (infoBoxDesc) {
        switch (shortLang) {
            case "ar":
            case "fa":
            case "ur":
                infoBoxDesc.style.fontFamily = "lemonada, sans-serif";
                infoBoxDesc.style.lineHeight = "3.5vmax"; //tested for font-size of 2.5vmax
                break;
            case "az":
            case "bg":
            case "el":
            case "mk":
            case "ru":
            case "sr":
            case "uk":
            case "vi":
                infoBoxDesc.style.fontFamily = "verdana, sans-serif";
                break;
            case "he":
                infoBoxDesc.style.fontFamily = "heebo, ssans-serif";
                infoBoxDesc.style.lineHeight = "3vmax";
                break;
            case "ja":
                infoBoxDesc.style.fontFamily = "notoSansJA, sans-serif";
                break;
            case "ka":
                infoBoxDesc.style.fontFamily = "notoSansKA, sans-serif";
                break;
            case "ko":
                //infoBoxDesc.style.fontFamily = "notoSansKO, sans-serif";
                infoBoxDesc.style.fontFamily = "sans-serif"; //hard to justify 10MB for custom KO font
                break;
            //use verdana just to be sure of how browser may 'auto choose' on font... 
            case "hi":
            case "hy":
            case "co":
            case "th":
            case "zh":
                infoBoxDesc.style.fontFamily = "verdana";
            default:
            //infoBoxDesc.style.fontFamily = "verdana";
        }
    }

    console.log("AAA doing font swap");

});

///LOCALISED LANGUAGE
/////////////////////

const localizedText = {
    en: {
        thankyou: "Thank you!",
        oldGame: "This is a treasured old game we're making available to keep memories alive. There are no ads. Enjoy!",
        helpWithTranslation: "We have been trying to write a unique little intro for every single game on Friv. Please read the description above. Do you think it's good or not? Please help us by voting!",
        //Do you speak XXX? The game description above was automatically translated from English. Does it seem good to you? Please help us by voting!
        waitLoading: "Please <span class=lightYellow>WAIT</span> for this game to load ...itâ€™s well worth it!",
        surveySound: "Please help! How would you rate the sound in this game? For example, if there is music, do you like it?",
        touchDesktopWarning: "Notice: This game is designed to work on computers with a keyboard and mouse. It looks like you're using a mobile device. Tap <span class=orange>here</span> to play another great game on this site.",
    },

    ar: {
        thankyou: "Ø´ÙƒØ±Ø§Ù‹ Ù„Ùƒ!",
        oldGame: "Ù‡Ø°Ù‡ Ù„Ø¹Ø¨Ø© Ù‚Ø¯ÙŠÙ…Ø© Ø«Ù…ÙŠÙ†Ø© Ù†ÙˆÙØ±Ù‡Ø§ Ù„Ù„Ø­ÙØ§Ø¸ Ø¹Ù„Ù‰ Ø§Ù„Ø°ÙƒØ±ÙŠØ§Øª Ø­ÙŠØ©. Ù„Ø§ ØªÙˆØ¬Ø¯ Ø¥Ø¹Ù„Ø§Ù†Ø§Øª. Ø§Ø³ØªÙ…ØªØ¹!",
        helpWithTranslation: "Ù‡Ù„ ØªØªØ­Ø¯Ø« Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©ØŸ ØªÙ… ØªØ±Ø¬Ù…Ø© ÙˆØµÙ Ø§Ù„Ù„Ø¹Ø¨Ø© Ø£Ø¹Ù„Ø§Ù‡ ØªÙ„Ù‚Ø§Ø¦ÙŠÙ‹Ø§ Ù…Ù† Ø§Ù„Ø¥Ù†Ø¬Ù„ÙŠØ²ÙŠØ©. Ù‡Ù„ ÙŠØ¨Ø¯Ùˆ Ø¬ÙŠØ¯Ù‹Ø§ Ù„ÙƒØŸ ÙŠØ±Ø¬Ù‰ Ù…Ø³Ø§Ø¹Ø¯ØªÙ†Ø§ Ø¨Ø§Ù„ØªØµÙˆÙŠØª!",
        waitLoading: "Ø§Ù„Ø±Ø¬Ø§Ø¡ <span class=lightYellow>Ø§Ù„Ø§Ù†ØªØ¸Ø§Ø±</span> Ø­ØªÙ‰ ÙŠØªÙ… ØªØ­Ù…ÙŠÙ„ Ù‡Ø°Ù‡ Ø§Ù„Ù„Ø¹Ø¨Ø© ... Ø¥Ù†Ù‡Ø§ ØªØ³ØªØ­Ù‚ Ø°Ù„Ùƒ!",
        surveySound: "Ø§Ù„Ø±Ø¬Ø§Ø¡ Ø§Ù„Ù…Ø³Ø§Ø¹Ø¯Ø©! ÙƒÙŠÙ ØªÙ‚ÙŠÙ… Ø§Ù„ØµÙˆØª ÙÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ù„Ø¹Ø¨Ø©ØŸ Ø¹Ù„Ù‰ Ø³Ø¨ÙŠÙ„ Ø§Ù„Ù…Ø«Ø§Ù„ØŒ Ø¥Ø°Ø§ ÙƒØ§Ù†Øª Ù‡Ù†Ø§Ùƒ Ù…ÙˆØ³ÙŠÙ‚Ù‰ØŒ Ù‡Ù„ ØªØ¹Ø¬Ø¨ÙƒØŸ",
        touchDesktopWarning: "Ù…Ù„Ø§Ø­Ø¸Ø©: Ù‡Ø°Ù‡ Ø§Ù„Ù„Ø¹Ø¨Ø© Ù…ØµÙ…Ù…Ø© Ù„Ù„Ø¹Ù…Ù„ Ø¹Ù„Ù‰ Ø£Ø¬Ù‡Ø²Ø© Ø§Ù„ÙƒÙ…Ø¨ÙŠÙˆØªØ± Ø§Ù„Ù…Ø²ÙˆØ¯Ø© Ø¨Ù„ÙˆØ­Ø© Ù…ÙØ§ØªÙŠØ­ ÙˆÙ…Ø§ÙˆØ³. ÙŠØ¨Ø¯Ùˆ Ø£Ù†Ùƒ ØªØ³ØªØ®Ø¯Ù… Ø¬Ù‡Ø§Ø²Ù‹Ø§ Ù…Ø­Ù…ÙˆÙ„Ù‹Ø§. Ø§Ù†Ù‚Ø± <span class=orange>Ù‡Ù†Ø§</span> Ù„ØªØ´ØºÙŠÙ„ Ù„Ø¹Ø¨Ø© Ø±Ø§Ø¦Ø¹Ø© Ø£Ø®Ø±Ù‰ Ø¹Ù„Ù‰ Ù‡Ø°Ø§ Ø§Ù„Ù…ÙˆÙ‚Ø¹.",
    },
    az: {
        thankyou: "Ã‡ox saÄŸ olun!",
        oldGame: "Bu, xatirÉ™lÉ™ri yaÅŸatmaq Ã¼Ã§Ã¼n tÉ™qdim etdiyimiz dÉ™yÉ™rli kÃ¶hnÉ™ bir oyundur. Reklam yoxdur. ZÃ¶vq alÄ±n!",
        helpWithTranslation: "Siz AzÉ™rbaycan dilindÉ™ danÄ±ÅŸÄ±rsÄ±nÄ±z? YuxarÄ±dakÄ± oyun tÉ™sviri avtomatik olaraq ingilis dilindÉ™n tÉ™rcÃ¼mÉ™ olunub. SizÉ™ yaxÅŸÄ± gÃ¶rÃ¼nÃ¼r? ZÉ™hmÉ™t olmasa sÉ™s verÉ™rÉ™k bizÉ™ kÃ¶mÉ™k edin!",
        waitLoading: "ZÉ™hmÉ™t olmasa bu oyunun yÃ¼klÉ™nmÉ™sini <span class=lightYellow>GÃ–ZLÆYÄ°N</span> ... buna dÉ™yÉ™r!",
        surveySound: "ZÉ™hmÉ™t olmasa kÃ¶mÉ™k edin! Bu oyundakÄ± sÉ™si necÉ™ qiymÉ™tlÉ™ndirÉ™rdiniz? MÉ™sÉ™lÉ™n, musiqi varsa, xoÅŸunuza gÉ™lirmi?",
        touchDesktopWarning: "DiqqÉ™t: Bu oyun klaviatura vÉ™ siÃ§an ilÉ™ iÅŸlÉ™yÉ™n kompÃ¼terlÉ™r Ã¼Ã§Ã¼n nÉ™zÉ™rdÉ™ tutulmuÅŸdur. GÃ¶rÃ¼nÃ¼r ki, siz mobil cihaz istifadÉ™ edirsiniz. Bu saytda baÅŸqa É™la bir oyun oynamaq Ã¼Ã§Ã¼n <span class=orange>buraya</span> toxunun.",
    },
    bg: {
        thankyou: "Ð‘Ð»Ð°Ð³Ð¾Ð´Ð°Ñ€Ñ!",
        oldGame: "Ð¢Ð¾Ð²Ð° Ðµ Ñ†ÐµÐ½Ð½Ð° ÑÑ‚Ð°Ñ€Ð° Ð¸Ð³Ñ€Ð°, ÐºÐ¾ÑÑ‚Ð¾ Ð¿Ñ€ÐµÐ´Ð¾ÑÑ‚Ð°Ð²ÑÐ¼Ðµ, Ð·Ð° Ð´Ð° Ð·Ð°Ð¿Ð°Ð·Ð¸Ð¼ ÑÐ¿Ð¾Ð¼ÐµÐ½Ð¸Ñ‚Ðµ Ð¶Ð¸Ð²Ð¸. ÐÑÐ¼Ð° Ñ€ÐµÐºÐ»Ð°Ð¼Ð¸. ÐÐ°ÑÐ»Ð°Ð´ÐµÑ‚Ðµ ÑÐµ!",
        helpWithTranslation: "Ð“Ð¾Ð²Ð¾Ñ€Ð¸Ñ‚Ðµ Ð»Ð¸ Ð±ÑŠÐ»Ð³Ð°Ñ€ÑÐºÐ¸? ÐžÐ¿Ð¸ÑÐ°Ð½Ð¸ÐµÑ‚Ð¾ Ð½Ð° Ð¸Ð³Ñ€Ð°Ñ‚Ð° Ð¿Ð¾-Ð³Ð¾Ñ€Ðµ Ð±ÐµÑˆÐµ Ð°Ð²Ñ‚Ð¾Ð¼Ð°Ñ‚Ð¸Ñ‡Ð½Ð¾ Ð¿Ñ€ÐµÐ²ÐµÐ´ÐµÐ½Ð¾ Ð¾Ñ‚ Ð°Ð½Ð³Ð»Ð¸Ð¹ÑÐºÐ¸. Ð˜Ð·Ð³Ð»ÐµÐ¶Ð´Ð° Ð»Ð¸ Ð²Ð¸ Ð´Ð¾Ð±Ñ€Ðµ? ÐœÐ¾Ð»Ñ, Ð¿Ð¾Ð¼Ð¾Ð³Ð½ÐµÑ‚Ðµ Ð½Ð¸, ÐºÐ°Ñ‚Ð¾ Ð³Ð»Ð°ÑÑƒÐ²Ð°Ñ‚Ðµ!",
        waitLoading: "ÐœÐ¾Ð»Ñ, <span class=lightYellow>Ð˜Ð—Ð§ÐÐšÐÐ™Ð¢Ð•</span> Ñ‚Ð°Ð·Ð¸ Ð¸Ð³Ñ€Ð° Ð´Ð° Ð·Ð°Ñ€ÐµÐ´Ð¸ ... Ð·Ð°ÑÐ»ÑƒÐ¶Ð°Ð²Ð° ÑÐ¸!",
        surveySound: "ÐœÐ¾Ð»Ñ, Ð¿Ð¾Ð¼Ð¾Ð³Ð½ÐµÑ‚Ðµ! ÐšÐ°Ðº Ð±Ð¸Ñ…Ñ‚Ðµ Ð¾Ñ†ÐµÐ½Ð¸Ð»Ð¸ Ð·Ð²ÑƒÐºÐ° Ð² Ñ‚Ð°Ð·Ð¸ Ð¸Ð³Ñ€Ð°? ÐÐ°Ð¿Ñ€Ð¸Ð¼ÐµÑ€, Ð°ÐºÐ¾ Ð¸Ð¼Ð° Ð¼ÑƒÐ·Ð¸ÐºÐ°, Ñ…Ð°Ñ€ÐµÑÐ²Ð° Ð»Ð¸ Ð²Ð¸?",
        touchDesktopWarning: "Ð—Ð°Ð±ÐµÐ»ÐµÐ¶ÐºÐ°: Ð¢Ð°Ð·Ð¸ Ð¸Ð³Ñ€Ð° Ðµ Ð¿Ñ€Ð¾ÐµÐºÑ‚Ð¸Ñ€Ð°Ð½Ð° Ð´Ð° Ñ€Ð°Ð±Ð¾Ñ‚Ð¸ Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑŽÑ‚Ñ€Ð¸ Ñ ÐºÐ»Ð°Ð²Ð¸Ð°Ñ‚ÑƒÑ€Ð° Ð¸ Ð¼Ð¸ÑˆÐºÐ°. Ð˜Ð·Ð³Ð»ÐµÐ¶Ð´Ð°, Ñ‡Ðµ Ð¸Ð·Ð¿Ð¾Ð»Ð·Ð²Ð°Ñ‚Ðµ Ð¼Ð¾Ð±Ð¸Ð»Ð½Ð¾ ÑƒÑÑ‚Ñ€Ð¾Ð¹ÑÑ‚Ð²Ð¾. ÐÐ°Ñ‚Ð¸ÑÐ½ÐµÑ‚Ðµ <span class=orange>Ñ‚ÑƒÐº</span>, Ð·Ð° Ð´Ð° Ð¸Ð³Ñ€Ð°ÐµÑ‚Ðµ Ð´Ñ€ÑƒÐ³Ð° ÑÑ‚Ñ€Ð°Ñ…Ð¾Ñ‚Ð½Ð° Ð¸Ð³Ñ€Ð° Ð½Ð° Ñ‚Ð¾Ð·Ð¸ ÑÐ°Ð¹Ñ‚.",
    },
    bs: {
        thankyou: "Hvala!",
        oldGame: "Ovo je dragocjena stara igra koju stavljamo na raspolaganje kako bismo saÄuvali uspomene. Nema reklama. UÅ¾ivajte!",
        helpWithTranslation: "Govorite li bosanski? Gornji opis igre automatski je preveden s engleskog. ÄŒini li vam se dobrim? Molimo vas da nam pomognete glasanjem!",
        waitLoading: "Molimo <span class=lightYellow>SAÄŒEKAJTE</span> da se ova igra uÄita ... itekako se isplati!",
        surveySound: "Molimo vas pomozite! Kako biste ocijenili zvuk u ovoj igri? Na primjer, ako ima muzike, sviÄ‘a li vam se?",
        touchDesktopWarning: "Obavijest: Ova igra je dizajnirana za rad na raÄunarima s tastaturom i miÅ¡em. Izgleda da koristite mobilni ureÄ‘aj. Dodirnite <span class=orange>ovdje</span> da biste zaigrali joÅ¡ jednu sjajnu igru na ovoj stranici.",
    },
    ca: {
        thankyou: "GrÃ cies!",
        oldGame: "Aquest Ã©s un joc antic preuat que posem a la vostra disposiciÃ³ per mantenir vius els records. No hi ha anuncis. Gaudeix-ne!",
        helpWithTranslation: "Parles catalÃ ? La descripciÃ³ del joc anterior s'ha traduÃ¯t automÃ ticament de l'anglÃ¨s. Et sembla bÃ©? Ajuda'ns votant!",
        waitLoading: "Si us plau, <span class=lightYellow>ESPERA</span> que es carregui aquest joc... val molt la pena!",
        surveySound: "Si us plau, ajuda! Com valoraries el so d'aquest joc? Per exemple, si hi ha mÃºsica, t'agrada?",
        touchDesktopWarning: "AvÃ­s: Aquest joc estÃ  dissenyat per funcionar en ordinadors amb teclat i ratolÃ­. Sembla que estÃ s utilitzant un dispositiu mÃ²bil. Toca <span class=orange>aquÃ­</span> per jugar a un altre joc fantÃ stic en aquest lloc.",
    },
    cs: {
        thankyou: "DÄ›kuji!",
        oldGame: "Toto je vzÃ¡cnÃ¡ starÃ¡ hra, kterou zpÅ™Ã­stupÅˆujeme, abychom uchovali vzpomÃ­nky. Nejsou zde Å¾Ã¡dnÃ© reklamy. UÅ¾ijte si ji!",
        helpWithTranslation: "MluvÃ­te Äesky? Popis hry vÃ½Å¡e byl automaticky pÅ™eloÅ¾en z angliÄtiny. ZdÃ¡ se vÃ¡m dobrÃ½? ProsÃ­m, pomozte nÃ¡m hlasovÃ¡nÃ­m!",
        waitLoading: "ProsÃ­m, <span class=lightYellow>ÄŒEKEJTE</span>, neÅ¾ se tato hra naÄte ... stojÃ­ za to!",
        surveySound: "ProsÃ­m, pomozte! Jak byste ohodnotili zvuk v tÃ©to hÅ™e? NapÅ™Ã­klad, pokud je tam hudba, lÃ­bÃ­ se vÃ¡m?",
        touchDesktopWarning: "UpozornÄ›nÃ­: Tato hra je navrÅ¾ena pro prÃ¡ci na poÄÃ­taÄÃ­ch s klÃ¡vesnicÃ­ a myÅ¡Ã­. VypadÃ¡ to, Å¾e pouÅ¾Ã­vÃ¡te mobilnÃ­ zaÅ™Ã­zenÃ­. KlepnÄ›te <span class=orange>zde</span> a zahrajte si dalÅ¡Ã­ skvÄ›lou hru na tÃ©to strÃ¡nce.",
    },
    da: {
        thankyou: "Tak skal du have!",
        oldGame: "Dette er et kÃ¦rt gammelt spil, som vi gÃ¸r tilgÃ¦ngeligt for at holde minderne i live. Der er ingen reklamer. God fornÃ¸jelse!",
        helpWithTranslation: "Taler du dansk? Spilbeskrivelsen ovenfor er automatisk oversat fra engelsk. Synes du, den ser god ud? HjÃ¦lp os ved at stemme!",
        waitLoading: "Vent <span class=lightYellow>VENLIGST</span> pÃ¥ at dette spil indlÃ¦ses ... det er det hele vÃ¦rd!",
        surveySound: "HjÃ¦lp os! Hvordan vil du vurdere lyden i dette spil? For eksempel, hvis der er musik, kan du sÃ¥ lide den?",
        touchDesktopWarning: "BemÃ¦rk: Dette spil er designet til at fungere pÃ¥ computere med tastatur og mus. Det ser ud til, at du bruger en mobilenhed. Tryk <span class=orange>her</span> for at spille et andet fantastisk spil pÃ¥ dette websted.",
    },
    de: {
        thankyou: "Vielen Dank!",
        oldGame: "Dies ist ein geschÃ¤tztes altes Spiel, das wir zur VerfÃ¼gung stellen, um Erinnerungen lebendig zu halten. Es gibt keine Werbung. Viel SpaÃŸ!",
        helpWithTranslation: "Sprichst du Deutsch? Die obige Spielbeschreibung wurde automatisch aus dem Englischen Ã¼bersetzt. Sieht sie gut fÃ¼r dich aus? Bitte hilf uns, indem du abstimmst!",
        waitLoading: "Bitte <span class=lightYellow>WARTE</span>, bis dieses Spiel geladen ist ... es ist es wert!",
        surveySound: "Bitte hilf! Wie wÃ¼rdest du den Sound in diesem Spiel bewerten? Zum Beispiel, wenn es Musik gibt, gefÃ¤llt sie dir?",
        touchDesktopWarning: "Hinweis: Dieses Spiel ist fÃ¼r die Verwendung auf Computern mit Tastatur und Maus konzipiert. Es sieht so aus, als ob du ein MobilgerÃ¤t verwendest. Tippe <span class=orange>hier</span>, um ein anderes tolles Spiel auf dieser Seite zu spielen.",
    },
    el: {
        thankyou: "Î•Ï…Ï‡Î±ÏÎ¹ÏƒÏ„ÏŽ!",
        oldGame: "Î‘Ï…Ï„ÏŒ ÎµÎ¯Î½Î±Î¹ Î­Î½Î± Î±Î³Î±Ï€Î·Î¼Î­Î½Î¿ Ï€Î±Î»Î¹ÏŒ Ï€Î±Î¹Ï‡Î½Î¯Î´Î¹ Ï€Î¿Ï… Î´Î¹Î±Î¸Î­Ï„Î¿Ï…Î¼Îµ Î³Î¹Î± Î½Î± ÎºÏÎ±Ï„Î®ÏƒÎ¿Ï…Î¼Îµ Ï„Î¹Ï‚ Î±Î½Î±Î¼Î½Î®ÏƒÎµÎ¹Ï‚ Î¶Ï‰Î½Ï„Î±Î½Î­Ï‚. Î”ÎµÎ½ Ï…Ï€Î¬ÏÏ‡Î¿Ï…Î½ Î´Î¹Î±Ï†Î·Î¼Î¯ÏƒÎµÎ¹Ï‚. Î‘Ï€Î¿Î»Î±ÏÏƒÏ„Îµ Ï„Î¿!",
        helpWithTranslation: "ÎœÎ¹Î»Î¬Ï„Îµ Î•Î»Î»Î·Î½Î¹ÎºÎ¬; Î— Ï€Î±ÏÎ±Ï€Î¬Î½Ï‰ Ï€ÎµÏÎ¹Î³ÏÎ±Ï†Î® Ï„Î¿Ï… Ï€Î±Î¹Ï‡Î½Î¹Î´Î¹Î¿Ï Î¼ÎµÏ„Î±Ï†ÏÎ¬ÏƒÏ„Î·ÎºÎµ Î±Ï…Ï„ÏŒÎ¼Î±Ï„Î± Î±Ï€ÏŒ Ï„Î± Î‘Î³Î³Î»Î¹ÎºÎ¬. Î£Î±Ï‚ Ï†Î±Î¯Î½ÎµÏ„Î±Î¹ ÎºÎ±Î»Î®; Î Î±ÏÎ±ÎºÎ±Î»Î¿ÏÎ¼Îµ Î²Î¿Î·Î¸Î®ÏƒÏ„Îµ Î¼Î±Ï‚ ÏˆÎ·Ï†Î¯Î¶Î¿Î½Ï„Î±Ï‚!",
        waitLoading: "Î Î±ÏÎ±ÎºÎ±Î»ÏŽ <span class=lightYellow>Î Î•Î¡Î™ÎœÎ•ÎÎ•Î¤Î•</span> Î½Î± Ï†Î¿ÏÏ„ÏŽÏƒÎµÎ¹ Î±Ï…Ï„ÏŒ Ï„Î¿ Ï€Î±Î¹Ï‡Î½Î¯Î´Î¹ ... Î±Î¾Î¯Î¶ÎµÎ¹ Ï„Î¿Î½ ÎºÏŒÏ€Î¿!",
        surveySound: "Î Î±ÏÎ±ÎºÎ±Î»ÏŽ Î²Î¿Î·Î¸Î®ÏƒÏ„Îµ! Î ÏŽÏ‚ Î¸Î± Î²Î±Î¸Î¼Î¿Î»Î¿Î³Î¿ÏÏƒÎ±Ï„Îµ Ï„Î¿Î½ Î®Ï‡Î¿ ÏƒÎµ Î±Ï…Ï„ÏŒ Ï„Î¿ Ï€Î±Î¹Ï‡Î½Î¯Î´Î¹; Î“Î¹Î± Ï€Î±ÏÎ¬Î´ÎµÎ¹Î³Î¼Î±, Î±Î½ Ï…Ï€Î¬ÏÏ‡ÎµÎ¹ Î¼Î¿Ï…ÏƒÎ¹ÎºÎ®, ÏƒÎ±Ï‚ Î±ÏÎ­ÏƒÎµÎ¹;",
        touchDesktopWarning: "Î£Î·Î¼ÎµÎ¯Ï‰ÏƒÎ·: Î‘Ï…Ï„ÏŒ Ï„Î¿ Ï€Î±Î¹Ï‡Î½Î¯Î´Î¹ Î­Ï‡ÎµÎ¹ ÏƒÏ‡ÎµÎ´Î¹Î±ÏƒÏ„ÎµÎ¯ Î³Î¹Î± Î½Î± Î»ÎµÎ¹Ï„Î¿Ï…ÏÎ³ÎµÎ¯ ÏƒÎµ Ï…Ï€Î¿Î»Î¿Î³Î¹ÏƒÏ„Î­Ï‚ Î¼Îµ Ï€Î»Î·ÎºÏ„ÏÎ¿Î»ÏŒÎ³Î¹Î¿ ÎºÎ±Î¹ Ï€Î¿Î½Ï„Î¯ÎºÎ¹. Î¦Î±Î¯Î½ÎµÏ„Î±Î¹ ÏŒÏ„Î¹ Ï‡ÏÎ·ÏƒÎ¹Î¼Î¿Ï€Î¿Î¹ÎµÎ¯Ï„Îµ Î¼Î¹Î± ÎºÎ¹Î½Î·Ï„Î® ÏƒÏ…ÏƒÎºÎµÏ…Î®. Î Î±Ï„Î®ÏƒÏ„Îµ <span class=orange>ÎµÎ´ÏŽ</span> Î³Î¹Î± Î½Î± Ï€Î±Î¯Î¾ÎµÏ„Îµ Î­Î½Î± Î¬Î»Î»Î¿ Ï…Ï€Î­ÏÎ¿Ï‡Î¿ Ï€Î±Î¹Ï‡Î½Î¯Î´Î¹ ÏƒÎµ Î±Ï…Ï„ÏŒÎ½ Ï„Î¿Î½ Î¹ÏƒÏ„ÏŒÏ„Î¿Ï€Î¿.",
    },
    es: {
        thankyou: "Â¡Gracias!",
        oldGame: "Este es un viejo juego preciado que ponemos a disposiciÃ³n para mantener vivos los recuerdos. No hay anuncios. Â¡Disfruta!",
        helpWithTranslation: "Â¿Hablas espaÃ±ol? La descripciÃ³n del juego de arriba se tradujo automÃ¡ticamente del inglÃ©s. Â¿Te parece bien? Â¡AyÃºdanos votando!",
        waitLoading: "Por favor, <span class=lightYellow>ESPERA</span> a que se cargue este juego... Â¡vale la pena!",
        surveySound: "Â¡Por favor, ayuda! Â¿CÃ³mo calificarÃ­as el sonido de este juego? Por ejemplo, si hay mÃºsica, Â¿te gusta?",
        touchDesktopWarning: "Aviso: Este juego estÃ¡ diseÃ±ado para funcionar en computadoras con teclado y ratÃ³n. Parece que estÃ¡s usando un dispositivo mÃ³vil. Toca <span class=orange>aquÃ­</span> para jugar a otro gran juego en este sitio.",
    },
    et: {
        thankyou: "AitÃ¤h!",
        oldGame: "See on vÃ¤Ã¤rtuslik vana mÃ¤ng, mille teeme kÃ¤ttesaadavaks mÃ¤lestuste elus hoidmiseks. Reklaame pole. Naudi!",
        helpWithTranslation: "Kas sa rÃ¤Ã¤gid eesti keelt? Ãœlaltoodud mÃ¤ngu kirjeldus tÃµlgiti automaatselt inglise keelest. Kas see tundub sulle hea? Palun aita meid hÃ¤Ã¤letades!",
        waitLoading: "Palun <span class=lightYellow>OOTA</span> selle mÃ¤ngu laadimist ... see on seda vÃ¤Ã¤rt!",
        surveySound: "Palun aita! Kuidas sa hindaksid selle mÃ¤ngu heli? NÃ¤iteks, kui seal on muusika, kas see sulle meeldib?",
        touchDesktopWarning: "MÃ¤rkus: See mÃ¤ng on mÃµeldud tÃ¶Ã¶tamiseks klaviatuuri ja hiirega arvutites. Tundub, et sa kasutad mobiilseadet. Puuduta <span class=orange>siin</span>, et mÃ¤ngida sellel saidil teist suurepÃ¤rast mÃ¤ngu.",
    },
    fa: {
        thankyou: "Ù…ØªØ´Ú©Ø±Ù…!",
        oldGame: "Ø§ÛŒÙ† ÛŒÚ© Ø¨Ø§Ø²ÛŒ Ù‚Ø¯ÛŒÙ…ÛŒ Ùˆ Ø§Ø±Ø²Ø´Ù…Ù†Ø¯ Ø§Ø³Øª Ú©Ù‡ Ø¨Ø±Ø§ÛŒ Ø²Ù†Ø¯Ù‡ Ù†Ú¯Ù‡ Ø¯Ø§Ø´ØªÙ† Ø®Ø§Ø·Ø±Ø§Øª Ø¯Ø± Ø¯Ø³ØªØ±Ø³ Ù‚Ø±Ø§Ø± Ø¯Ø§Ø¯Ù‡â€ŒØ§ÛŒÙ…. Ù‡ÛŒÚ† ØªØ¨Ù„ÛŒØºÛŒ ÙˆØ¬ÙˆØ¯ Ù†Ø¯Ø§Ø±Ø¯. Ù„Ø°Øª Ø¨Ø¨Ø±ÛŒØ¯!",
        helpWithTranslation: "Ø¢ÛŒØ§ Ø´Ù…Ø§ ÙØ§Ø±Ø³ÛŒ ØµØ­Ø¨Øª Ù…ÛŒâ€ŒÚ©Ù†ÛŒØ¯ØŸ ØªÙˆØ¶ÛŒØ­Ø§Øª Ø¨Ø§Ø²ÛŒ Ø¯Ø± Ø¨Ø§Ù„Ø§ Ø¨Ù‡ Ø·ÙˆØ± Ø®ÙˆØ¯Ú©Ø§Ø± Ø§Ø² Ø§Ù†Ú¯Ù„ÛŒØ³ÛŒ ØªØ±Ø¬Ù…Ù‡ Ø´Ø¯Ù‡ Ø§Ø³Øª. Ø¢ÛŒØ§ Ø¨Ù‡ Ù†Ø¸Ø± Ø´Ù…Ø§ Ø®ÙˆØ¨ Ù…ÛŒâ€ŒØ±Ø³Ø¯ØŸ Ù„Ø·ÙØ§Ù‹ Ø¨Ø§ Ø±Ø§ÛŒ Ø¯Ø§Ø¯Ù† Ø¨Ù‡ Ù…Ø§ Ú©Ù…Ú© Ú©Ù†ÛŒØ¯!",
        waitLoading: "Ù„Ø·ÙØ§Ù‹ <span class=lightYellow>ØµØ¨Ø± Ú©Ù†ÛŒØ¯</span> ØªØ§ Ø§ÛŒÙ† Ø¨Ø§Ø²ÛŒ Ø¨Ø§Ø±Ú¯ÛŒØ±ÛŒ Ø´ÙˆØ¯ ... Ø§Ø±Ø²Ø´Ø´ Ø±Ø§ Ø¯Ø§Ø±Ø¯!",
        surveySound: "Ù„Ø·ÙØ§Ù‹ Ú©Ù…Ú© Ú©Ù†ÛŒØ¯! ØµØ¯Ø§Ú¯Ø°Ø§Ø±ÛŒ Ø§ÛŒÙ† Ø¨Ø§Ø²ÛŒ Ø±Ø§ Ú†Ú¯ÙˆÙ†Ù‡ Ø§Ø±Ø²ÛŒØ§Ø¨ÛŒ Ù…ÛŒâ€ŒÚ©Ù†ÛŒØ¯ØŸ Ø¨Ù‡ Ø¹Ù†ÙˆØ§Ù† Ù…Ø«Ø§Ù„ØŒ Ø§Ú¯Ø± Ù…ÙˆØ³ÛŒÙ‚ÛŒ ÙˆØ¬ÙˆØ¯ Ø¯Ø§Ø±Ø¯ØŒ Ø¢ÛŒØ§ Ø¢Ù† Ø±Ø§ Ø¯ÙˆØ³Øª Ø¯Ø§Ø±ÛŒØ¯ØŸ",
        touchDesktopWarning: "ØªÙˆØ¬Ù‡: Ø§ÛŒÙ† Ø¨Ø§Ø²ÛŒ Ø¨Ø±Ø§ÛŒ Ú©Ø§Ø± Ø¨Ø± Ø±ÙˆÛŒ Ø±Ø§ÛŒØ§Ù†Ù‡â€ŒÙ‡Ø§ÛŒ Ø¯Ø§Ø±Ø§ÛŒ ØµÙØ­Ù‡â€ŒÚ©Ù„ÛŒØ¯ Ùˆ Ù…Ø§ÙˆØ³ Ø·Ø±Ø§Ø­ÛŒ Ø´Ø¯Ù‡ Ø§Ø³Øª. Ø¨Ù‡ Ù†Ø¸Ø± Ù…ÛŒâ€ŒØ±Ø³Ø¯ Ú©Ù‡ Ø´Ù…Ø§ Ø§Ø² ÛŒÚ© Ø¯Ø³ØªÚ¯Ø§Ù‡ ØªÙ„ÙÙ† Ù‡Ù…Ø±Ø§Ù‡ Ø§Ø³ØªÙØ§Ø¯Ù‡ Ù…ÛŒâ€ŒÚ©Ù†ÛŒØ¯. Ø¨Ø±Ø§ÛŒ Ø§Ù†Ø¬Ø§Ù… ÛŒÚ© Ø¨Ø§Ø²ÛŒ Ø¹Ø§Ù„ÛŒ Ø¯ÛŒÚ¯Ø± Ø¯Ø± Ø§ÛŒÙ† Ø³Ø§ÛŒØªØŒ <span class=orange>Ø§ÛŒÙ†Ø¬Ø§</span> Ø¶Ø±Ø¨Ù‡ Ø¨Ø²Ù†ÛŒØ¯.",
    },
    fi: {
        thankyou: "Kiitos!",
        oldGame: "TÃ¤mÃ¤ on arvostettu vanha peli, jonka tarjoamme muistojen elÃ¤vÃ¤nÃ¤ pitÃ¤miseksi. SiinÃ¤ ei ole mainoksia. Nauti!",
        helpWithTranslation: "Puhutko suomea? YllÃ¤ oleva pelin kuvaus on kÃ¤Ã¤nnetty automaattisesti englannista. Vaikuttaako se hyvÃ¤ltÃ¤? Auta meitÃ¤ Ã¤Ã¤nestÃ¤mÃ¤llÃ¤!",
        waitLoading: "Ole hyvÃ¤ ja <span class=lightYellow>ODOTA</span> tÃ¤mÃ¤n pelin latautumista... se on sen arvoista!",
        surveySound: "Ole hyvÃ¤ ja auta! Miten arvioisit tÃ¤mÃ¤n pelin Ã¤Ã¤ntÃ¤? Esimerkiksi, jos siinÃ¤ on musiikkia, pidÃ¤tkÃ¶ siitÃ¤?",
        touchDesktopWarning: "Huomaa: TÃ¤mÃ¤ peli on suunniteltu toimimaan tietokoneilla, joissa on nÃ¤ppÃ¤imistÃ¶ ja hiiri. Vaikuttaa siltÃ¤, ettÃ¤ kÃ¤ytÃ¤t mobiililaitetta. Napauta <span class=orange>tÃ¤stÃ¤</span> pelataksesi toista mahtavaa peliÃ¤ tÃ¤llÃ¤ sivustolla.",
    },
    fr: {
        thankyou: "Merci !",
        oldGame: "Ceci est un vieux jeu prÃ©cieux que nous mettons Ã  disposition pour garder les souvenirs vivants. Il n'y a pas de publicitÃ©s. Profitez-en !",
        helpWithTranslation: "Parlez-vous franÃ§ais ? La description du jeu ci-dessus a Ã©tÃ© traduite automatiquement de l'anglais. Vous semble-t-elle correcte ? Aidez-nous en votant !",
        waitLoading: "Veuillez <span class=lightYellow>ATTENDRE</span> le chargement de ce jeu... Ã§a en vaut la peine !",
        surveySound: "Aidez-nous s'il vous plaÃ®t ! Comment Ã©valueriez-vous le son de ce jeu ? Par exemple, s'il y a de la musique, l'aimez-vous ?",
        touchDesktopWarning: "Remarque : Ce jeu est conÃ§u pour fonctionner sur des ordinateurs avec un clavier et une souris. Il semble que vous utilisiez un appareil mobile. Appuyez <span class=orange>ici</span> pour jouer Ã  un autre excellent jeu sur ce site.",
    },
    he: {
        thankyou: "!×ª×•×“×”",
        oldGame: "×–×”×• ×ž×©×—×§ ×™×©×Ÿ ×•×ž×•×¢×¨×š ×©×× ×• ×ž×¦×™×¢×™× ×›×“×™ ×œ×©×ž×•×¨ ×¢×œ ×”×–×™×›×¨×•× ×•×ª ×‘×—×™×™×. ××™×Ÿ ×¤×¨×¡×•×ž×•×ª. ×ª×”× ×•!",
        helpWithTranslation: "×”×× ××ª×” ×“×•×‘×¨ ×¢×‘×¨×™×ª? ×ª×™××•×¨ ×”×ž×©×—×§ ×œ×ž×¢×œ×” ×ª×•×¨×’× ××•×˜×•×ž×˜×™×ª ×ž×× ×’×œ×™×ª. ×”×× ×–×” × ×¨××” ×œ×š ×˜×•×‘? ×× × ×¢×–×•×¨ ×œ× ×• ×¢×œ ×™×“×™ ×”×¦×‘×¢×”!",
        waitLoading: "×× × <span class=lightYellow>×”×ž×ª×Ÿ</span> ×©×”×ž×©×—×§ ×”×–×” ×™×™×˜×¢×Ÿ... ×–×” ×‘×”×—×œ×˜ ×©×•×•×” ××ª ×–×”!",
        surveySound: "!×× × ×¢×–×•×¨! ××™×š ×”×™×™×ª ×ž×“×¨×’ ××ª ×”×¡××•× ×“ ×‘×ž×©×—×§ ×”×–×”? ×œ×“×•×’×ž×”, ×× ×™×© ×ž×•×–×™×§×”, ×”×× ××ª×” ××•×”×‘ ××•×ª×”?",
        touchDesktopWarning: "×©×™× ×œ×‘: ×ž×©×—×§ ×–×” ×ž×™×•×¢×“ ×œ×¢×‘×•×“×” ×¢×œ ×ž×—×©×‘×™× ×¢× ×ž×§×œ×“×ª ×•×¢×›×‘×¨. × ×¨××” ×©××ª×” ×ž×©×ª×ž×© ×‘×ž×›×©×™×¨ × ×™×™×“. ×”×§×© <span class=orange>×›××Ÿ</span> ×›×“×™ ×œ×©×—×§ ×‘×ž×©×—×§ × ×”×“×¨ ××—×¨ ×‘××ª×¨ ×–×”.",
    },
    hi: {
        thankyou: "à¤§à¤¨à¥à¤¯à¤µà¤¾à¤¦!",
        oldGame: "à¤¯à¤¹ à¤à¤• à¤…à¤¨à¤®à¥‹à¤² à¤ªà¥à¤°à¤¾à¤¨à¤¾ à¤—à¥‡à¤® à¤¹à¥ˆ à¤œà¤¿à¤¸à¥‡ à¤¹à¤® à¤¯à¤¾à¤¦à¥‹à¤‚ à¤•à¥‹ à¤œà¥€à¤µà¤¿à¤¤ à¤°à¤–à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤‰à¤ªà¤²à¤¬à¥à¤§ à¤•à¤°à¤¾ à¤°à¤¹à¥‡ à¤¹à¥ˆà¤‚à¥¤ à¤‡à¤¸à¤®à¥‡à¤‚ à¤•à¥‹à¤ˆ à¤µà¤¿à¤œà¥à¤žà¤¾à¤ªà¤¨ à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆà¤‚à¥¤ à¤†à¤¨à¤‚à¤¦ à¤²à¥‡à¤‚!",
        helpWithTranslation: "à¤•à¥à¤¯à¤¾ à¤†à¤ª à¤¹à¤¿à¤‚à¤¦à¥€ à¤¬à¥‹à¤²à¤¤à¥‡ à¤¹à¥ˆà¤‚? à¤Šà¤ªà¤° à¤¦à¤¿à¤ à¤—à¤ à¤—à¥‡à¤® à¤•à¤¾ à¤µà¤¿à¤µà¤°à¤£ à¤…à¤‚à¤—à¥à¤°à¥‡à¤œà¥€ à¤¸à¥‡ à¤¸à¥à¤µà¤šà¤¾à¤²à¤¿à¤¤ à¤°à¥‚à¤ª à¤¸à¥‡ à¤…à¤¨à¥à¤µà¤¾à¤¦à¤¿à¤¤ à¤•à¤¿à¤¯à¤¾ à¤—à¤¯à¤¾ à¤¥à¤¾à¥¤ à¤•à¥à¤¯à¤¾ à¤¯à¤¹ à¤†à¤ªà¤•à¥‹ à¤…à¤šà¥à¤›à¤¾ à¤²à¤—à¤¤à¤¾ à¤¹à¥ˆ? à¤•à¥ƒà¤ªà¤¯à¤¾ à¤µà¥‹à¤Ÿ à¤•à¤°à¤•à¥‡ à¤¹à¤®à¤¾à¤°à¥€ à¤®à¤¦à¤¦ à¤•à¤°à¥‡à¤‚!",
        waitLoading: "à¤•à¥ƒà¤ªà¤¯à¤¾ à¤‡à¤¸ à¤—à¥‡à¤® à¤•à¥‡ à¤²à¥‹à¤¡ à¤¹à¥‹à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ <span class=lightYellow>à¤ªà¥à¤°à¤¤à¥€à¤•à¥à¤·à¤¾</span> à¤•à¤°à¥‡à¤‚... à¤¯à¤¹ à¤‡à¤¸à¤•à¥‡ à¤²à¤¾à¤¯à¤• à¤¹à¥ˆ!",
        surveySound: "à¤•à¥ƒà¤ªà¤¯à¤¾ à¤®à¤¦à¤¦ à¤•à¤°à¥‡à¤‚! à¤†à¤ª à¤‡à¤¸ à¤—à¥‡à¤® à¤®à¥‡à¤‚ à¤§à¥à¤µà¤¨à¤¿ à¤•à¥‹ à¤•à¥ˆà¤¸à¥‡ à¤°à¥‡à¤Ÿ à¤•à¤°à¥‡à¤‚à¤—à¥‡? à¤‰à¤¦à¤¾à¤¹à¤°à¤£ à¤•à¥‡ à¤²à¤¿à¤, à¤¯à¤¦à¤¿ à¤¸à¤‚à¤—à¥€à¤¤ à¤¹à¥ˆ, à¤¤à¥‹ à¤•à¥à¤¯à¤¾ à¤†à¤ªà¤•à¥‹ à¤¯à¤¹ à¤ªà¤¸à¤‚à¤¦ à¤¹à¥ˆ?",
        touchDesktopWarning: "à¤§à¥à¤¯à¤¾à¤¨ à¤¦à¥‡à¤‚: à¤¯à¤¹ à¤—à¥‡à¤® à¤•à¥€à¤¬à¥‹à¤°à¥à¤¡ à¤”à¤° à¤®à¤¾à¤‰à¤¸ à¤µà¤¾à¤²à¥‡ à¤•à¤‚à¤ªà¥à¤¯à¥‚à¤Ÿà¤°à¥‹à¤‚ à¤ªà¤° à¤•à¤¾à¤® à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤¡à¤¿à¤œà¤¼à¤¾à¤‡à¤¨ à¤•à¤¿à¤¯à¤¾ à¤—à¤¯à¤¾ à¤¹à¥ˆà¥¤ à¤à¤¸à¤¾ à¤²à¤—à¤¤à¤¾ à¤¹à¥ˆ à¤•à¤¿ à¤†à¤ª à¤à¤• à¤®à¥‹à¤¬à¤¾à¤‡à¤² à¤¡à¤¿à¤µà¤¾à¤‡à¤¸ à¤•à¤¾ à¤‰à¤ªà¤¯à¥‹à¤— à¤•à¤° à¤°à¤¹à¥‡ à¤¹à¥ˆà¤‚à¥¤ à¤‡à¤¸ à¤¸à¤¾à¤‡à¤Ÿ à¤ªà¤° à¤à¤• à¤”à¤° à¤¶à¤¾à¤¨à¤¦à¤¾à¤° à¤—à¥‡à¤® à¤–à¥‡à¤²à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ <span class=orange>à¤¯à¤¹à¤¾à¤‚</span> à¤Ÿà¥ˆà¤ª à¤•à¤°à¥‡à¤‚à¥¤",
    },
    hr: {
        thankyou: "Hvala vam!",
        oldGame: "Ovo je dragocjena stara igra koju stavljamo na raspolaganje kako bismo saÄuvali uspomene. Nema oglasa. UÅ¾ivajte!",
        helpWithTranslation: "Govorite li hrvatski? Gornji opis igre automatski je preveden s engleskog. ÄŒini li vam se dobrim? Molimo vas da nam pomognete glasovanjem!",
        waitLoading: "Molimo <span class=lightYellow>PRIÄŒEKAJTE</span> da se ova igra uÄita... itekako se isplati!",
        surveySound: "Molimo vas pomozite! Kako biste ocijenili zvuk u ovoj igri? Na primjer, ako ima glazbe, sviÄ‘a li vam se?",
        touchDesktopWarning: "Obavijest: Ova je igra dizajnirana za rad na raÄunalima s tipkovnicom i miÅ¡em. ÄŒini se da koristite mobilni ureÄ‘aj. Dodirnite <span class=orange>ovdje</span> da biste zaigrali drugu sjajnu igru na ovoj web stranici.",
    },
    hu: {
        thankyou: "KÃ¶szÃ¶nÃ¶m!",
        oldGame: "Ez egy becses rÃ©gi jÃ¡tÃ©k, amelyet azÃ©rt teszÃ¼nk elÃ©rhetÅ‘vÃ©, hogy megÅ‘rizzÃ¼k az emlÃ©keket. Nincsenek hirdetÃ©sek. JÃ³ szÃ³rakozÃ¡st!",
        helpWithTranslation: "BeszÃ©l magyarul? A fenti jÃ¡tÃ©kleÃ­rÃ¡st automatikusan fordÃ­tottÃ¡k angolrÃ³l. JÃ³nak tÅ±nik Ã–nnek? KÃ©rjÃ¼k, segÃ­tsen nekÃ¼nk szavazÃ¡ssal!",
        waitLoading: "KÃ©rjÃ¼k, <span class=lightYellow>VÃRJON</span>, amÃ­g ez a jÃ¡tÃ©k betÃ¶ltÅ‘dik... nagyon megÃ©ri!",
        surveySound: "KÃ©rjÃ¼k, segÃ­tsen! Hogyan Ã©rtÃ©kelnÃ© a hangot ebben a jÃ¡tÃ©kban? PÃ©ldÃ¡ul, ha van zene, tetszik Ã–nnek?",
        touchDesktopWarning: "Figyelem: Ezt a jÃ¡tÃ©kot billentyÅ±zettel Ã©s egÃ©rrel rendelkezÅ‘ szÃ¡mÃ­tÃ³gÃ©peken valÃ³ hasznÃ¡latra terveztÃ©k. Ãšgy tÅ±nik, hogy Ã–n mobil eszkÃ¶zt hasznÃ¡l. Koppintson <span class=orange>ide</span> egy mÃ¡sik nagyszerÅ± jÃ¡tÃ©k lejÃ¡tszÃ¡sÃ¡hoz ezen az oldalon.",
    },
    hy: {
        thankyou: "Õ‡Õ¶Õ¸Ö€Õ°Õ¡Õ¯Õ¡Õ¬Õ¸Ö‚Õ©ÕµÕ¸Ö‚Õ¶!",
        oldGame: "ÕÕ¡ Õ°Õ«Õ¶, Õ£Õ¶Õ¡Õ°Õ¡Õ¿Õ¾Õ¡Õ® Õ­Õ¡Õ² Õ§, Õ¸Ö€Õ¨ Õ´Õ¥Õ¶Ö„ Õ°Õ¡Õ½Õ¡Õ¶Õ¥Õ¬Õ« Õ¥Õ¶Ö„ Õ¤Õ¡Ö€Õ±Õ¶Õ¸Ö‚Õ´ Õ°Õ«Õ·Õ¸Õ²Õ¸Ö‚Õ©ÕµÕ¸Ö‚Õ¶Õ¶Õ¥Ö€Õ¨ Õ¯Õ¥Õ¶Õ¤Õ¡Õ¶Õ« ÕºÕ¡Õ°Õ¥Õ¬Õ¸Ö‚ Õ°Õ¡Õ´Õ¡Ö€Ö‰ Ô³Õ¸Õ¾Õ¡Õ¦Õ¤Õ¶Õ¥Ö€ Õ¹Õ¯Õ¡Õ¶Ö‰ ÕŽÕ¡ÕµÕ¥Õ¬Õ¥Ö„!",
        helpWithTranslation: "Ô´Õ¸Ö‚Ö„ Õ­Õ¸Õ½Õ¸ÕžÖ‚Õ´ Õ¥Ö„ Õ°Õ¡ÕµÕ¥Ö€Õ¥Õ¶Ö‰ ÕŽÕ¥Ö€Ö‡Õ« Õ­Õ¡Õ²Õ« Õ¶Õ¯Õ¡Ö€Õ¡Õ£Ö€Õ¸Ö‚Õ©ÕµÕ¸Ö‚Õ¶Õ¨ Õ¡Õ¾Õ¿Õ¸Õ´Õ¡Õ¿ Õ¯Õ¥Ö€ÕºÕ¸Õ¾ Õ©Õ¡Ö€Õ£Õ´Õ¡Õ¶Õ¾Õ¥Õ¬ Õ§ Õ¡Õ¶Õ£Õ¬Õ¥Ö€Õ¥Õ¶Õ«ÖÖ‰ Ô±ÕµÕ¶ Õ¬Õ¡Õ¾ Õ¿ÕºÕ¡Õ¾Õ¸Ö€Õ¸Ö‚Õ©ÕµÕ¸ÕžÖ‚Õ¶ Õ§ Õ©Õ¸Õ²Õ¶Õ¸Ö‚Õ´ Õ±Õ¥Õ¦ Õ¾Ö€Õ¡Ö‰ Ô½Õ¶Õ¤Ö€Õ¸Ö‚Õ´ Õ¥Õ¶Ö„ Ö…Õ£Õ¶Õ¥Õ¬ Õ´Õ¥Õ¦ Ö„Õ¾Õ¥Õ¡Ö€Õ¯Õ¥Õ¬Õ¸Õ¾:",
        waitLoading: "Ô½Õ¶Õ¤Ö€Õ¸Ö‚Õ´ Õ¥Õ¶Ö„ <span class=lightYellow>ÕÕŠÔ±ÕÔµÕ”</span> Õ¡ÕµÕ½ Õ­Õ¡Õ²Õ« Õ¢Õ¥Õ¼Õ¶Õ¡Õ¾Õ¸Ö€Õ´Õ¡Õ¶Õ¨... Õ¡ÕµÕ¶ Õ¬Õ«Õ¸Õ¾Õ«Õ¶ Õ¡Ö€ÕªÕ¥ Õ¡ÕµÕ¶!",
        surveySound: "Ô½Õ¶Õ¤Ö€Õ¸Ö‚Õ´ Õ¥Õ¶Ö„ Ö…Õ£Õ¶Õ¥Ö„Ö‰ Ô»Õ¶Õ¹ÕºÕ¥ÕžÕ½ Õ¯Õ£Õ¶Õ¡Õ°Õ¡Õ¿Õ¥Ö„ Õ¡ÕµÕ½ Õ­Õ¡Õ²Õ« Õ±Õ¡ÕµÕ¶Õ¨Ö‰ Õ•Ö€Õ«Õ¶Õ¡Õ¯Õ Õ¥Õ©Õ¥ Õ¥Ö€Õ¡ÕªÕ·Õ¿Õ¸Ö‚Õ©ÕµÕ¸Ö‚Õ¶ Õ¯Õ¡, Õ¡ÕµÕ¶ Õ±Õ¥Õ¦ Õ¤Õ¸Ö‚Ö€ Õ£Õ¡ÕžÕ¬Õ«Õ½ Õ§:",
        touchDesktopWarning: "Ô¾Õ¡Õ¶Õ¸Ö‚ÖÕ¸Ö‚Õ´. Ô±ÕµÕ½ Õ­Õ¡Õ²Õ¨ Õ¶Õ¡Õ­Õ¡Õ¿Õ¥Õ½Õ¾Õ¡Õ® Õ§ Õ½Õ¿Õ¥Õ²Õ¶Õ¡Õ·Õ¡Ö€Õ¸Õ¾ Ö‡ Õ´Õ¯Õ¶Õ«Õ¯Õ¸Õ¾ Õ°Õ¡Õ´Õ¡Õ¯Õ¡Ö€Õ£Õ«Õ¹Õ¶Õ¥Ö€Õ« Õ¾Ö€Õ¡ Õ¡Õ·Õ­Õ¡Õ¿Õ¥Õ¬Õ¸Ö‚ Õ°Õ¡Õ´Õ¡Ö€Ö‰ Ô¹Õ¾Õ¸Ö‚Õ´ Õ§, Õ©Õ¥ Õ¤Õ¸Ö‚Ö„ Ö…Õ£Õ¿Õ¡Õ£Õ¸Ö€Õ®Õ¸Ö‚Õ´ Õ¥Ö„ Õ·Õ¡Ö€ÕªÕ¡Õ¯Õ¡Õ¶ Õ½Õ¡Ö€Ö„Ö‰ ÕÕ¥Õ²Õ´Õ¥Ö„ <span class=orange>Õ¡ÕµÕ½Õ¿Õ¥Õ²</span> Õ¡ÕµÕ½ Õ¯Õ¡ÕµÖ„Õ¸Ö‚Õ´ Õ´Õ¥Õ¯ Õ¡ÕµÕ¬ Õ°Õ«Õ¡Õ¶Õ¡Õ¬Õ« Õ­Õ¡Õ² Õ­Õ¡Õ²Õ¡Õ¬Õ¸Ö‚ Õ°Õ¡Õ´Õ¡Ö€Ö‰",
    },
    id: {
        thankyou: "Terima kasih!",
        oldGame: "Ini adalah game lama berharga yang kami sediakan untuk menjaga kenangan tetap hidup. Tidak ada iklan. Selamat menikmati!",
        helpWithTranslation: "Apakah Anda berbicara bahasa Indonesia? Deskripsi game di atas diterjemahkan secara otomatis dari bahasa Inggris. Apakah menurut Anda bagus? Mohon bantu kami dengan memberikan suara!",
        waitLoading: "Harap <span class=lightYellow>TUNGGU</span> game ini dimuat ... ini sangat berharga!",
        surveySound: "Tolong bantu! Bagaimana Anda menilai suara dalam game ini? Misalnya, jika ada musik, apakah Anda menyukainya?",
        touchDesktopWarning: "Pemberitahuan: Game ini dirancang untuk berfungsi di komputer dengan keyboard dan mouse. Sepertinya Anda menggunakan perangkat seluler. Ketuk <span class=orange>di sini</span> untuk memainkan game hebat lainnya di situs ini.",
    },
    it: {
        thankyou: "Grazie!",
        oldGame: "Questo Ã¨ un vecchio gioco prezioso che mettiamo a disposizione per mantenere vivi i ricordi. Non ci sono pubblicitÃ . Divertiti!",
        helpWithTranslation: "Parli italiano? La descrizione del gioco qui sopra Ã¨ stata tradotta automaticamente dall'inglese. Ti sembra buona? Aiutaci votando!",
        waitLoading: "Per favore <span class=lightYellow>ATTENDI</span> che questo gioco si carichi... ne vale la pena!",
        surveySound: "Per favore, aiutaci! Come valuteresti il suono in questo gioco? Ad esempio, se c'Ã¨ musica, ti piace?",
        touchDesktopWarning: "Avviso: Questo gioco Ã¨ progettato per funzionare su computer con tastiera e mouse. Sembra che tu stia usando un dispositivo mobile. Tocca <span class=orange>qui</span> per giocare a un altro fantastico gioco su questo sito.",
    },
    ja: {
        thankyou: "ã‚ã‚ŠãŒã¨ã†ã”ã–ã„ã¾ã™ï¼",
        oldGame: "ã“ã‚Œã¯æ€ã„å‡ºã‚’ç”Ÿãç¶šã‘ã‚‹ãŸã‚ã«æä¾›ã—ã¦ã„ã‚‹ã€å¤§åˆ‡ã«ã•ã‚Œã¦ããŸå¤ã„ã‚²ãƒ¼ãƒ ã§ã™ã€‚åºƒå‘Šã¯ã‚ã‚Šã¾ã›ã‚“ã€‚ãŠæ¥½ã—ã¿ãã ã•ã„ï¼",
        helpWithTranslation: "æ—¥æœ¬èªžã‚’è©±ã›ã¾ã™ã‹ï¼Ÿä¸Šè¨˜ã®ã‚²ãƒ¼ãƒ ã®èª¬æ˜Žã¯è‹±èªžã‹ã‚‰è‡ªå‹•çš„ã«ç¿»è¨³ã•ã‚Œã¾ã—ãŸã€‚è‰¯ã„ã¨æ€ã‚ã‚Œã¾ã™ã‹ï¼ŸæŠ•ç¥¨ã—ã¦ç§ãŸã¡ã‚’åŠ©ã‘ã¦ãã ã•ã„ï¼",
        waitLoading: "ã“ã®ã‚²ãƒ¼ãƒ ãŒãƒ­ãƒ¼ãƒ‰ã•ã‚Œã‚‹ã¾ã§<span class=lightYellow>ãŠå¾…ã¡ãã ã•ã„</span>â€¦ãã£ã¨ãã‚Œã ã‘ã®ä¾¡å€¤ã¯ã‚ã‚Šã¾ã™ï¼",
        surveySound: "ã”å”åŠ›ãã ã•ã„ï¼ã“ã®ã‚²ãƒ¼ãƒ ã®ã‚µã‚¦ãƒ³ãƒ‰ã‚’ã©ã®ã‚ˆã†ã«è©•ä¾¡ã—ã¾ã™ã‹ï¼ŸãŸã¨ãˆã°ã€éŸ³æ¥½ãŒã‚ã‚‹å ´åˆã€ãã‚Œã¯å¥½ãã§ã™ã‹ï¼Ÿ",
        touchDesktopWarning: "æ³¨æ„ï¼šã“ã®ã‚²ãƒ¼ãƒ ã¯ã‚­ãƒ¼ãƒœãƒ¼ãƒ‰ã¨ãƒžã‚¦ã‚¹ã‚’å‚™ãˆãŸã‚³ãƒ³ãƒ”ãƒ¥ãƒ¼ã‚¿ãƒ¼ã§å‹•ä½œã™ã‚‹ã‚ˆã†ã«è¨­è¨ˆã•ã‚Œã¦ã„ã¾ã™ã€‚ãƒ¢ãƒã‚¤ãƒ«ãƒ‡ãƒã‚¤ã‚¹ã‚’ä½¿ç”¨ã—ã¦ã„ã‚‹ã‚ˆã†ã§ã™ã€‚ã“ã®ã‚µã‚¤ãƒˆã§åˆ¥ã®ç´ æ™´ã‚‰ã—ã„ã‚²ãƒ¼ãƒ ã‚’ãƒ—ãƒ¬ã‚¤ã™ã‚‹ã«ã¯ã€<span class=orange>ã“ã“</span>ã‚’ã‚¿ãƒƒãƒ—ã—ã¦ãã ã•ã„ã€‚",
    },
    ka: {
        thankyou: "áƒ’áƒ›áƒáƒ“áƒšáƒáƒ‘áƒ—!",
        oldGame: "áƒ”áƒ¡ áƒáƒ áƒ˜áƒ¡ áƒ«áƒ•áƒ˜áƒ áƒ¤áƒáƒ¡áƒ˜ áƒ«áƒ•áƒ”áƒšáƒ˜ áƒ—áƒáƒ›áƒáƒ¨áƒ˜, áƒ áƒáƒ›áƒ”áƒšáƒ¡áƒáƒª áƒ®áƒ”áƒšáƒ›áƒ˜áƒ¡áƒáƒ¬áƒ•áƒ“áƒáƒ›áƒ¡ áƒ•áƒ®áƒ“áƒ˜áƒ— áƒ›áƒáƒ’áƒáƒœáƒ”áƒ‘áƒ”áƒ‘áƒ˜áƒ¡ áƒ¨áƒ”áƒ¡áƒáƒœáƒáƒ áƒ©áƒ£áƒœáƒ”áƒ‘áƒšáƒáƒ“. áƒ áƒ”áƒ™áƒšáƒáƒ›áƒ”áƒ‘áƒ˜ áƒáƒ  áƒáƒ áƒ˜áƒ¡. áƒ˜áƒ¡áƒ˜áƒáƒ›áƒáƒ•áƒœáƒ”áƒ—!",
        helpWithTranslation: "áƒšáƒáƒžáƒáƒ áƒáƒ™áƒáƒ‘áƒ— áƒ¥áƒáƒ áƒ—áƒ£áƒšáƒáƒ“? áƒ–áƒ”áƒ›áƒáƒ— áƒ›áƒáƒªáƒ”áƒ›áƒ£áƒšáƒ˜ áƒ—áƒáƒ›áƒáƒ¨áƒ˜áƒ¡ áƒáƒ¦áƒ¬áƒ”áƒ áƒ áƒáƒ•áƒ¢áƒáƒ›áƒáƒ¢áƒ£áƒ áƒáƒ“ áƒ˜áƒ—áƒáƒ áƒ’áƒ›áƒœáƒ áƒ˜áƒœáƒ’áƒšáƒ˜áƒ¡áƒ£áƒ áƒ˜áƒ“áƒáƒœ. áƒ›áƒáƒ’áƒ¬áƒáƒœáƒ—? áƒ’áƒ—áƒ®áƒáƒ•áƒ—, áƒ“áƒáƒ’áƒ•áƒ”áƒ®áƒ›áƒáƒ áƒáƒ— áƒ®áƒ›áƒ˜áƒ¡ áƒ›áƒ˜áƒªáƒ”áƒ›áƒ˜áƒ—!",
        waitLoading: "áƒ’áƒ—áƒ®áƒáƒ•áƒ—, <span class=lightYellow>áƒ“áƒáƒ”áƒšáƒáƒ“áƒáƒ—</span> áƒáƒ› áƒ—áƒáƒ›áƒáƒ¨áƒ˜áƒ¡ áƒ©áƒáƒ¢áƒ•áƒ˜áƒ áƒ—áƒ•áƒáƒ¡... áƒ”áƒ¡ áƒœáƒáƒ›áƒ“áƒ•áƒ˜áƒšáƒáƒ“ áƒ¦áƒ˜áƒ áƒ¡!",
        surveySound: "áƒ’áƒ—áƒ®áƒáƒ•áƒ— áƒ“áƒáƒ®áƒ›áƒáƒ áƒ”áƒ‘áƒ! áƒ áƒáƒ’áƒáƒ  áƒ¨áƒ”áƒáƒ¤áƒáƒ¡áƒ”áƒ‘áƒ“áƒ˜áƒ— áƒáƒ› áƒ—áƒáƒ›áƒáƒ¨áƒ˜áƒ¡ áƒ®áƒ›áƒáƒ¡? áƒ›áƒáƒ’áƒáƒšáƒ˜áƒ—áƒáƒ“, áƒ—áƒ£ áƒáƒ áƒ˜áƒ¡ áƒ›áƒ£áƒ¡áƒ˜áƒ™áƒ, áƒ›áƒáƒ’áƒ¬áƒáƒœáƒ— áƒ˜áƒ¡?",
        touchDesktopWarning: "áƒ¨áƒ”áƒœáƒ˜áƒ¨áƒ•áƒœáƒ: áƒ”áƒ¡ áƒ—áƒáƒ›áƒáƒ¨áƒ˜ áƒ¨áƒ”áƒ¥áƒ›áƒœáƒ˜áƒšáƒ˜áƒ áƒ™áƒšáƒáƒ•áƒ˜áƒáƒ¢áƒ£áƒ áƒ˜áƒ—áƒ áƒ“áƒ áƒ›áƒáƒ£áƒ¡áƒ˜áƒ— áƒáƒ¦áƒ­áƒ£áƒ áƒ•áƒ˜áƒš áƒ™áƒáƒ›áƒžáƒ˜áƒ£áƒ¢áƒ”áƒ áƒ”áƒ‘áƒ–áƒ” áƒ¡áƒáƒ›áƒ£áƒ¨áƒáƒáƒ“. áƒ áƒáƒ’áƒáƒ áƒª áƒ©áƒáƒœáƒ¡, áƒ—áƒ¥áƒ•áƒ”áƒœ áƒ˜áƒ§áƒ”áƒœáƒ”áƒ‘áƒ— áƒ›áƒáƒ‘áƒ˜áƒšáƒ£áƒ  áƒ›áƒáƒ¬áƒ§áƒáƒ‘áƒ˜áƒšáƒáƒ‘áƒáƒ¡. áƒ“áƒáƒáƒ­áƒ˜áƒ áƒ”áƒ— <span class=orange>áƒáƒ¥</span> áƒáƒ› áƒ¡áƒáƒ˜áƒ¢áƒ–áƒ” áƒ¡áƒ®áƒ•áƒ áƒ¨áƒ”áƒ¡áƒáƒœáƒ˜áƒ¨áƒœáƒáƒ•áƒ˜ áƒ—áƒáƒ›áƒáƒ¨áƒ˜áƒ¡ áƒ¡áƒáƒ—áƒáƒ›áƒáƒ¨áƒáƒ“.",
    },
    ko: {
        thankyou: "ê°ì‚¬í•©ë‹ˆë‹¤!",
        oldGame: "ì´ê²ƒì€ ì†Œì¤‘í•œ ì¶”ì–µì„ ê°„ì§í•˜ê¸° ìœ„í•´ ì œê³µë˜ëŠ” ì˜¤ëž˜ëœ ê²Œìž„ìž…ë‹ˆë‹¤. ê´‘ê³ ëŠ” ì—†ìŠµë‹ˆë‹¤. ì¦ê¸°ì„¸ìš”!",
        helpWithTranslation: "í•œêµ­ì–´ë¥¼ í•  ì¤„ ì•„ì„¸ìš”? ìœ„ì˜ ê²Œìž„ ì„¤ëª…ì€ ì˜ì–´ì—ì„œ ìžë™ìœ¼ë¡œ ë²ˆì—­ë˜ì—ˆìŠµë‹ˆë‹¤. ë³´ê¸°ì— ê´œì°®ìŠµë‹ˆê¹Œ? íˆ¬í‘œí•˜ì—¬ ì €í¬ë¥¼ ë„ì™€ì£¼ì„¸ìš”!",
        waitLoading: "ì´ ê²Œìž„ì´ ë¡œë“œë  ë•Œê¹Œì§€ <span class=lightYellow>ê¸°ë‹¤ë ¤</span> ì£¼ì„¸ìš”... ì •ë§ ê·¸ë§Œí•œ ê°€ì¹˜ê°€ ìžˆìŠµë‹ˆë‹¤!",
        surveySound: "ë„ì™€ì£¼ì„¸ìš”! ì´ ê²Œìž„ì˜ ì‚¬ìš´ë“œë¥¼ ì–´ë–»ê²Œ í‰ê°€í•˜ì‹œê² ìŠµë‹ˆê¹Œ? ì˜ˆë¥¼ ë“¤ì–´ ìŒì•…ì´ ìžˆë‹¤ë©´ ë§ˆìŒì— ë“œì‹œë‚˜ìš”?",
        touchDesktopWarning: "ì•Œë¦¼: ì´ ê²Œìž„ì€ í‚¤ë³´ë“œì™€ ë§ˆìš°ìŠ¤ê°€ ìžˆëŠ” ì»´í“¨í„°ì—ì„œ ìž‘ë™í•˜ë„ë¡ ì„¤ê³„ë˜ì—ˆìŠµë‹ˆë‹¤. ëª¨ë°”ì¼ ìž¥ì¹˜ë¥¼ ì‚¬ìš©í•˜ê³  ìžˆëŠ” ê²ƒ ê°™ìŠµë‹ˆë‹¤. <span class=orange>ì—¬ê¸°</span>ë¥¼ íƒ­í•˜ì—¬ ì´ ì‚¬ì´íŠ¸ì—ì„œ ë‹¤ë¥¸ ë©‹ì§„ ê²Œìž„ì„ í”Œë ˆì´í•˜ì„¸ìš”.",
    },
    lt: {
        thankyou: "AÄiÅ«!",
        oldGame: "Tai yra brangus senas Å¾aidimas, kurÄ¯ padarome prieinamÄ…, kad iÅ¡saugotume prisiminimus. Jame nÄ—ra reklamÅ³. MÄ—gaukitÄ—s!",
        helpWithTranslation: "Ar kalbate lietuviÅ¡kai? AukÅ¡Äiau pateiktas Å¾aidimo apraÅ¡ymas buvo automatiÅ¡kai iÅ¡verstas iÅ¡ anglÅ³ kalbos. Ar jis jums atrodo geras? PraÅ¡ome padÄ—ti mums balsuodami!",
        waitLoading: "PraÅ¡ome <span class=lightYellow>PALAUKE</span>, kol Å¡is Å¾aidimas Ä¯sikraus... jis tikrai vertas to!",
        surveySound: "PraÅ¡ome padÄ—ti! Kaip vertintumÄ—te Å¡io Å¾aidimo garsÄ…? PavyzdÅ¾iui, jei yra muzika, ar ji jums patinka?",
        touchDesktopWarning: "PraneÅ¡imas: Å is Å¾aidimas sukurtas veikti kompiuteriuose su klaviatÅ«ra ir pele. Atrodo, kad naudojate mobilÅ³jÄ¯ Ä¯renginÄ¯. BakstelÄ—kite <span class=orange>Äia</span>, kad Å¾aistumÄ—te kitÄ… puikÅ³ Å¾aidimÄ… Å¡ioje svetainÄ—je.",
    },
    lv: {
        thankyou: "Paldies!",
        oldGame: "Å Ä« ir dÄrga veca spÄ“le, ko mÄ“s padarÄm pieejamu, lai saglabÄtu atmiÅ†as. TajÄ nav reklÄmu. Izbaudi!",
        helpWithTranslation: "Vai jÅ«s runÄjat latviski? AugÅ¡Ä sniegtais spÄ“les apraksts tika automÄtiski tulkots no angÄ¼u valodas. Vai tas jums Å¡Ä·iet labs? LÅ«dzu, palÄ«dziet mums, balsojot!",
        waitLoading: "LÅ«dzu, <span class=lightYellow>GAIDIET</span>, kamÄ“r Å¡Ä« spÄ“le ielÄdÄ“sies... tas ir tÄ vÄ“rts!",
        surveySound: "LÅ«dzu, palÄ«dziet! KÄ jÅ«s vÄ“rtÄ“tu skaÅ†u Å¡ajÄ spÄ“lÄ“? PiemÄ“ram, ja ir mÅ«zika, vai tÄ jums patÄ«k?",
        touchDesktopWarning: "PaziÅ†ojums: Å Ä« spÄ“le ir paredzÄ“ta darbam datoros ar tastatÅ«ru un peli. IzskatÄs, ka jÅ«s izmantojat mobilo ierÄ«ci. Pieskarieties <span class=orange>Å¡eit</span>, lai spÄ“lÄ“tu citu lielisku spÄ“li Å¡ajÄ vietnÄ“.",
    },
    mk: {
        thankyou: "Ð‘Ð»Ð°Ð³Ð¾Ð´Ð°Ñ€Ð°Ð¼!",
        oldGame: "ÐžÐ²Ð° Ðµ Ð´Ñ€Ð°Ð³Ð¾Ñ†ÐµÐ½Ð° ÑÑ‚Ð°Ñ€Ð° Ð¸Ð³Ñ€Ð° ÑˆÑ‚Ð¾ Ñ˜Ð° Ð¿Ñ€Ð°Ð²Ð¸Ð¼Ðµ Ð´Ð¾ÑÑ‚Ð°Ð¿Ð½Ð° Ð·Ð° Ð´Ð° Ð³Ð¸ Ð·Ð°Ñ‡ÑƒÐ²Ð°Ð¼Ðµ ÑÐ¿Ð¾Ð¼ÐµÐ½Ð¸Ñ‚Ðµ. ÐÐµÐ¼Ð° Ñ€ÐµÐºÐ»Ð°Ð¼Ð¸. Ð£Ð¶Ð¸Ð²Ð°Ñ˜Ñ‚Ðµ!",
        helpWithTranslation: "Ð”Ð°Ð»Ð¸ Ð·Ð±Ð¾Ñ€ÑƒÐ²Ð°Ñ‚Ðµ Ð¼Ð°ÐºÐµÐ´Ð¾Ð½ÑÐºÐ¸? Ð“Ð¾Ñ€ÐµÐ½Ð°Ð²ÐµÐ´ÐµÐ½Ð¸Ð¾Ñ‚ Ð¾Ð¿Ð¸Ñ Ð½Ð° Ð¸Ð³Ñ€Ð°Ñ‚Ð° Ð±ÐµÑˆÐµ Ð°Ð²Ñ‚Ð¾Ð¼Ð°Ñ‚ÑÐºÐ¸ Ð¿Ñ€ÐµÐ²ÐµÐ´ÐµÐ½ Ð¾Ð´ Ð°Ð½Ð³Ð»Ð¸ÑÐºÐ¸. Ð’Ð¸ ÑÐµ Ñ‡Ð¸Ð½Ð¸ Ð´Ð¾Ð±Ð°Ñ€? Ð’Ðµ Ð¼Ð¾Ð»Ð¸Ð¼Ðµ Ð¿Ð¾Ð¼Ð¾Ð³Ð½ÐµÑ‚Ðµ Ð½Ð¸ ÑÐ¾ Ð³Ð»Ð°ÑÐ°ÑšÐµ!",
        waitLoading: "Ð’Ðµ Ð¼Ð¾Ð»Ð¸Ð¼Ðµ <span class=lightYellow>ÐŸÐžÐ§Ð•ÐšÐÐˆÐ¢Ð•</span> Ð´Ð¾Ð´ÐµÐºÐ° Ð¾Ð²Ð°Ð° Ð¸Ð³Ñ€Ð° ÑÐµ Ð²Ñ‡Ð¸Ñ‚Ð°... Ð²Ñ€ÐµÐ´Ð¸!",
        surveySound: "Ð’Ðµ Ð¼Ð¾Ð»Ð¸Ð¼Ðµ Ð¿Ð¾Ð¼Ð¾Ð³Ð½ÐµÑ‚Ðµ! ÐšÐ°ÐºÐ¾ Ð±Ð¸ Ð³Ð¾ Ð¾Ñ†ÐµÐ½Ð¸Ð»Ðµ Ð·Ð²ÑƒÐºÐ¾Ñ‚ Ð²Ð¾ Ð¾Ð²Ð°Ð° Ð¸Ð³Ñ€Ð°? ÐÐ° Ð¿Ñ€Ð¸Ð¼ÐµÑ€, Ð°ÐºÐ¾ Ð¸Ð¼Ð° Ð¼ÑƒÐ·Ð¸ÐºÐ°, Ð´Ð°Ð»Ð¸ Ð²Ð¸ ÑÐµ Ð´Ð¾Ð¿Ð°Ñ“Ð°?",
        touchDesktopWarning: "Ð˜Ð·Ð²ÐµÑÑ‚ÑƒÐ²Ð°ÑšÐµ: ÐžÐ²Ð°Ð° Ð¸Ð³Ñ€Ð° Ðµ Ð´Ð¸Ð·Ð°Ñ˜Ð½Ð¸Ñ€Ð°Ð½Ð° Ð´Ð° Ñ€Ð°Ð±Ð¾Ñ‚Ð¸ Ð½Ð° ÐºÐ¾Ð¼Ð¿Ñ˜ÑƒÑ‚ÐµÑ€Ð¸ ÑÐ¾ Ñ‚Ð°ÑÑ‚Ð°Ñ‚ÑƒÑ€Ð° Ð¸ Ð³Ð»ÑƒÑˆÐµÑ†. Ð˜Ð·Ð³Ð»ÐµÐ´Ð° ÐºÐ¾Ñ€Ð¸ÑÑ‚Ð¸Ñ‚Ðµ Ð¼Ð¾Ð±Ð¸Ð»ÐµÐ½ ÑƒÑ€ÐµÐ´. Ð”Ð¾Ð¿Ñ€ÐµÑ‚Ðµ <span class=orange>Ð¾Ð²Ð´Ðµ</span> Ð·Ð° Ð´Ð° Ð¸Ð³Ñ€Ð°Ñ‚Ðµ Ð´Ñ€ÑƒÐ³Ð° Ð¾Ð´Ð»Ð¸Ñ‡Ð½Ð° Ð¸Ð³Ñ€Ð° Ð½Ð° Ð¾Ð²Ð°Ð° ÑÑ‚Ñ€Ð°Ð½Ð¸Ñ†Ð°.",
    },
    ms: {
        thankyou: "Terima kasih!",
        oldGame: "Ini ialah permainan lama yang berharga yang kami sediakan untuk mengekalkan kenangan. Tiada iklan. Nikmati!",
        helpWithTranslation: "Adakah anda bercakap Bahasa Melayu? Penerangan permainan di atas diterjemahkan secara automatik daripada Bahasa Inggeris. Adakah ia kelihatan baik kepada anda? Sila bantu kami dengan mengundi!",
        waitLoading: "Sila <span class=lightYellow>TUNGGU</span> permainan ini dimuatkan ... ia sangat berbaloi!",
        surveySound: "Tolong bantu! Bagaimanakah anda menilai bunyi dalam permainan ini? Contohnya, jika ada muzik, adakah anda menyukainya?",
        touchDesktopWarning: "Notis: Permainan ini direka untuk berfungsi pada komputer dengan papan kekunci dan tetikus. Nampaknya anda menggunakan peranti mudah alih. Ketik <span class=orange>di sini</span> untuk bermain permainan hebat lain di laman web ini.",
    },
    nb: {
        thankyou: "Takk!",
        oldGame: "Dette er et kjÃ¦rt gammelt spill vi gjÃ¸r tilgjengelig for Ã¥ holde minnene i live. Det er ingen annonser. Kos deg!",
        helpWithTranslation: "Snakker du norsk? Spillbeskrivelsen ovenfor ble automatisk oversatt fra engelsk. Synes du den ser bra ut? Vennligst hjelp oss ved Ã¥ stemme!",
        waitLoading: "Vennligst <span class=lightYellow>VENT</span> mens spillet laster ... det er vel verdt det!",
        surveySound: "Vennligst hjelp! Hvordan vil du vurdere lyden i dette spillet? For eksempel, hvis det er musikk, liker du den?",
        touchDesktopWarning: "Merknad: Dette spillet er designet for Ã¥ fungere pÃ¥ datamaskiner med tastatur og mus. Det ser ut som du bruker en mobil enhet. Trykk <span class=orange>her</span> for Ã¥ spille et annet flott spill pÃ¥ dette nettstedet.",
    },
    nl: {
        thankyou: "Dank u wel!",
        oldGame: "Dit is een gekoesterd oud spel dat we beschikbaar stellen om herinneringen levend te houden. Er zijn geen advertenties. Geniet ervan!",
        helpWithTranslation: "Spreekt u Nederlands? De bovenstaande speluitleg is automatisch vanuit het Engels vertaald. Ziet het er goed uit? Help ons alstublieft door te stemmen!",
        waitLoading: "Even <span class=lightYellow>WACHTEN</span> totdat dit spel geladen is... het is het zeker waard!",
        surveySound: "Alstublieft helpen! Hoe zou u het geluid in dit spel beoordelen? Bijvoorbeeld, als er muziek is, vindt u het dan leuk?",
        touchDesktopWarning: "Let op: Dit spel is ontworpen om te werken op computers met een toetsenbord en muis. Het lijkt erop dat u een mobiel apparaat gebruikt. Tik <span class=orange>hier</span> om een ander geweldig spel op deze site te spelen.",
    },
    pl: {
        thankyou: "DziÄ™kujÄ™!",
        oldGame: "To cenna stara gra, ktÃ³rÄ… udostÄ™pniamy, aby zachowaÄ‡ wspomnienia. Nie ma reklam. Baw siÄ™ dobrze!",
        helpWithTranslation: "Czy mÃ³wisz po polsku? PowyÅ¼szy opis gry zostaÅ‚ automatycznie przetÅ‚umaczony z jÄ™zyka angielskiego. Czy wydaje Ci siÄ™ dobry? PomÃ³Å¼ nam, gÅ‚osujÄ…c!",
        waitLoading: "ProszÄ™ <span class=lightYellow>POCZEKAÄ†</span>, aÅ¼ ta gra siÄ™ zaÅ‚aduje... naprawdÄ™ warto!",
        surveySound: "ProszÄ™ o pomoc! Jak oceniasz dÅºwiÄ™k w tej grze? Na przykÅ‚ad, jeÅ›li jest muzyka, czy Ci siÄ™ podoba?",
        touchDesktopWarning: "Uwaga: Ta gra jest przeznaczona do dziaÅ‚ania na komputerach z klawiaturÄ… i myszÄ…. WyglÄ…da na to, Å¼e uÅ¼ywasz urzÄ…dzenia mobilnego. Kliknij <span class=orange>tutaj</span>, aby zagraÄ‡ w innÄ… Å›wietnÄ… grÄ™ na tej stronie.",
    },
    pt: {
        thankyou: "Obrigado!",
        oldGame: "Este Ã© um jogo antigo e valioso que estamos a disponibilizar para manter as memÃ³rias vivas. NÃ£o hÃ¡ anÃºncios. Aproveite!",
        helpWithTranslation: "VocÃª fala portuguÃªs? A descriÃ§Ã£o do jogo acima foi traduzida automaticamente do inglÃªs. Parece-lhe boa? Por favor, ajude-nos votando!",
        waitLoading: "Por favor, <span class=lightYellow>ESPERE</span> que este jogo carregue... vale muito a pena!",
        surveySound: "Por favor, ajude! Como vocÃª avaliaria o som neste jogo? Por exemplo, se houver mÃºsica, vocÃª gosta?",
        touchDesktopWarning: "Aviso: Este jogo foi projetado para funcionar em computadores com teclado e mouse. Parece que vocÃª estÃ¡ usando um dispositivo mÃ³vel. Toque <span class=orange>aqui</span> para jogar outro Ã³timo jogo neste site.",
    },
    ro: {
        thankyou: "MulÈ›umesc!",
        oldGame: "Acesta este un joc vechi preÈ›uit pe care Ã®l facem disponibil pentru a pÄƒstra amintirile vii. Nu existÄƒ reclame. BucuraÈ›i-vÄƒ!",
        helpWithTranslation: "VorbiÈ›i romÃ¢nÄƒ? Descrierea jocului de mai sus a fost tradusÄƒ automat din englezÄƒ. Vi se pare bunÄƒ? VÄƒ rugÄƒm sÄƒ ne ajutaÈ›i votÃ¢nd!",
        waitLoading: "VÄƒ rugÄƒm sÄƒ <span class=lightYellow>AÈ˜TEPTAÈšI</span> ca acest joc sÄƒ se Ã®ncarce... meritÄƒ!",
        surveySound: "VÄƒ rugÄƒm sÄƒ ajutaÈ›i! Cum aÈ›i evalua sunetul din acest joc? De exemplu, dacÄƒ existÄƒ muzicÄƒ, vÄƒ place?",
        touchDesktopWarning: "Notificare: Acest joc este conceput sÄƒ funcÈ›ioneze pe computere cu tastaturÄƒ È™i mouse. Se pare cÄƒ folosiÈ›i un dispozitiv mobil. ApÄƒsaÈ›i <span class=orange>aici</span> pentru a juca un alt joc grozav pe acest site.",
    },
    ru: {
        thankyou: "Ð¡Ð¿Ð°ÑÐ¸Ð±Ð¾!",
        oldGame: "Ð­Ñ‚Ð¾ Ñ†ÐµÐ½Ð½Ð°Ñ ÑÑ‚Ð°Ñ€Ð°Ñ Ð¸Ð³Ñ€Ð°, ÐºÐ¾Ñ‚Ð¾Ñ€ÑƒÑŽ Ð¼Ñ‹ Ð´ÐµÐ»Ð°ÐµÐ¼ Ð´Ð¾ÑÑ‚ÑƒÐ¿Ð½Ð¾Ð¹, Ñ‡Ñ‚Ð¾Ð±Ñ‹ ÑÐ¾Ñ…Ñ€Ð°Ð½Ð¸Ñ‚ÑŒ Ð²Ð¾ÑÐ¿Ð¾Ð¼Ð¸Ð½Ð°Ð½Ð¸Ñ. Ð—Ð´ÐµÑÑŒ Ð½ÐµÑ‚ Ñ€ÐµÐºÐ»Ð°Ð¼Ñ‹. ÐÐ°ÑÐ»Ð°Ð¶Ð´Ð°Ð¹Ñ‚ÐµÑÑŒ!",
        helpWithTranslation: "Ð’Ñ‹ Ð³Ð¾Ð²Ð¾Ñ€Ð¸Ñ‚Ðµ Ð¿Ð¾-Ñ€ÑƒÑÑÐºÐ¸? ÐžÐ¿Ð¸ÑÐ°Ð½Ð¸Ðµ Ð¸Ð³Ñ€Ñ‹ Ð²Ñ‹ÑˆÐµ Ð±Ñ‹Ð»Ð¾ Ð°Ð²Ñ‚Ð¾Ð¼Ð°Ñ‚Ð¸Ñ‡ÐµÑÐºÐ¸ Ð¿ÐµÑ€ÐµÐ²ÐµÐ´ÐµÐ½Ð¾ Ñ Ð°Ð½Ð³Ð»Ð¸Ð¹ÑÐºÐ¾Ð³Ð¾ ÑÐ·Ñ‹ÐºÐ°. ÐžÐ½Ð¾ ÐºÐ°Ð¶ÐµÑ‚ÑÑ Ð²Ð°Ð¼ Ñ…Ð¾Ñ€Ð¾ÑˆÐ¸Ð¼? ÐŸÐ¾Ð¶Ð°Ð»ÑƒÐ¹ÑÑ‚Ð°, Ð¿Ð¾Ð¼Ð¾Ð³Ð¸Ñ‚Ðµ Ð½Ð°Ð¼, Ð¿Ñ€Ð¾Ð³Ð¾Ð»Ð¾ÑÐ¾Ð²Ð°Ð²!",
        waitLoading: "ÐŸÐ¾Ð¶Ð°Ð»ÑƒÐ¹ÑÑ‚Ð°, <span class=lightYellow>ÐŸÐžÐ”ÐžÐ–Ð”Ð˜Ð¢Ð•</span>, Ð¿Ð¾ÐºÐ° ÑÑ‚Ð° Ð¸Ð³Ñ€Ð° Ð·Ð°Ð³Ñ€ÑƒÐ·Ð¸Ñ‚ÑÑ... ÑÑ‚Ð¾ Ñ‚Ð¾Ð³Ð¾ ÑÑ‚Ð¾Ð¸Ñ‚!",
        surveySound: "ÐŸÐ¾Ð¶Ð°Ð»ÑƒÐ¹ÑÑ‚Ð°, Ð¿Ð¾Ð¼Ð¾Ð³Ð¸Ñ‚Ðµ! ÐšÐ°Ðº Ð±Ñ‹ Ð²Ñ‹ Ð¾Ñ†ÐµÐ½Ð¸Ð»Ð¸ Ð·Ð²ÑƒÐº Ð² ÑÑ‚Ð¾Ð¹ Ð¸Ð³Ñ€Ðµ? ÐÐ°Ð¿Ñ€Ð¸Ð¼ÐµÑ€, ÐµÑÐ»Ð¸ ÐµÑÑ‚ÑŒ Ð¼ÑƒÐ·Ñ‹ÐºÐ°, Ð½Ñ€Ð°Ð²Ð¸Ñ‚ÑÑ Ð»Ð¸ Ð¾Ð½Ð° Ð²Ð°Ð¼?",
        touchDesktopWarning: "Ð’Ð½Ð¸Ð¼Ð°Ð½Ð¸Ðµ: Ð­Ñ‚Ð° Ð¸Ð³Ñ€Ð° Ñ€Ð°Ð·Ñ€Ð°Ð±Ð¾Ñ‚Ð°Ð½Ð° Ð´Ð»Ñ Ñ€Ð°Ð±Ð¾Ñ‚Ñ‹ Ð½Ð° ÐºÐ¾Ð¼Ð¿ÑŒÑŽÑ‚ÐµÑ€Ð°Ñ… Ñ ÐºÐ»Ð°Ð²Ð¸Ð°Ñ‚ÑƒÑ€Ð¾Ð¹ Ð¸ Ð¼Ñ‹ÑˆÑŒÑŽ. ÐŸÐ¾Ñ…Ð¾Ð¶Ðµ, Ð²Ñ‹ Ð¸ÑÐ¿Ð¾Ð»ÑŒÐ·ÑƒÐµÑ‚Ðµ Ð¼Ð¾Ð±Ð¸Ð»ÑŒÐ½Ð¾Ðµ ÑƒÑÑ‚Ñ€Ð¾Ð¹ÑÑ‚Ð²Ð¾. ÐÐ°Ð¶Ð¼Ð¸Ñ‚Ðµ <span class=orange>Ð·Ð´ÐµÑÑŒ</span>, Ñ‡Ñ‚Ð¾Ð±Ñ‹ ÑÑ‹Ð³Ñ€Ð°Ñ‚ÑŒ Ð² Ð´Ñ€ÑƒÐ³ÑƒÑŽ Ð¾Ñ‚Ð»Ð¸Ñ‡Ð½ÑƒÑŽ Ð¸Ð³Ñ€Ñƒ Ð½Ð° ÑÑ‚Ð¾Ð¼ ÑÐ°Ð¹Ñ‚Ðµ.",
    },
    sk: {
        thankyou: "ÄŽakujem!",
        oldGame: "Toto je vzÃ¡cna starÃ¡ hra, ktorÃº sprÃ­stupÅˆujeme, aby sme zachovali spomienky. Neobsahuje Å¾iadne reklamy. UÅ¾ite si ju!",
        helpWithTranslation: "HovorÃ­te po slovensky? VyÅ¡Å¡ie uvedenÃ½ popis hry bol automaticky preloÅ¾enÃ½ z angliÄtiny. ZdÃ¡ sa vÃ¡m dobrÃ½? ProsÃ­m, pomÃ´Å¾te nÃ¡m hlasovanÃ­m!",
        waitLoading: "ProsÃ­m, <span class=lightYellow>POÄŒKAJTE</span>, kÃ½m sa tÃ¡to hra naÄÃ­ta... naozaj sa oplatÃ­!",
        surveySound: "ProsÃ­m, pomÃ´Å¾te! Ako by ste ohodnotili zvuk v tejto hre? NaprÃ­klad, ak je tam hudba, pÃ¡Äi sa vÃ¡m?",
        touchDesktopWarning: "Upozornenie: TÃ¡to hra je navrhnutÃ¡ pre prÃ¡cu na poÄÃ­taÄoch s klÃ¡vesnicou a myÅ¡ou. VyzerÃ¡ to, Å¾e pouÅ¾Ã­vate mobilnÃ© zariadenie. Klepnite <span class=orange>sem</span> a zahrajte si ÄalÅ¡iu skvelÃº hru na tejto strÃ¡nke.",
    },
    sl: {
        thankyou: "Hvala!",
        oldGame: "To je dragocena stara igra, ki jo dajemo na voljo, da ohranimo spomine. Ni oglasov. UÅ¾ivajte!",
        helpWithTranslation: "Ali govorite slovensko? Zgornji opis igre je bil samodejno preveden iz angleÅ¡Äine. Se vam zdi dober? Prosimo, pomagajte nam z glasovanjem!",
        waitLoading: "Prosimo, <span class=lightYellow>POÄŒAKAJTE</span>, da se ta igra naloÅ¾i ... resniÄno se splaÄa!",
        surveySound: "Prosimo, pomagajte! Kako bi ocenili zvok v tej igri? Na primer, Äe je glasba, ali vam je vÅ¡eÄ?",
        touchDesktopWarning: "Obvestilo: Ta igra je zasnovana za delo na raÄunalnikih s tipkovnico in miÅ¡ko. Zdi se, da uporabljate mobilno napravo. Tapnite <span class=orange>tukaj</span>, da igrate drugo odliÄno igro na tem spletnem mestu.",
    },
    sq: {
        thankyou: "Faleminderit!",
        oldGame: "Kjo Ã«shtÃ« njÃ« lojÃ« e vjetÃ«r e Ã§muar qÃ« po e bÃ«jmÃ« tÃ« disponueshme pÃ«r tÃ« mbajtur gjallÃ« kujtimet. Nuk ka reklama. Shijojeni!",
        helpWithTranslation: "A flisni Shqip? PÃ«rshkrimi i lojÃ«s mÃ« sipÃ«r u pÃ«rkthye automatikisht nga anglishtja. Ju duket i mirÃ«? Ju lutemi na ndihmoni duke votuar!",
        waitLoading: "Ju lutemi <span class=lightYellow>PRISNI</span> qÃ« kjo lojÃ« tÃ« ngarkohet ...ia vlen!",
        surveySound: "Ju lutemi ndihmoni! Si do ta vlerÃ«sonit zÃ«rin nÃ« kÃ«tÃ« lojÃ«? PÃ«r shembull, nÃ«se ka muzikÃ«, a ju pÃ«lqen?",
        touchDesktopWarning: "Njoftim: Kjo lojÃ« Ã«shtÃ« krijuar pÃ«r tÃ« punuar nÃ« kompjuterÃ« me tastierÃ« dhe maus. Duket se po pÃ«rdorni njÃ« pajisje mobile. Prekni <span class=orange>kÃ«tu</span> pÃ«r tÃ« luajtur njÃ« lojÃ« tjetÃ«r tÃ« shkÃ«lqyer nÃ« kÃ«tÃ« faqe.",
    },
    sr: {
        thankyou: "Ð¥Ð²Ð°Ð»Ð° Ð²Ð°Ð¼!",
        oldGame: "ÐžÐ²Ð¾ Ñ˜Ðµ Ð´Ñ€Ð°Ð³Ð¾Ñ†ÐµÐ½Ð° ÑÑ‚Ð°Ñ€Ð° Ð¸Ð³Ñ€Ð° ÐºÐ¾Ñ˜Ñƒ Ñ‡Ð¸Ð½Ð¸Ð¼Ð¾ Ð´Ð¾ÑÑ‚ÑƒÐ¿Ð½Ð¾Ð¼ Ð´Ð° Ð±Ð¸ÑÐ¼Ð¾ ÑÐ°Ñ‡ÑƒÐ²Ð°Ð»Ð¸ ÑÐµÑ›Ð°ÑšÐ°. ÐÐµÐ¼Ð° Ñ€ÐµÐºÐ»Ð°Ð¼Ð°. Ð£Ð¶Ð¸Ð²Ð°Ñ˜Ñ‚Ðµ!",
        helpWithTranslation: "Ð”Ð° Ð»Ð¸ Ð³Ð¾Ð²Ð¾Ñ€Ð¸Ñ‚Ðµ ÑÑ€Ð¿ÑÐºÐ¸? Ð“Ð¾Ñ€Ðµ Ð½Ð°Ð²ÐµÐ´ÐµÐ½Ð¸ Ð¾Ð¿Ð¸Ñ Ð¸Ð³Ñ€Ðµ Ñ˜Ðµ Ð°ÑƒÑ‚Ð¾Ð¼Ð°Ñ‚ÑÐºÐ¸ Ð¿Ñ€ÐµÐ²ÐµÐ´ÐµÐ½ ÑÐ° ÐµÐ½Ð³Ð»ÐµÑÐºÐ¾Ð³. Ð”Ð° Ð»Ð¸ Ð²Ð°Ð¼ ÑÐµ Ñ‡Ð¸Ð½Ð¸ Ð´Ð¾Ð±Ð°Ñ€? ÐœÐ¾Ð»Ð¸Ð¼Ð¾ Ð²Ð°Ñ Ð´Ð° Ð½Ð°Ð¼ Ð¿Ð¾Ð¼Ð¾Ð³Ð½ÐµÑ‚Ðµ Ð³Ð»Ð°ÑÐ°ÑšÐµÐ¼!",
        waitLoading: "ÐœÐ¾Ð»Ð¸Ð¼Ð¾ <span class=lightYellow>Ð¡ÐÐ§Ð•ÐšÐÐˆÐ¢Ð•</span> Ð´Ð° ÑÐµ Ð¾Ð²Ð° Ð¸Ð³Ñ€Ð° ÑƒÑ‡Ð¸Ñ‚Ð° ...Ð²Ñ€ÐµÐ´Ð¸ Ñ‡ÐµÐºÐ°ÑšÐ°!",
        surveySound: "ÐœÐ¾Ð»Ð¸Ð¼Ð¾ Ð²Ð°Ñ Ð·Ð° Ð¿Ð¾Ð¼Ð¾Ñ›! ÐšÐ°ÐºÐ¾ Ð±Ð¸ÑÑ‚Ðµ Ð¾Ñ†ÐµÐ½Ð¸Ð»Ð¸ Ð·Ð²ÑƒÐº Ñƒ Ð¾Ð²Ð¾Ñ˜ Ð¸Ð³Ñ€Ð¸? ÐÐ° Ð¿Ñ€Ð¸Ð¼ÐµÑ€, Ð°ÐºÐ¾ Ð¸Ð¼Ð° Ð¼ÑƒÐ·Ð¸ÐºÐµ, Ð´Ð° Ð»Ð¸ Ð²Ð°Ð¼ ÑÐµ ÑÐ²Ð¸Ñ’Ð°?",
        touchDesktopWarning: "ÐÐ°Ð¿Ð¾Ð¼ÐµÐ½Ð°: ÐžÐ²Ð° Ð¸Ð³Ñ€Ð° Ñ˜Ðµ Ð´Ð¸Ð·Ð°Ñ˜Ð½Ð¸Ñ€Ð°Ð½Ð° Ð´Ð° Ñ€Ð°Ð´Ð¸ Ð½Ð° Ñ€Ð°Ñ‡ÑƒÐ½Ð°Ñ€Ð¸Ð¼Ð° ÑÐ° Ñ‚Ð°ÑÑ‚Ð°Ñ‚ÑƒÑ€Ð¾Ð¼ Ð¸ Ð¼Ð¸ÑˆÐµÐ¼. Ð˜Ð·Ð³Ð»ÐµÐ´Ð° Ð´Ð° ÐºÐ¾Ñ€Ð¸ÑÑ‚Ð¸Ñ‚Ðµ Ð¼Ð¾Ð±Ð¸Ð»Ð½Ð¸ ÑƒÑ€ÐµÑ’Ð°Ñ˜. Ð”Ð¾Ð´Ð¸Ñ€Ð½Ð¸Ñ‚Ðµ <span class=orange>Ð¾Ð²Ð´Ðµ</span> Ð´Ð° Ð±Ð¸ÑÑ‚Ðµ Ð¸Ð³Ñ€Ð°Ð»Ð¸ Ð´Ñ€ÑƒÐ³Ñƒ Ð¾Ð´Ð»Ð¸Ñ‡Ð½Ñƒ Ð¸Ð³Ñ€Ñƒ Ð½Ð° Ð¾Ð²Ð¾Ð¼ ÑÐ°Ñ˜Ñ‚Ñƒ.",
    },
    sv: {
        thankyou: "Tack!",
        oldGame: "Detta Ã¤r ett kÃ¤rt gammalt spel som vi gÃ¶r tillgÃ¤ngligt fÃ¶r att hÃ¥lla minnen vid liv. Det finns inga annonser. Njut!",
        helpWithTranslation: "Talar du Svenska? Spelbeskrivningen ovan Ã¶versattes automatiskt frÃ¥n engelska. Tycker du att den verkar bra? HjÃ¤lp oss gÃ¤rna genom att rÃ¶sta!",
        waitLoading: "VÃ¤nligen <span class=lightYellow>VÃ„NTA</span> medan spelet laddas ...det Ã¤r vÃ¤l vÃ¤rt det!",
        surveySound: "SnÃ¤lla hjÃ¤lp! Hur skulle du betygsÃ¤tta ljudet i det hÃ¤r spelet? Till exempel, om det finns musik, gillar du den?",
        touchDesktopWarning: "Observera: Det hÃ¤r spelet Ã¤r designat fÃ¶r att fungera pÃ¥ datorer med tangentbord och mus. Det ser ut som att du anvÃ¤nder en mobil enhet. Tryck <span class=orange>hÃ¤r</span> fÃ¶r att spela ett annat bra spel pÃ¥ den hÃ¤r webbplatsen.",
    },
    tl: {
        thankyou: "Salamat!",
        oldGame: "Ito ay isang mahalagang lumang laro na ginagawa naming magagamit upang mapanatiling buhay ang mga alaala. Walang mga ad. Mag-enjoy!",
        helpWithTranslation: "Nagsasalita ka ba ng Tagalog? Ang paglalarawan ng laro sa itaas ay awtomatikong isinalin mula sa Ingles. Mukha bang mahusay ito sa iyo? Mangyaring tulungan kami sa pamamagitan ng pagboto!",
        waitLoading: "Pakiusap <span class=lightYellow>MAGHINTAY</span> habang naglo-load ang larong ito ...sulit ito!",
        surveySound: "Pakiusap tulungan! Paano mo irarating ang tunog sa larong ito? Halimbawa, kung may musika, gusto mo ba ito?",
        touchDesktopWarning: "Paunawa: Ang larong ito ay idinisenyo upang gumana sa mga computer na may keyboard at mouse. Mukhang gumagamit ka ng mobile device. I-tap <span class=orange>dito</span> upang maglaro ng isa pang magandang laro sa site na ito.",
    },
    th: {
        thankyou: "à¸‚à¸­à¸šà¸„à¸¸à¸“!",
        oldGame: "à¸™à¸µà¹ˆà¸„à¸·à¸­à¹€à¸à¸¡à¹€à¸à¹ˆà¸²à¹à¸à¹ˆà¸—à¸µà¹ˆà¹€à¸£à¸²à¸™à¸³à¸¡à¸²à¹ƒà¸«à¹‰à¹€à¸¥à¹ˆà¸™à¹€à¸žà¸·à¹ˆà¸­à¸„à¸‡à¸„à¸§à¸²à¸¡à¸—à¸£à¸‡à¸ˆà¸³à¹„à¸§à¹‰ à¸ˆà¸°à¹„à¸¡à¹ˆà¸¡à¸µà¹‚à¸†à¸©à¸“à¸² à¸‚à¸­à¹ƒà¸«à¹‰à¸ªà¸™à¸¸à¸!",
        helpWithTranslation: "à¸„à¸¸à¸“à¸žà¸¹à¸”à¸ à¸²à¸©à¸²à¹„à¸—à¸¢à¹„à¸«à¸¡? à¸„à¸³à¸­à¸˜à¸´à¸šà¸²à¸¢à¹€à¸à¸¡à¸”à¹‰à¸²à¸™à¸šà¸™à¹„à¸”à¹‰à¸£à¸±à¸šà¸à¸²à¸£à¹à¸›à¸¥à¹‚à¸”à¸¢à¸­à¸±à¸•à¹‚à¸™à¸¡à¸±à¸•à¸´à¸ˆà¸²à¸à¸ à¸²à¸©à¸²à¸­à¸±à¸‡à¸à¸¤à¸© à¸„à¸¸à¸“à¸„à¸´à¸”à¸§à¹ˆà¸²à¸¡à¸±à¸™à¸”à¸µà¸«à¸£à¸·à¸­à¹„à¸¡à¹ˆ? à¹‚à¸›à¸£à¸”à¸Šà¹ˆà¸§à¸¢à¹€à¸£à¸²à¹‚à¸«à¸§à¸•!",
        waitLoading: "à¹‚à¸›à¸£à¸” <span class=lightYellow>à¸£à¸­</span> à¹ƒà¸«à¹‰à¹€à¸à¸¡à¸™à¸µà¹‰à¹‚à¸«à¸¥à¸” ...à¸„à¸¸à¹‰à¸¡à¸„à¹ˆà¸²à¹à¸™à¹ˆà¸™à¸­à¸™!",
        surveySound: "à¹‚à¸›à¸£à¸”à¸Šà¹ˆà¸§à¸¢à¸«à¸™à¹ˆà¸­à¸¢! à¸„à¸¸à¸“à¹ƒà¸«à¹‰à¸„à¸°à¹à¸™à¸™à¹€à¸ªà¸µà¸¢à¸‡à¹ƒà¸™à¹€à¸à¸¡à¸™à¸µà¹‰à¸­à¸¢à¹ˆà¸²à¸‡à¹„à¸£? à¸•à¸±à¸§à¸­à¸¢à¹ˆà¸²à¸‡à¹€à¸Šà¹ˆà¸™ à¸–à¹‰à¸²à¸¡à¸µà¹€à¸žà¸¥à¸‡ à¸„à¸¸à¸“à¸Šà¸­à¸šà¹„à¸«à¸¡?",
        touchDesktopWarning: "à¸«à¸¡à¸²à¸¢à¹€à¸«à¸•à¸¸: à¹€à¸à¸¡à¸™à¸µà¹‰à¸­à¸­à¸à¹à¸šà¸šà¸¡à¸²à¹ƒà¸«à¹‰à¸—à¸³à¸‡à¸²à¸™à¸šà¸™à¸„à¸­à¸¡à¸žà¸´à¸§à¹€à¸•à¸­à¸£à¹Œà¸—à¸µà¹ˆà¸¡à¸µà¸„à¸µà¸¢à¹Œà¸šà¸­à¸£à¹Œà¸”à¹à¸¥à¸°à¹€à¸¡à¸²à¸ªà¹Œ à¸”à¸¹à¹€à¸«à¸¡à¸·à¸­à¸™à¸§à¹ˆà¸²à¸„à¸¸à¸“à¸à¸³à¸¥à¸±à¸‡à¹ƒà¸Šà¹‰à¸­à¸¸à¸›à¸à¸£à¸“à¹Œà¹€à¸„à¸¥à¸·à¹ˆà¸­à¸™à¸—à¸µà¹ˆ à¹à¸•à¸° <span class=orange>à¸—à¸µà¹ˆà¸™à¸µà¹ˆ</span> à¹€à¸žà¸·à¹ˆà¸­à¹€à¸¥à¹ˆà¸™à¹€à¸à¸¡à¸ªà¸™à¸¸à¸ à¹† à¸­à¸·à¹ˆà¸™ à¹† à¸šà¸™à¹€à¸§à¹‡à¸šà¹„à¸‹à¸•à¹Œà¸™à¸µà¹‰",
    },
    tr: {
        thankyou: "TeÅŸekkÃ¼rler!",
        oldGame: "Bu, anÄ±larÄ± yaÅŸatmak iÃ§in kullanÄ±ma sunduÄŸumuz deÄŸerli bir eski oyun. Reklam yok. TadÄ±nÄ± Ã§Ä±karÄ±n!",
        helpWithTranslation: "TÃ¼rkÃ§e konuÅŸuyor musunuz? YukarÄ±daki oyun aÃ§Ä±klamasÄ± Ä°ngilizce'den otomatik olarak Ã§evrildi. Size iyi gÃ¶rÃ¼nÃ¼yor mu? LÃ¼tfen oy vererek bize yardÄ±mcÄ± olun!",
        waitLoading: "LÃ¼tfen bu oyunun yÃ¼klenmesi iÃ§in <span class=lightYellow>BEKLEYÄ°N</span> ...kesinlikle deÄŸer!",
        surveySound: "LÃ¼tfen yardÄ±m edin! Bu oyundaki sesi nasÄ±l deÄŸerlendirirsiniz? Ã–rneÄŸin, mÃ¼zik varsa, hoÅŸunuza gidiyor mu?",
        touchDesktopWarning: "UyarÄ±: Bu oyun klavye ve fare ile Ã§alÄ±ÅŸan bilgisayarlar iÃ§in tasarlanmÄ±ÅŸtÄ±r. Bir mobil cihaz kullanÄ±yor gibi gÃ¶rÃ¼nÃ¼yorsunuz. Bu sitede baÅŸka bir harika oyun oynamak iÃ§in <span class=orange>buraya</span> dokunun.",
    },
    uk: {
        thankyou: "Ð”ÑÐºÑƒÑŽ!",
        oldGame: "Ð¦Ðµ Ñ†Ñ–Ð½Ð½Ð° ÑÑ‚Ð°Ñ€Ð° Ð³Ñ€Ð°, ÑÐºÑƒ Ð¼Ð¸ Ñ€Ð¾Ð±Ð¸Ð¼Ð¾ Ð´Ð¾ÑÑ‚ÑƒÐ¿Ð½Ð¾ÑŽ, Ñ‰Ð¾Ð± Ð·Ð±ÐµÑ€ÐµÐ³Ñ‚Ð¸ ÑÐ¿Ð¾Ð³Ð°Ð´Ð¸. Ð¢ÑƒÑ‚ Ð½ÐµÐ¼Ð°Ñ” Ñ€ÐµÐºÐ»Ð°Ð¼Ð¸. ÐÐ°ÑÐ¾Ð»Ð¾Ð´Ð¶ÑƒÐ¹Ñ‚ÐµÑÑŒ!",
        helpWithTranslation: "Ð’Ð¸ Ñ€Ð¾Ð·Ð¼Ð¾Ð²Ð»ÑÑ”Ñ‚Ðµ ÑƒÐºÑ€Ð°Ñ—Ð½ÑÑŒÐºÐ¾ÑŽ? ÐžÐ¿Ð¸Ñ Ð³Ñ€Ð¸ Ð²Ð¸Ñ‰Ðµ Ð±ÑƒÐ»Ð¾ Ð°Ð²Ñ‚Ð¾Ð¼Ð°Ñ‚Ð¸Ñ‡Ð½Ð¾ Ð¿ÐµÑ€ÐµÐºÐ»Ð°Ð´ÐµÐ½Ð¾ Ð· Ð°Ð½Ð³Ð»Ñ–Ð¹ÑÑŒÐºÐ¾Ñ—. Ð’Ñ–Ð½ Ð·Ð´Ð°Ñ”Ñ‚ÑŒÑÑ Ð²Ð°Ð¼ Ñ…Ð¾Ñ€Ð¾ÑˆÐ¸Ð¼? Ð‘ÑƒÐ´ÑŒ Ð»Ð°ÑÐºÐ°, Ð´Ð¾Ð¿Ð¾Ð¼Ð¾Ð¶Ñ–Ñ‚ÑŒ Ð½Ð°Ð¼, Ð¿Ñ€Ð¾Ð³Ð¾Ð»Ð¾ÑÑƒÐ²Ð°Ð²ÑˆÐ¸!",
        waitLoading: "Ð‘ÑƒÐ´ÑŒ Ð»Ð°ÑÐºÐ°, <span class=lightYellow>Ð—ÐÐ§Ð•ÐšÐÐ™Ð¢Ð•</span> Ð·Ð°Ð²Ð°Ð½Ñ‚Ð°Ð¶ÐµÐ½Ð½Ñ Ñ†Ñ–Ñ”Ñ— Ð³Ñ€Ð¸ ...Ð²Ð¾Ð½Ð° Ñ‚Ð¾Ð³Ð¾ Ð²Ð°Ñ€Ñ‚Ð°!",
        surveySound: "Ð‘ÑƒÐ´ÑŒ Ð»Ð°ÑÐºÐ°, Ð´Ð¾Ð¿Ð¾Ð¼Ð¾Ð¶Ñ–Ñ‚ÑŒ! Ð¯Ðº Ð±Ð¸ Ð²Ð¸ Ð¾Ñ†Ñ–Ð½Ð¸Ð»Ð¸ Ð·Ð²ÑƒÐº Ñƒ Ñ†Ñ–Ð¹ Ð³Ñ€Ñ–? ÐÐ°Ð¿Ñ€Ð¸ÐºÐ»Ð°Ð´, ÑÐºÑ‰Ð¾ Ñ” Ð¼ÑƒÐ·Ð¸ÐºÐ°, Ñ‡Ð¸ Ð¿Ð¾Ð´Ð¾Ð±Ð°Ñ”Ñ‚ÑŒÑÑ Ð²Ð¾Ð½Ð° Ð²Ð°Ð¼?",
        touchDesktopWarning: "ÐŸÑ€Ð¸Ð¼Ñ–Ñ‚ÐºÐ°: Ð¦Ñ Ð³Ñ€Ð° Ñ€Ð¾Ð·Ñ€Ð¾Ð±Ð»ÐµÐ½Ð° Ð´Ð»Ñ Ñ€Ð¾Ð±Ð¾Ñ‚Ð¸ Ð½Ð° ÐºÐ¾Ð¼Ð¿'ÑŽÑ‚ÐµÑ€Ð°Ñ… Ð· ÐºÐ»Ð°Ð²Ñ–Ð°Ñ‚ÑƒÑ€Ð¾ÑŽ Ñ‚Ð° Ð¼Ð¸ÑˆÐµÑŽ. Ð¡Ñ…Ð¾Ð¶Ðµ, Ð²Ð¸ Ð²Ð¸ÐºÐ¾Ñ€Ð¸ÑÑ‚Ð¾Ð²ÑƒÑ”Ñ‚Ðµ Ð¼Ð¾Ð±Ñ–Ð»ÑŒÐ½Ð¸Ð¹ Ð¿Ñ€Ð¸ÑÑ‚Ñ€Ñ–Ð¹. ÐÐ°Ñ‚Ð¸ÑÐ½Ñ–Ñ‚ÑŒ <span class=orange>Ñ‚ÑƒÑ‚</span>, Ñ‰Ð¾Ð± Ð·Ñ–Ð³Ñ€Ð°Ñ‚Ð¸ Ð² Ñ–Ð½ÑˆÑƒ Ñ‡ÑƒÐ´Ð¾Ð²Ñƒ Ð³Ñ€Ñƒ Ð½Ð° Ñ†ÑŒÐ¾Ð¼Ñƒ ÑÐ°Ð¹Ñ‚Ñ–.",
    },
    ur: {
        thankyou: "Ø´Ú©Ø±ÛŒÛ!",
        oldGame: "ÛŒÛ Ø§ÛŒÚ© Ù‚ÛŒÙ…ØªÛŒ Ù¾Ø±Ø§Ù†Ø§ Ú¯ÛŒÙ… ÛÛ’ Ø¬Ø³Û’ ÛÙ… ÛŒØ§Ø¯ÙˆÚº Ú©Ùˆ Ø²Ù†Ø¯Û Ø±Ú©Ú¾Ù†Û’ Ú©Û’ Ù„ÛŒÛ’ Ø¯Ø³ØªÛŒØ§Ø¨ Ú©Ø±ÙˆØ§ Ø±ÛÛ’ ÛÛŒÚºÛ” Ø§Ø³ Ù…ÛŒÚº Ú©ÙˆØ¦ÛŒ Ø§Ø´ØªÛØ§Ø± Ù†ÛÛŒÚº ÛÛ’Û” Ù„Ø·Ù Ø§Ù¹Ú¾Ø§Ø¦ÛŒÚº!",
        helpWithTranslation: "Ú©ÛŒØ§ Ø¢Ù¾ Ø§Ø±Ø¯Ùˆ Ø¨ÙˆÙ„ØªÛ’ ÛÛŒÚºØŸ Ø§ÙˆÙ¾Ø± Ø¯ÛŒ Ú¯Ø¦ÛŒ Ú¯ÛŒÙ… Ú©ÛŒ ØªÙØµÛŒÙ„ Ø§Ù†Ú¯Ø±ÛŒØ²ÛŒ Ø³Û’ Ø®ÙˆØ¯ Ø¨Ø®ÙˆØ¯ ØªØ±Ø¬Ù…Û Ú©ÛŒ Ú¯Ø¦ÛŒ ÛÛ’Û” Ú©ÛŒØ§ ÛŒÛ Ø¢Ù¾ Ú©Ùˆ Ø§Ú†Ú¾ÛŒ Ù„Ú¯ØªÛŒ ÛÛ’ØŸ Ø¨Ø±Ø§Û Ú©Ø±Ù… ÙˆÙˆÙ¹ Ø¯Û’ Ú©Ø± ÛÙ…Ø§Ø±ÛŒ Ù…Ø¯Ø¯ Ú©Ø±ÛŒÚº!",
        waitLoading: "Ø¨Ø±Ø§Û Ú©Ø±Ù… Ø§Ø³ Ú¯ÛŒÙ… Ú©Û’ Ù„ÙˆÚˆ ÛÙˆÙ†Û’ Ú©Ø§ <span class=lightYellow>Ø§Ù†ØªØ¸Ø§Ø± Ú©Ø±ÛŒÚº</span>... ÛŒÛ Ø§Ø³ Ú©Û’ Ù‚Ø§Ø¨Ù„ ÛÛ’!",
        surveySound: "Ø¨Ø±Ø§Û Ú©Ø±Ù… Ù…Ø¯Ø¯ Ú©Ø±ÛŒÚº! Ø¢Ù¾ Ø§Ø³ Ú¯ÛŒÙ… Ù…ÛŒÚº Ø¢ÙˆØ§Ø² Ú©ÛŒ Ø¯Ø±Ø¬Û Ø¨Ù†Ø¯ÛŒ Ú©ÛŒØ³Û’ Ú©Ø±ÛŒÚº Ú¯Û’ØŸ Ù…Ø«Ø§Ù„ Ú©Û’ Ø·ÙˆØ± Ù¾Ø±ØŒ Ø§Ú¯Ø± Ù…ÙˆØ³ÛŒÙ‚ÛŒ ÛÛ’ØŒ ØªÙˆ Ú©ÛŒØ§ Ø¢Ù¾ Ú©Ùˆ ÛŒÛ Ù¾Ø³Ù†Ø¯ ÛÛ’ØŸ",
        touchDesktopWarning: "Ù†ÙˆÙ¹: ÛŒÛ Ú¯ÛŒÙ… Ú©ÛŒ Ø¨ÙˆØ±Úˆ Ø§ÙˆØ± Ù…Ø§Ø¤Ø³ ÙˆØ§Ù„Û’ Ú©Ù…Ù¾ÛŒÙˆÙ¹Ø±Ø² Ù¾Ø± Ú©Ø§Ù… Ú©Ø±Ù†Û’ Ú©Û’ Ù„ÛŒÛ’ Ø¨Ù†Ø§Ø¦ÛŒ Ú¯Ø¦ÛŒ ÛÛ’Û” Ø§ÛŒØ³Ø§ Ù„Ú¯ØªØ§ ÛÛ’ Ú©Û Ø¢Ù¾ Ù…ÙˆØ¨Ø§Ø¦Ù„ ÚˆÛŒÙˆØ§Ø¦Ø³ Ø§Ø³ØªØ¹Ù…Ø§Ù„ Ú©Ø± Ø±ÛÛ’ ÛÛŒÚºÛ” Ø§Ø³ Ø³Ø§Ø¦Ù¹ Ù¾Ø± Ú©ÙˆØ¦ÛŒ Ø§ÙˆØ± Ø¨ÛØªØ±ÛŒÙ† Ú¯ÛŒÙ… Ú©Ú¾ÛŒÙ„Ù†Û’ Ú©Û’ Ù„ÛŒÛ’ <span class=orange>ÛŒÛØ§Úº</span> Ù¹ÛŒÙ¾ Ú©Ø±ÛŒÚºÛ”",
    },
    uz: {
        thankyou: "Rahmat!",
        oldGame: "Bu xotiralarni saqlab qolish uchun taqdim etilayotgan qimmatbaho eski o'yin. Reklamalar yo'q. Maroqli o'yin!",
        helpWithTranslation: "O'zbek tilida gapirasizmi? Yuqoridagi o'yin tavsifi ingliz tilidan avtomatik tarjima qilindi. Sizga yaxshi ko'rinyaptimi? Iltimos, ovoz berish orqali bizga yordam bering!",
        waitLoading: "Iltimos, bu o'yin yuklanishini <span class=lightYellow>KUTING</span> ...bunga arziydi!",
        surveySound: "Iltimos, yordam bering! Bu o'yindagi ovozni qanday baholaysiz? Misol uchun, agar musiqa bo'lsa, u sizga yoqadimi?",
        touchDesktopWarning: "Eslatma: Bu o'yin klaviatura va sichqoncha bilan ishlaydigan kompyuterlar uchun mo'ljallangan. Ko'rinishidan siz mobil qurilmadan foydalanayotgan ko'rinasiz. Bu saytdagi boshqa ajoyib o'yinni o'ynash uchun <span class=orange>bu yerga</span> bosing.",
    },
    vi: {
        thankyou: "Cáº£m Æ¡n báº¡n!",
        oldGame: "ÄÃ¢y lÃ  má»™t trÃ² chÆ¡i cÅ© quÃ½ giÃ¡ mÃ  chÃºng tÃ´i cung cáº¥p Ä‘á»ƒ giá»¯ gÃ¬n nhá»¯ng ká»· niá»‡m. KhÃ´ng cÃ³ quáº£ng cÃ¡o. ChÃºc báº¡n thÆ°á»Ÿng thá»©c!",
        helpWithTranslation: "Báº¡n cÃ³ nÃ³i tiáº¿ng Viá»‡t khÃ´ng? Pháº§n mÃ´ táº£ trÃ² chÆ¡i á»Ÿ trÃªn Ä‘Ã£ Ä‘Æ°á»£c dá»‹ch tá»± Ä‘á»™ng tá»« tiáº¿ng Anh. Báº¡n tháº¥y nÃ³ cÃ³ á»•n khÃ´ng? Xin hÃ£y giÃºp chÃºng tÃ´i báº±ng cÃ¡ch bÃ¬nh chá»n!",
        waitLoading: "Vui lÃ²ng <span class=lightYellow>Äá»¢I</span> trÃ² chÆ¡i nÃ y táº£i ...ráº¥t Ä‘Ã¡ng Ä‘á»ƒ chá» Ä‘á»£i!",
        surveySound: "Xin hÃ£y giÃºp Ä‘á»¡! Báº¡n Ä‘Ã¡nh giÃ¡ Ã¢m thanh trong trÃ² chÆ¡i nÃ y nhÆ° tháº¿ nÃ o? VÃ­ dá»¥, náº¿u cÃ³ nháº¡c, báº¡n cÃ³ thÃ­ch nÃ³ khÃ´ng?",
        touchDesktopWarning: "LÆ°u Ã½: TrÃ² chÆ¡i nÃ y Ä‘Æ°á»£c thiáº¿t káº¿ Ä‘á»ƒ hoáº¡t Ä‘á»™ng trÃªn mÃ¡y tÃ­nh cÃ³ bÃ n phÃ­m vÃ  chuá»™t. CÃ³ váº» nhÆ° báº¡n Ä‘ang sá»­ dá»¥ng thiáº¿t bá»‹ di Ä‘á»™ng. Nháº¥n <span class=orange>vÃ o Ä‘Ã¢y</span> Ä‘á»ƒ chÆ¡i má»™t trÃ² chÆ¡i tuyá»‡t vá»i khÃ¡c trÃªn trang web nÃ y.",
    },
    zh: {
        thankyou: "è°¢è°¢ï¼",
        oldGame: "è¿™æ˜¯ä¸€ä¸ªæˆ‘ä»¬çè—çš„æ—§æ¸¸æˆï¼ŒçŽ°åœ¨æä¾›å‡ºæ¥æ˜¯ä¸ºäº†ç•™å­˜è®°å¿†ã€‚æ²¡æœ‰å¹¿å‘Šï¼Œè¯·å°½æƒ…äº«å—ï¼",
        helpWithTranslation: "æ‚¨ä¼šè¯´ä¸­æ–‡å—ï¼Ÿä¸Šé¢çš„æ¸¸æˆæè¿°æ˜¯ä»Žè‹±æ–‡è‡ªåŠ¨ç¿»è¯‘è¿‡æ¥çš„ã€‚æ‚¨è§‰å¾—æ€Žä¹ˆæ ·ï¼Ÿè¯·æŠ•ç¥¨å¸®åŠ©æˆ‘ä»¬ï¼",
        waitLoading: "è¯·<span class=lightYellow>ç­‰å¾…</span>æ­¤æ¸¸æˆåŠ è½½...ç»å¯¹å€¼å¾—ï¼",
        surveySound: "è¯·å¸®å¿™ï¼æ‚¨å¦‚ä½•è¯„ä»·è¿™æ¬¾æ¸¸æˆçš„å£°éŸ³ï¼Ÿä¾‹å¦‚ï¼Œå¦‚æžœæœ‰éŸ³ä¹ï¼Œæ‚¨å–œæ¬¢å—ï¼Ÿ",
        touchDesktopWarning: "æ³¨æ„ï¼šæœ¬æ¸¸æˆè®¾è®¡ç”¨äºŽå¸¦æœ‰é”®ç›˜å’Œé¼ æ ‡çš„ç”µè„‘ã€‚æ‚¨ä¼¼ä¹Žæ­£åœ¨ä½¿ç”¨ç§»åŠ¨è®¾å¤‡ã€‚è¯·<span class=orange>ç‚¹å‡»æ­¤å¤„</span>åœ¨æœ¬ç½‘ç«™ä¸ŠçŽ©å¦ä¸€æ¬¾ç²¾å½©çš„æ¸¸æˆã€‚",
    }
};

//dressup counter
var z = localStorage.getItem('dressupCounter');
if (z === null) {
    z = 0;
}

dressupCounter = z;

if (game.dressup) {
    dressupCounter++;
    localStorage.setItem("dressupCounter", dressupCounter);
    console.log("cookie dressupCounter increment");
}

console.log("cookie dressupCounter: " + dressupCounter);



var isSchool = false;
if (window.location.hostname.indexOf("school") > -1 || window.location.hostname.indexOf("math") > -1) {
    isSchool = true;
}

if (game.title.length > 28) {
    infoBoxTitle.style.fontSize = "5vmax";
}

gameMB.innerHTML = game.loadingSizeMB + "MB";

var mSpecial = false;

if (game.title.indexOf("inecra") > -1) {
    mSpecial = true;
}

var cSpecial = false;

if (game.title.indexOf("Code B") > -1) {
    cSpecial = true;
}






//GET OPERATING SYSTEM
//////////////////////

var os = "Other";

var hasTouchPoints = false;
if (navigator.maxTouchPoints > 0) {
    hasTouchPoints = true;
}

var userAgent = navigator.userAgent || navigator.vendor || window.opera;

function getAndroidVersion() {
    var match = userAgent.toLowerCase().match(/android\s([0-9\.]*)/i);
    return match ? parseInt(match[1], 10) : false;
};

function getOperatingSystem() {
    if (/android/i.test(userAgent) && hasTouchPoints) {
        return "Android";
    }
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        return "iOS";
    }
    if (navigator.platform === 'MacIntel' && hasTouchPoints) { //newer iPads
        return "iOS";
    }
    return "Desktop"; //default - will be mostly pcs, macs, linux desktop etc.
}

var os = getOperatingSystem();

if (debug) {
    os = "Android"; //spoof os
}

var shortOS = "OTR";

if (os == "Desktop") { //further sub divide...

    if (userAgent.indexOf("Windows NT 10.0") != -1) {
        //console.log("OS is Windows 10 or 11");
        os += "-winNewest";
        shortOS = "WNN";
    }

    if (userAgent.indexOf("Windows NT 6.") != -1) { //8.1 or 8.0 or 7.0
        //console.log("OS is Windows 7 or 8");
        os += "-win7-8";
        shortOS = "W78";
    }

    if (userAgent.indexOf("Mac") != -1) {
        //console.log("OS is MacOS");
        os += "-macOS";
        shortOS = "MOS";
    }

    if (userAgent.indexOf("CrOS") != -1) {
        //console.log("OS is Chrome OS");
        os += "-chromeOS";
        shortOS = "CRO";
    }

    if (os == "Desktop") { //if still only "Desktop"
        //console.log("OS is unknown Desktop - likely Linux");
        os = "Desktop-other";
        shortOS = "DTO";
    }

}

var touchDevice = false; // could use...  typeof window.orientation == "undefined"
if ((os == "Android" && hasTouchPoints) || os == "iOS") {
    touchDevice = true;
}


if (debug) {
    touchDevice = true; //spoof touchdevice
}








/*
//windows version
var windows10 = false;
var windows11 = false;

navigator.userAgentData.getHighEntropyValues(["platformVersion"])
    .then(ua => {
        if (navigator.userAgentData.platform === "Windows") {
            const majorPlatformVersion = parseInt(ua.platformVersion.split('.')[0]);
            if (majorPlatformVersion >= 13) {
                console.log("Windows 11 or later");
                windows11 = true;
            } else if (majorPlatformVersion > 0) {
                console.log("Windows 10");
                windows10 = true;
            } else {
                console.log("Before Windows 10");
            }
        } else {
            console.log("Not running on Windows");
        }
    });

//console.log("immediate windows10: " + windows10);
//console.log("immediate windows11: " + windows11);
*/

var devory = false;

if (window.location.href.indexOf("?d") > -1) {
    devory = true;
}

if (!game.showBackButton || os == "iOS" || (devory && Math.random() > 0.1)) {
    backButton.style.display = "none";
}

if (!game.showGameEffectsButton) {
    gameEffectsButton.style.display = "none";
}

if (game.walkthrough == "") {
    walkthroughButton.style.display = "none";
}


//OUTPUT CONTROLS
/////////////////

if (!touchDevice) {
    var controlsString = "";

    if (game.source.indexOf("flashloader") > -1) {
        controlsString += "<div id=flash></div>";
    }
    if (game.controls.indexOf("m") > -1) {
        controlsString += "<div id=mouse></div>";
    }
    if (game.controls.indexOf("g") > -1) {
        controlsString += "<div id=gamepad></div>";
    }
    if (game.controls.indexOf("k") > -1) {
        controlsString += "<div id=keyboard></div>";
    }

    //control changes for french users WASD + TFGH

    if (game.keys.includes("!")) {
        game.keys = game.keys.replace("!", "");

        if (shortLang == "fr") {
            const replacements = [
                {
                    pattern: "wasd",
                    replacement: "wasdtfgh"
                },
                {
                    pattern: "wad",
                    replacement: "wadtfh"
                },
                {
                    pattern: "ad",
                    replacement: "adfh"
                },
                {
                    pattern: "wd",
                    replacement: "wdth"
                },
                {
                    pattern: "ws",
                    replacement: "wstg"
                },
                {
                    pattern: "w",
                    replacement: "wt"
                }
            ];

            for (const rep of replacements) {
                if (game.keys.includes(rep.pattern)) {
                    game.keys = game.keys.replace(rep.pattern, rep.replacement);
                    break; // Stop after the first match
                }
            }
        }
    }

    var i;
    var singleKey = "";
    for (i = 0; i < game.keys.length; i++) {

        var keySize = "";
        singleKey = game.keys.slice(i, i + 1);

        switch (singleKey) {
            case "U":
                singleKey = "&uarr;";
                break;
            case "D":
                singleKey = "&darr;";
                break;
            case "L":
                singleKey = "&larr;";
                break;
            case "R":
                singleKey = "&rarr;";
                break;
            case "S": //spacebar
                singleKey = "_";
                keySize = "Large";
                break;
            case "C": //ctrl
                singleKey = "ctrl";
                keySize = "Large";
                break;
            case "V": //alt-ernatiVe
                singleKey = "alt";
                keySize = "Large";
                break;
            case "E": //enter
                singleKey = "&#8626;";
                keySize = "Medium";
                break;
            case "T": //shift
                singleKey = "&#8679;";
                keySize = "Medium";
                break;
            case "B": //tab
                singleKey = "&#8646;";
                keySize = "Medium";
                break;
            default:
                singleKey = singleKey.toUpperCase(); //if not an arrow key, make the letter uppercase
        }

        controlsString += "<div class=key" + keySize + "><div class=keyCharacter>" + singleKey + "</div></div>"
    }
    infoBoxControls.innerHTML = controlsString;
} else {
    infoBoxControls.style.display = "none";
}

//for long titles
if (game.title.length > 24) {
    infoBoxTitle.style.fontSize = "4vmax";
}

if (game.title.length > 30) {
    infoBoxTitle.style.fontSize = "3.5vmax";
}

if (game.loadingSeconds == "auto") { //if game loading time is not specified ('auto' is used) then calculate based on game size
    game.loadingSeconds = game.loadingSizeMB;
    if (game.loadingSeconds < 6) {
        game.loadingSeconds = 6;
    }
    if (game.loadingSeconds > 12) {
        game.loadingSeconds = 12;
    }
}
game.loadingSeconds += "s";

spinner.style.animation = "spinner 2s linear forwards infinite, spinnerRemove 0s " + game.loadingSeconds + " linear forwards";
playButton.style.animation = "playButtonShow 0s " + game.loadingSeconds + " linear forwards, shake1 1s 15s cubic-bezier(0.36, 0.07, 0.19, 0.97)";
infoBoxLoadingBar.style.animation = "infoBoxLoadingBar " + game.loadingSeconds + " 1.5s linear forwards";

//fix 'click' and tap' text in description

if (touchDevice) {
    game.enDescription = game.enDescription.replace(/clicking/g, "tapping");
    game.enDescription = game.enDescription.replace(/Clicking/g, "Tapping");
    game.enDescription = game.enDescription.replace(/click/g, "tap");
    game.enDescription = game.enDescription.replace(/Click/g, "Tap");
    game.enDescription = game.enDescription.replace(/clicks/g, "taps");
    game.enDescription = game.enDescription.replace(/Clicks/g, "Taps");
    game.enDescription = game.enDescription.replace(/mouze/g, "finger");
}

game.enDescription = game.enDescription.replace(/mouze/g, "mouse");
game.enDescription = game.enDescription.replace(/OGKA/g, "This is a treasured old game we're making available to keep memories alive. There are no ads. Enjoy!");
game.enDescription = game.enDescription.replace(/JS13K/g, "This extraordinary game was coded in just 13kb for a competition. Genius-level programming. There are no ads. Enjoy!");

if (british) { //us -> british
    game.enDescription = game.enDescription.replace(/Color/g, "Colour");
    game.enDescription = game.enDescription.replace(/color/g, "colour");
    game.enDescription = game.enDescription.replace(/favorite/g, "favourite");
    game.enDescription = game.enDescription.replace(/flavor/g, "flavour");
    game.enDescription = game.enDescription.replace(/armor/g, "armour");
    game.enDescription = game.enDescription.replace(/defense/g, "defence");
    game.enDescription = game.enDescription.replace(/donut/g, "doughnut");
}

//TOUCH-DESKTOP WARNING
///////////////////////

var deviceCompatabilityWarning = "";
var deviceCompatabilityWarningEN = "";
var clickHereURL = "https://www.friv.com/";

if (isSchool) {
    clickHereURL = "https://www.friv4school.com/";
}

if (touchDevice == true && game.desktopOnly) {

    if (localizedText[shortLang]) {
        deviceCompatabilityWarning = "<div class=red><a href='" + clickHereURL + "'>" + localizedText[shortLang].touchDesktopWarning + "</a></div>";
        deviceCompatabilityWarningEN = "<div class=red><a href='" + clickHereURL + "'>" + localizedText["en"].touchDesktopWarning + "</a></div>";
    } else {
        console.warn(`Language code "${unknownLanguage}" not found.`);
    }

}









/////////////////////////////////




//STARS RATINGS
///////////////

document.addEventListener('DOMContentLoaded', () => {
    const userStarRatingDiv = document.getElementById('userStarRating');

    if (!userStarRatingDiv) {
        console.log("The #userStarRating div was not found in the HTML. Cannot display stars.");
        return;
    }

    const schemaScript = document.querySelector('script[type="application/ld+json"]');


    if (userStarRatingDiv && touchDevice) {
        orientationIconPortrait.style.marginTop = "9vmin";
        orientationIconLandscape.style.marginTop = "9vmin";

    }

    if (!schemaScript) {
        console.log("Schema JSON-LD script not found on the page.");
        userStarRatingDiv.style.display = "none";
        //userStarRatingDiv.textContent = "Rating data not found.";
        return;
    }

    let ratingValue;
    let bestRating = 5; // Default to 5 if not explicitly in schema
    let ratingCount;

    try {
        const schemaData = JSON.parse(schemaScript.textContent);

        if (schemaData.aggregateRating) {
            ratingValue = schemaData.aggregateRating.ratingValue;
            ratingCount = schemaData.aggregateRating.ratingCount;
            if (schemaData.aggregateRating.bestRating) {
                bestRating = schemaData.aggregateRating.bestRating;
            }
        } else {
            console.log("aggregateRating object not found in schemaData.");
            userStarRatingDiv.style.display = "none";
            //userStarRatingDiv.textContent = "Rating unavailable (no aggregateRating).";
            return;
        }

        if (typeof ratingValue === 'undefined' || ratingValue === null) {
            console.log("ratingValue not found in schemaData.aggregateRating.");
            userStarRatingDiv.style.display = "none";
            //userStarRatingDiv.textContent = "Rating unavailable.";
            return;
        }
    } catch (error) {
        console.log("Error parsing schema or accessing rating value:", error);
        userStarRatingDiv.style.display = "none";
        //userStarRatingDiv.textContent = "Error loading rating.";
        return;
    }

    // --- Create Stars ---
    const maxStarsToDisplay = 5; // We will always display 5 stars (filled or empty)
    const fullStarIcon = 'â˜…';
    const emptyStarIcon = 'â˜†';

    // Normalize the ratingValue to a 5-star scale
    // If ratingValue is 4.9 and bestRating is 5, scaledRating is 4.9
    // If ratingValue was 9.9 and bestRating was 10, scaledRating would be (9.9/10)*5 = 4.95
    const scaledRating = (ratingValue / bestRating) * maxStarsToDisplay;

    // Round the scaled rating to the nearest half-star for visual representation
    const roundedScaledRating = Math.round(scaledRating * 2) / 2;

    // Add the numerical rating and count for clarity
    //userStarRatingDiv.innerHTML += ` <span class="rating-number">(${ratingValue} / ${bestRating}) with ${ratingCount} reviews</span>`; //full
    userStarRatingDiv.innerHTML += `<span class="rating-number">${ratingValue.toFixed(1)}</span> `;

    for (let i = 1; i <= maxStarsToDisplay; i++) {
        if (i <= roundedScaledRating) {
            // Full star
            userStarRatingDiv.innerHTML += `<span class="star full-star">${fullStarIcon}</span>`;
        } else if (i - 0.5 === roundedScaledRating) {
            // Half star (visually, we'll use a full star icon and maybe differentiate with CSS)
            // For a true half star, you might use a specific half-star character or more complex CSS gradient.
            // For Unicode, `&#x2605;` (black star) or `&#x2606;` (white star) are options.
            // Or you could use a FontAwesome icon or similar.
            // Sticking to single icon for simplicity, color will differentiate.
            userStarRatingDiv.innerHTML += `<span class="star half-star">${fullStarIcon}</span>`;
        } else {
            // Empty star
            userStarRatingDiv.innerHTML += `<span class="star empty-star">${emptyStarIcon}</span>`;
        }
    }




    // --- Hue Rotation on Hover ---
    const stars = userStarRatingDiv.querySelectorAll('.star');

    userStarRatingDiv.addEventListener('mouseover', () => {
        stars.forEach(star => {
            const randomHue = Math.floor(Math.random() * 360); // 0 to 359 degrees
            star.style.filter = `hue-rotate(${randomHue}deg)`;
            star.style.transition = 'filter 0.3s ease-out';
        });
    });

    userStarRatingDiv.addEventListener('mouseout', () => {
        stars.forEach(star => {
            star.style.filter = 'hue-rotate(0deg)'; // Revert to original hue
        });
    });

});







var translationHelpRequest = "";

var limitedShortLang = shortLang;

var showingTranslationPrompt = false;

var balancingValue = 0.9;

//if (shortLang == "es") {
//    balancingValue = 0.9;
//}

const languagesToCheck = ["ar", "az", "bg", "bs", "ca", "cs", "da", "de", "el", "es", "et", "fa", "fi", "fr", "he", "hi", "hr", "hu", "hy", "id", "it", "ja", "ka", "ko", "lt", "lv", "mk", "ms", "nb", "nl", "pl", "pt", "ro", "ru", "sk", "sl", "sq", "sr", "sv", "tl", "th", "tr", "uk", "ur", "uz", "vi", "zh"];

const languagesToCombine = ["az", "bg", "bs", "ca", "cs", "et", "fa", "fi", "hi", "hu", "hy", "ja", "ka", "ko", "lt", "lv", "mk", "ms", "nb", "nl", "sl", "sq", "sr", "sv", "tl", "uk", "ur", "uz", "vi", "zh"]; //combined for now

if (languagesToCombine.includes(shortLang)) {
    limitedShortLang = "xx";
}

if ("esDescription" in game && gamePlays > 6 && game.translationPleaseHelp && languagesToCheck.includes(shortLang) && deviceCompatabilityWarning == "" && Math.random() > balancingValue) { //esDescription used as proxy for all non-en languages

    showingTranslationPrompt = true;

    setTimeout(function () {
        infoBoxTitle.style.cursor = "default";
    }, 500);


    //shortLang = "pl";
    console.log("Will run translation vote rating. shortlang: " + shortLang + " limitedShortlang: " + limitedShortLang);

    translationHelpRequest = "<div id=translationDiv class=cyan>" + localizedText[shortLang].helpWithTranslation + "<br><span id=spare2ThumbsUp>ðŸ‘</span>&nbsp;&nbsp;&nbsp;&nbsp;<span id=spare2ThumbsDown>ðŸ‘Ž</span></div>";

    //add listeners when page is loaded
    document.addEventListener('DOMContentLoaded', function () {
        const spare2ThumbsUp = document.getElementById('spare2ThumbsUp'); // Assuming you have IDs
        const spare2ThumbsDown = document.getElementById('spare2ThumbsDown');

        if (spare2ThumbsUp && spare2ThumbsDown) {
            spare2ThumbsUp.addEventListener('click', translationThumbsUp);
            spare2ThumbsDown.addEventListener('click', translationThumbsDown);
        } else {
            console.error("One or both elements not found after DOMContentLoaded");
        }
    });

}

function translationThumbsUp() {

    gtag('event', "TransUpVote-" + limitedShortLang + "-" + gameTitleTruncated);

    console.log("TransUpVote-" + limitedShortLang + "-" + gameTitleTruncated);

    translationDiv.innerHTML = localizedText[shortLang].thankyou;

    setTimeout(function () {
        translationDiv.innerHTML = "&nbsp;";
    }, 3000);

}

function translationThumbsDown() {

    gtag('event', "TransDownVote-" + limitedShortLang + "-" + gameTitleTruncated);

    console.log("TransDownVote-" + limitedShortLang + "-" + gameTitleTruncated);

    translationDiv.innerHTML = localizedText[shortLang].thankyou;

    setTimeout(function () {
        translationDiv.innerHTML = "&nbsp;";
    }, 3000);

}









if (game.translationPleaseHelp && deviceCompatabilityWarning == "") {


}


//GAME LOADING SIZE WARNING
///////////////////////////

var loadingSizeWarning = "";
var loadingSizeWarningEN = "";

if (game.loadingSizeMB > 20 && localizedText[shortLang].waitLoading) {
    loadingSizeWarning = " " + localizedText[shortLang].waitLoading;
    loadingSizeWarningEN = " " + localizedText["en"].waitLoading;
}

//promo of site
var promoText = [
    ["ðŸ˜ You are on the genuine FrivÂ® - yay! You can be 100% sure when playing " + game.title + " or any of our games, that we'll NEVER interrupt your game to show you an ad. Yay again!"],
    ["ðŸ˜ Other sites interrupt gameplay and make you sit through video ads. At Friv we'll NEVER do that - it's plain rude. If your friends don't already know about Friv, please tell them!"],
    ["ðŸ˜ƒ You are smart. You deserve a trophy. ðŸ† You are playing " + game.title + " at friv.com where there are no ad interruptions. EVER. If you like Friv, please spread the word. Thank you!"],
    ["ðŸ˜‡ We value you. We think you're amazing ...a bit special even. That's why you can play " + game.title + " or any of the games on Friv without any ad interruptions, EVER!"],
    ["ðŸ˜ƒ We love our loyal users. We want you to enjoy playing " + game.title + " and all our games without ever being nagged. We proudly give you the Friv no in-game ads GUARANTEE! ðŸ“"],
    ["ðŸ˜ƒ At Friv we love our website but we don't have a lot of money to spend advertising it. If you can, please tell your friends and help the site grow. ðŸ“ˆ Thank you!"],
    ["ðŸ˜‚ Please spread the word! Wear a sandwich board reading &quot;I LOVE FRIV!&quot; into town. Or maybe repaint ðŸ–Œï¸ your (Dad's) car with Friv styling! ðŸ˜‰"],
    ["ðŸ˜ Please spread the word about Friv! Before playing " + game.title + ", kindly throw open your windows and shout &quot;I LOVE FRIV!&quot;."],
    ["ðŸ˜ƒ If you like Friv and you enjoy playing " + game.title + ", please tell your friends in person, or on WhatsApp / Facebook / Instagram / YouTube / X / TikTok etc. Thank you!"],
    ["ðŸ˜œ Here's something, but you have to keep it WAY more secret than we are. On the Friv menu page, click on the logo 10 times, and you will get extra games!"],
    ["ðŸ˜œ Friv is finally on TikTok! Find us @friv ...we'd be so grateful if you would follow us and like our videos! Thank you!"],
    ["ðŸ˜ The more people who play on Friv, the more great games we can add. Please tell your friends!"],
    ["ðŸ˜ Want more games? ...Please tell your friends about Friv. The more players we have, the more great games we can add!"],
];

setTimeout(function () {
    if (!isSchool && gamePlays > 10 && Math.random() > 0.9 && shortLang == "en") {
        game.enDescription = promoText[Math.floor(Math.random() * promoText.length)];
        infoBoxDesc.innerHTML = game.enDescription + loadingSizeWarning + deviceCompatabilityWarning + translationHelpRequest;
    }
}, 120000); //15000 - effectively disabled during voting time

var chosenGameDescription = game.enDescription;






//multilanguage override
//shortLang = "es";

console.log("Running multi-language section...");



var altLangAvailable = false;

const supportedLanguages = ["ar", "az", "bg", "bs", "ca", "cs", "da", "de", "el", "es", "et", "fa", "fi", "fr", "he", "hi", "hr", "hu", "hy", "id", "it", "ja", "ka", "ko", "lt", "lv", "mk", "ms", "nb", "nl", "pl", "pt", "ro", "ru", "sk", "sl", "sq", "sr", "sv", "tl", "th", "tr", "uk", "ur", "uz", "vi", "zh"]; //47

function updateGameDescription() {
    supportedLanguages.forEach(checkLangDescriptions);
}

function checkLangDescriptions(testLang) {
    //if (game.hasOwnProperty(eval(testLang+ "Description") && testLang== shortLang)) {
    console.log("Running checkLangDescriptions on: " + testLang);
    if (eval("game." + testLang + "Description") !== undefined && testLang == shortLang) {
        console.log("Language: " + testLang + " description is present and is the same as shortLang.");
        altLangAvailable = true;
        chosenGameDescription = eval("game." + testLang + "Description");

        //chosenGameDescription = chosenGameDescription.replace(/13KB/g, localizedText[shortLang].tinyGame);

        infoBoxTitle.style.cursor = "cell";

        infoBoxDesc.innerHTML = chosenGameDescription + loadingSizeWarning + deviceCompatabilityWarning + translationHelpRequest;

        resetInfoBoxDescAnim();
    }
}







var doTextSizeChange = true;

function checkDescLengthAndResize() {
    if (doTextSizeChange) {
        if (infoBoxDesc.textContent.length > 250) {
            infoBoxDesc.style.fontSize = "1.7vmax";
        } else if (infoBoxDesc.textContent.length > 220) {
            infoBoxDesc.style.fontSize = "1.9vmax";
        } else {
            infoBoxDesc.style.fontSize = "2.5vmax"; //default
        }
        doTextSizeChange = false;
    }
}

function resetInfoBoxDescAnim() {

    requestAnimationFrame(() => {
        setTimeout(() => {
            infoBoxDesc.style.animationName = "textFadeIn";
        }, 100);
    });
}

updateGameDescription();

infoBoxTitle.onmouseover = function () {

    if (!showingTranslationPrompt) {

        infoBoxDesc.innerHTML = game.enDescription + " " + loadingSizeWarningEN + deviceCompatabilityWarningEN; //re-do for always english

        if (altLangAvailable) {
            infoBoxDesc.style.animationName = "none";
            infoBoxDesc.style.animationDelay = "0s";
            resetInfoBoxDescAnim();
        }
        checkDescLengthAndResize();

    }

};

infoBoxTitle.onmouseout = function () {

    if (!showingTranslationPrompt) {

        if (altLangAvailable) {
            infoBoxDesc.style.animationName = "none";
            infoBoxDesc.style.animationDelay = "0s";
        }
        updateGameDescription();
        checkDescLengthAndResize();

    }

};

infoBoxTitle.innerHTML = game.title;
infoBoxDesc.innerHTML = chosenGameDescription + loadingSizeWarning + deviceCompatabilityWarning + translationHelpRequest;
checkDescLengthAndResize();

/////////////////////////////////////////// BIT OF FUN - RANDOM TEXT EFFECT
//character replace function
function setCharAt(str, index, chr) {
    if (index > str.length - 1) return str;
    return str.substr(0, index) + chr + str.substr(index + 1);
}

//all permissable characters   
var chars = "!.?&'-: abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890Ã¼";

var newGameName = "";
var stringLength = game.title.length;
var testChar1 = "";
var testChar2 = "";

//generate random string of the same length as the game name
var i;
for (i = 0; i < game.title.length; i++) {
    newGameName += chars.substr((Math.floor(Math.random() * chars.length)), 1);
}

var textTimer;
if (game.title.length < 27) { //exclude effect for 2-line game titles
    setTimeout(function () {
        var textTimer = setInterval(function () {
            blastText()
        }, 100);
    }, 22000);
}

//var textTimer = setInterval(function(){ blastText() }, 100);   

function blastText() {

    for (i = 0; i < 200; i++) { //to speed up operation, do x loops each call

        //generate random character index
        randCharIndex = Math.floor(Math.random() * stringLength);

        //get random chars
        testChar1 = chars.substr((Math.floor(Math.random() * chars.length)), 1); //random character from the full list of characters
        testChar2 = game.title.substr(randCharIndex, 1); //random character from the game name

        //replace character if correct
        if (testChar1 == testChar2) {
            newGameName = setCharAt(newGameName, randCharIndex, testChar1); //if there is a match, update newGameName with the match
        }

        //write one random new character in each cycle
        if (newGameName.substr(randCharIndex, 1) != game.title.substr(randCharIndex, 1)) {
            newGameName = setCharAt(newGameName, randCharIndex, testChar1);
        }

        //when matching string is found, stop operation
        if (newGameName == game.title) {
            clearInterval(textTimer);
        }

        infoBoxTitle.innerHTML = newGameName;

    } //end for

} // end func

///////////////////////////////////////////

var requestFullscreen = function (ele) {
    if (ele.requestFullscreen) {
        ele.requestFullscreen();
    } else if (ele.webkitRequestFullscreen) {
        ele.webkitRequestFullscreen();
    } else if (ele.mozRequestFullScreen) {
        ele.mozRequestFullScreen();
    } else if (ele.msRequestFullscreen) {
        ele.msRequestFullscreen();
    } else {
        console.log('Fullscreen API is not supported.');
    }
};

var exitFullscreen = function () {
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
    } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
    } else {
        console.log('Fullscreen API is not supported.');
    }
};

//currently an unused feature - check its use with future games
var allowFullScreen = true;
//if (game.title == "Algerian Solitaire"){
//    allowFullScreen = false;
//}

//when user clicks to play game (remove loading overlay, enter fullscreen etc.)
loadingBox.addEventListener('click', function (e) {
    loadingOverlay.style.display = "none";
    backButton.style.animationPlayState = "running";
    gameEffectsButton.style.animationPlayState = "running";
    walkthroughButton.style.animationPlayState = "running";

    //ios full screen seems to cause problems, so fullscreen is disabled in iOS right now
    if (os.indexOf("iOS") == -1 && !mSpecial && !cSpecial && allowFullScreen && !devory) {
        e.preventDefault();
        requestFullscreen(document.documentElement);

        setTimeout(function () {
            fullscreenListeners();
        }, 1000);
    }

    //if needed, check orientation of game start, then listen for device orientation change. Some games "autoDetect" detect, others do not and are "noDetect" games.
    if (((game.orientation == "Portrait") || (game.orientation == "Landscape")) && (game.orientationAdviceRequired)) {
        checkOrientation();
        window.addEventListener('orientationchange', checkOrientation);
    }
    scaleGame();

    if (mSpecial) {
        window.open(atob("aHR0cHM6Ly9jbGFzc2ljLm1pbmVjcmFmdC5uZXQv"), "_blank");
    }

    if (cSpecial && shortLang == "en") {
        window.open(atob("aHR0cHM6Ly93d3cuZ29vZ2xlLmNvbS9sb2dvcy8yMDE3L2xvZ28xNy9sb2dvMTcuaHRtbD9obD1lbg=="), "_blank");
    }

    if (cSpecial && shortLang == "es") {
        window.open(atob("aHR0cHM6Ly93d3cuZ29vZ2xlLmNvbS9sb2dvcy8yMDE3L2xvZ28xNy9sb2dvMTcuaHRtbD9obD1lcw=="), "_blank");
    }

});

//if on mobile, run game orientation icon animation yyy
if (touchDevice || debug == true) {
    if (game.orientation == "Landscape") {
        orientationIconLandscape.style.animationPlayState = "running";
    } else {
        orientationIconPortrait.style.animationPlayState = "running";
    }
}

//if on mobile AND user has wrong orientation, flash icon at x seconds
setTimeout(function () {
    if (os == "Android" || debug == true) {
        if ((screen.width < screen.height) && game.orientation == "Landscape") {
            orientationIconLandscape.style.animation = "brightFlash 3s forwards";
        }
        if ((screen.width > screen.height) && game.orientation == "Portrait") {
            orientationIconPortrait.style.animation = "brightFlash 3s forwards";
        }
    }
    if (os == "iOS") {
        if ((window.orientation == 0 || window.orientation == 180) && game.orientation == "Landscape") {
            orientationIconLandscape.style.animation = "brightFlash 3s forwards";
        }
        if ((window.orientation == 90 || window.orientation == -90) && game.orientation == "Portrait") {
            orientationIconPortrait.style.animation = "brightFlash 3s forwards";
        }
    }
}, 8000);

//if browser somehow exits fullscreen (non iOS) display button to allow user to click and go into fullscreen again, then remove button
if (os != "iOS" && allowFullScreen) {
    fullScreenButton.addEventListener('click', function (e) {
        e.preventDefault();
        requestFullscreen(document.documentElement);
        fullScreenButton.style.display = "none";
    });
}

var classicMenu = false;

var returnURL = "https://www.friv.com/";

//show new games to desktop players - did not noticeably increase performance
//if (day % 2 == 0 && os.indexOf("Desktop") > -1) { //if day is even
//    returnURL = "https://www.friv.com/new.html";
//}

if (isSchool || gamePlays == 23) {
    gamePlaysIncrement();
    returnURL = "https://www.friv4school.com/";
}

if (window.location.href.indexOf("?f") > -1) { //return urls ?f = friv.com/old |
    returnURL = "https://www.friv.com/old/";
    classicMenu = true;
}

if (window.location.href.indexOf("?a") > -1) {
    returnURL = "https://www.frivantiguo.net/";
    classicMenu = true;
}
if (window.location.href.indexOf("?t") > -1) {
    returnURL = "https://www.frivantigo.net/";
    classicMenu = true;
}
if (window.location.href.indexOf("?s") > -1) {
    returnURL = "https://www.frivclasico.co/";
    classicMenu = true;
}
if (window.location.href.indexOf("?c") > -1) {
    returnURL = "https://www.frivclassic.com/";
    classicMenu = true;
}
if (window.location.href.indexOf("?r") > -1) {
    returnURL = "https://www.frivclassic.org/";
    classicMenu = true;
}
if (window.location.href.indexOf("?l") > -1) {
    returnURL = "https://www.frivlegend.com/";
    classicMenu = true;
}
if (window.location.href.indexOf("?v") > -1) {
    returnURL = "https://www.frivoriginal.co/";
    classicMenu = true;
}
if (window.location.href.indexOf("?i") > -1) {
    returnURL = "https://www.frivoriginal.org/";
    classicMenu = true;
}
if (window.location.href.indexOf("?n") > -1) {
    returnURL = "https://www.oldfriv.net/";
    classicMenu = true;
}
if (window.location.href.indexOf("?m") > -1) {
    returnURL = "https://www.morefriv.com/";
}
if (window.location.href.indexOf("?p") > -1) {
    returnURL = "https://www.frivplus.com/";
}

// frivantiguo.net - frivclasico.co - frivclassic.com - frivclassic.org - frivlegend.com - frivoriginal.co - frivoriginal.org - oldfriv.net - oldfriv.site - morefriv.com - frivplus.com

setTimeout(function () {

    backButton.addEventListener('click', function (e) {

        if (os != "iOS" && allowFullScreen) {
            e.preventDefault();
            exitFullscreen();
        }

        window.location.assign(returnURL);
    });

}, 999);

walkthroughButton.addEventListener('click', function (e) {
    window.open(game.walkthrough);
});

//listen for any (unexpected) screen change and make full screen button visible  
//delay added to prevent showing when user clicks back button
function fullscreenListeners() {
    //as listening for fullscreenchange seems unreliable (Android) this simpler solution works for all cases 
    setInterval(function () {
        //if (window.innerHeight == screen.height) {
        if (innerHeight / screen.height > 0.9) {
            innerHeight / screen.height
            fullScreenButton.style.display = "none";
            //console.log("browser is fullscreen (or close to)");
        }
        if (innerHeight / screen.height < 0.90 && os.indexOf("iOS") == -1) { //check it is STILL the case (timeout)
            fullScreenButton.style.display = "block";
            //console.log("browser is windowed");
        }
    }, 1000);

}

//repeatedly focus game to ensure correct start and continued play
setInterval(function () {
    gameBox.focus()
}, 500);

function checkOrientation() {
    setTimeout(function () {
        if (os == "iOS") {
            if ((window.orientation == 90 || window.orientation == -90) && game.orientation == "Landscape") {
                orientationOverlay.style.display = "none";
            }
            if ((window.orientation == 0 || window.orientation == 180) && game.orientation == "Landscape") {
                orientationOverlay.style.display = "block";
                removeorientationOverlay()
            }
            if ((window.orientation == 90 || window.orientation == -90) && game.orientation == "Portrait") {
                orientationOverlay.style.display = "block";
                removeorientationOverlay()
            }
            if ((window.orientation == 0 || window.orientation == 180) && game.orientation == "Portrait") {
                orientationOverlay.style.display = "none";
            }
        }

        if (os == "Android") {
            if ((screen.width > screen.height) && game.orientation == "Landscape") {
                orientationOverlay.style.display = "none";
            }
            if ((screen.width < screen.height) && game.orientation == "Landscape") {
                orientationOverlay.style.display = "block";
                removeorientationOverlay()
            }
            if ((screen.width > screen.height) && game.orientation == "Portrait") {
                orientationOverlay.style.display = "block";
                removeorientationOverlay()
            }
            if ((screen.width < screen.height) && game.orientation == "Portrait") {
                orientationOverlay.style.display = "none";
            }
        }
    }, 500);
}

//in case orientationOverlay blocks game, remove after x seconds
function removeorientationOverlay() {
    setTimeout(function () {
        orientationOverlay.style.display = "none";
    }, 3000);
}

function scaleGame() {
    gameBox.style.height = (window.innerHeight * 1) + "px";
    gameBox.style.width = (window.innerWidth * 1) + "px";
}

window.addEventListener('resize', () => {
    scaleGame();
});

gameBox.src = game.source;

//once game source specified, scale game (important for Chrome with loading flash)
scaleGame();

//overlay and flip effects etc.
effectsCounter = 0;
gameEffectsButton.addEventListener("click", function () {

    gameBox.style.transition = "1s";

    switch (effectsCounter) {
        case 0:
            gameEffectsButton.style.animation = "none";
            gameEffectsButton.style.right = "0";
            gameEffectsIndicator.style.opacity = "0.5";
            gameEffectsButton.style.opacity = "0.5";

            //aaa-disabled-for-now
            //gameOverlay.style.backgroundImage = "none";
            //analytics for those starting cycle
            //gtag('event', ('Effects Start : ' + game.title), {
            //    'event_category': 'Navigation',
            //    'event_label': 'Game Effects'
            //});

            break;
        case 1:
            gameOverlay.style.backgroundImage = "url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAADCAYAAABWKLW/AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMDY3IDc5LjE1Nzc0NywgMjAxNS8wMy8zMC0yMzo0MDo0MiAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTUgTWFjaW50b3NoIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjI4RkZBQTgzNzg1NzExRTU4NTQyODc3OUM4MTZGMUREIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjI4RkZBQTg0Nzg1NzExRTU4NTQyODc3OUM4MTZGMUREIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MjhGRkFBODE3ODU3MTFFNTg1NDI4Nzc5QzgxNkYxREQiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MjhGRkFBODI3ODU3MTFFNTg1NDI4Nzc5QzgxNkYxREQiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz66uHInAAAAIUlEQVR42mL5//8/AyMj42YGIGBigABfEMEIkoEBgAADAKvuBwVS8BAjAAAAAElFTkSuQmCC)";
            gameOverlay.style.backgroundSize = "3px 3px";
            break;
        case 2:
            gameOverlay.style.backgroundImage = "linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.2),rgba(0,0,0,0.0))";
            gameOverlay.style.backgroundSize = "100% 0.5%";
            break;
        case 3:
            gameOverlay.style.backgroundImage = "none";
            gameBox.style.filter = "hue-rotate(60deg)";
            break;
        case 4:
            gameBox.style.filter = "hue-rotate(120deg)";
            break;
        case 5:
            gameBox.style.filter = "hue-rotate(180deg)";
            break;
        case 6:
            gameBox.style.filter = "hue-rotate(240deg)";
            break;
        case 7:
            gameBox.style.filter = "blur(0.5vmin)";
            break;
        case 8:
            gameBox.style.filter = "blur(2vmin)";
            break;
        case 9:
            gameBox.style.filter = "none";
            gameBox.style.transform = "skewX(15deg)";
            break;
        case 10:
            gameBox.style.transform = "skewX(-15deg)";
            break;
        case 11:
            gameBox.style.transform = "scale(-1,-1)";
            break;
        case 12:
            gameBox.style.transform = "scaleX(-1)";
            break;
        case 13:
            gameBox.style.transform = "scaleY(-1)";
            break;
        case 14:
            gameBox.style.transform = "none";
            gameBox.style.filter = "grayscale(100%)";
            break;
        case 15:
            gameBox.style.filter = "sepia(100%)";
            break;
        case 16:
            gameBox.style.filter = "contrast(200%)";
            break;
        case 17:
            gameBox.style.filter = "brightness(50%)";
            break;
        case 18:
            gameBox.style.filter = "invert(100%)";
            break;
        case 19:
            gameBox.style.filter = "none";
            gameBox.style.animation = "shake2 1s infinite";
            break;
        case 20:
            gameBox.style.animation = "shake3 1s infinite";
            break;
        case 21:
            gameBox.style.animation = "rock 1s ease-in-out alternate infinite";
            break;
        case 22:
            gameBox.style.animation = "roll 10s linear infinite";

            //aaa-disabled-for-now
            //analytics for those seeing complete cycle
            //gtag('event', ('Effects Cycle'), {
            //    'event_category': 'Navigation',
            //    'event_label': 'Game Effects'
            //});
            break;
        case 23:
            gameBox.style.animation = "none";
            effectsCounter = 0;
            break;
        default:
    }
    gameEffectsIndicator.innerHTML = effectsCounter;
    effectsCounter++;
});









//TEST FOR IFRAMES
//////////////////
//console.log("Testing Framing");

var externallyFramed = false;
(function () {
    try {
        externallyFramed = top.location.host != location.host;
    } catch (err) {
        externallyFramed = true;
    }
    if (externallyFramed) {
        //top.location = location;
        console.log("Game EF."); //external framing
        console.log(document.referrer);
    } else {
        //console.log("Game NOT EF.");
    }
})();


let debugString = "Debugging: ";









//////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////









//ANALYTICS
///////////


///set up analytics
var imported = document.createElement('script');
imported.src = 'https://www.googletagmanager.com/gtag/js';
document.head.appendChild(imported);

window.dataLayer = window.dataLayer || [];

function gtag() {
    dataLayer.push(arguments);
}

gtag('js', new Date());




var GA4ID = "G-Q1SE2SYDTW";

var sessionExpiryTime = 180000;

var gameType = "NM"; //normal

if (game.spare == 1) { //extra game
    gameType = "EX";
}

if (isSchool && game.spare == 2) { //worthy game
    sessionExpiryTime = 100000; //100 seconds
    gameType = "WT";
}

if (game.spare == 3) { //test game
    gameType = "TS";
}

if (game.spare == 7) { //test game
    gameType = "T7";
}

if (game.spare == 8) { //test game
    gameType = "T8";
}

if (game.spare == 9) { //test game
    gameType = "T9";
}

if (isSchool && game.spare == 4) { //school test game
    sessionExpiryTime = 100000; //100 seconds
    gameType = "ST";
}

if (classicMenu) {
    sessionExpiryTime = 180000;
    gameType = "CM";
}


var siteID = "F";

if (isSchool) {
    siteID = "S";
}

const cohort = 5;


debugString += "GA4ID:" + GA4ID + " | ";

gtag('config', GA4ID, {
    'send_page_view': false
});

//original ipad
if (/iPad/.test(userAgent)) {
    shortOS = "IPD";
}

//check for newer iPads etc.
if (navigator.platform === 'MacIntel' && hasTouchPoints) { //newer iPads
    shortOS = "IPN";
}

//check for newer iPhones and iPodTouch etc.
if (/iPhone|iPod/.test(userAgent)) {
    shortOS = "IPH";
}

//check for Amazon tablets
if (/silk/i.test(userAgent)) {
    shortOS = "SLK";
}

//break out android versions
if (os == "Android") {

    var androidVersionTruncated = getAndroidVersion();
    shortOS = "ANN";

    if (androidVersionTruncated == 9 || androidVersionTruncated == 10) {
        shortOS = "ANM";
    }

    if (androidVersionTruncated >= 11) {
        shortOS = "ANH";
    }
}


//SEND EVENTS
/////////////

var gameTitleTruncated = game.title.replace(/ /g, "").replace(/'/g, "").replace(/\./g, "").replace(/!/g, ""); //remove any spaces and apostrophies etc.

gameTitleTruncated = gameTitleTruncated.replace(/AndWatergirl/g, "").replace(/Scavenger/g, "Sc").replace(/Difference/g, "Diff").replace(/CarParking/g, "CarPark").replace(/ThroatSurgery/g, "Throat").replace(/ElephantPuzzle/g, "Elephant"); //special exception for long game names

if (gameTitleTruncated.length > 23) { //for long game names, remove some vowels - was 18
    gameTitleTruncated = gameTitleTruncated.replace(/a/g, "").replace(/e/g, "");
}

gameTitleTruncated = gameTitleTruncated.slice(0, 21); //trim whatever remains down to size - was 16

if (gamePlays > 2) {

    var submitString1 = siteID + cohort + "-" + shortOS + "-";
    var submitString2 = gameType + "-" + gameTitleTruncated;

    //add fix for iphone 'reload' games here

    gtag('event', submitString1 + "LD-" + submitString2); //on game load

    //for analytics purposes...
    if (sessionExpiryTime == 100000) {
        sessionExpiryTime = 180000;
    }

    setTimeout(function () {
        gtag('event', submitString1 + "E" + (sessionExpiryTime / 1000) + "-" + submitString2);
    }, sessionExpiryTime);

    setTimeout(function () {
        gtag('event', submitString1 + "E" + ((sessionExpiryTime * 2) / 1000) + "-" + submitString2);
    }, sessionExpiryTime * 2);

    setTimeout(function () {
        gtag('event', submitString1 + "E" + ((sessionExpiryTime * 3) / 1000) + "-" + submitString2);
    }, sessionExpiryTime * 3);

    //aaa-disabled-for-now
    //function recordRightClick() {
    //    gtag('event', ("Right Click : " + game.title), {
    //        'event_category': 'Debugging',
    //        'event_label': ('GameA : Right Click : ' + os)
    //    });
    //}

}

//record games without full translations
//console.log("game.faDescription: " + game.faDescription)

//if (game.faDescription == undefined && Math.random() > 0.0) {
//    console.log("fa-translation-needed");
//    gtag('event', "TransReqY-fa: " + gameTitleTruncated);
//}

//if (game.esDescription == undefined && Math.random() > 0.0) {
//    console.log("es-translation-needed");
//    gtag('event', "TransReqY-es: " + gameTitleTruncated);
//}

//check if game page has multi-language translation
///////////////////////////////////////////////////
if (Object.keys(game).length < 25) {
    console.log("Language Translation Required");
    gtag('event', "TransRequired: " + gameTitleTruncated);
}

//check if game page has schema
///////////////////////////////
function isSchemaPresent(mimeType) {
    // document.querySelector() returns the first element that matches the specified CSS selector.
    // The selector looks for a <script> element whose 'type' attribute is exactly the given mimeType.
    return document.querySelector('script[type="' + mimeType + '"]') !== null;
}

var schemaMimeType = 'application/ld+json';

if (isSchemaPresent(schemaMimeType)) {
    console.log('The page contains a <script type="' + schemaMimeType + '"> tag.');
} else {
    console.log('The page does NOT contain a <script type="' + schemaMimeType + '"> tag.');
    if (Math.random() < 0.03) {
        gtag('event', "SchemaRequired: " + gameTitleTruncated);
    }
}


//check if square thumb present
///////////////////////////////
document.addEventListener('DOMContentLoaded', function () {
    // 1. Find the first JSON-LD script tag
    const schemaScript = document.querySelector('script[type="application/ld+json"]');

    if (schemaScript) {
        try {
            // 2. Parse the JSON content
            const schemaData = JSON.parse(schemaScript.textContent);

            // 3. Check for the 'image' property and if it's a string
            if (typeof schemaData.image === 'string') {
                const imageUrl = schemaData.image.toLowerCase();

                // 4. Check if the 'image' URL contains the word 'square'
                if (!imageUrl.includes('square')) {
                    // 5. Action to take if 'square' is NOT found
                    console.log('âš ï¸ SCHEMA Warning: The image URL does not contain "square"');

                    if (Math.random() < 0.03) {
                        gtag('event', "ThumbRequired: " + gameTitleTruncated);
                    }

                } else {
                    console.log('âœ… SCHEMA OK: "square" found in the image URL.');
                }
            } else {
                console.log('SCHEMA Warning: "image" property is missing or not a string.');
            }
        } catch (error) {
            console.error('Error parsing JSON-LD schema:', error);
        }
    } else {
        console.log('No JSON-LD schema markup found on the page.');
    }
});



//promo
if (false) {
    promoBox.style.display = "block";
    promoBox.innerHTML = debugString;
}

//EXPERIMENTAL VIEWPORT SETTING
///////////////////////////////
if (touchDevice) {
    document.addEventListener('DOMContentLoaded', (event) => {
        //console.log('DOM fully loaded and parsed');
        setTimeout(function () {
            //console.log('Changing viewport...');
            var metaTag = document.createElement('meta');
            metaTag.name = "viewport";
            metaTag.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0";
            document.getElementsByTagName('head')[0].appendChild(metaTag);
        }, 7000); //best-guess-for-lh
    });
}


//DISABLE RIGHT CLICKS
//////////////////////

//disable rmb on loader page
document.addEventListener('contextmenu', event => event.preventDefault());

setTimeout(function () {
    // ðŸ’¡ First, check if 'gameBox' element exists in the parent page
    const gameBox = document.getElementById('gameBox');

    if (gameBox && gameBox.contentWindow) {
        const gameDocument = gameBox.contentWindow.document;

        // ðŸ’¡ Then, check if the body exists within the iframe document
        const gameBody = gameDocument.getElementsByTagName("body")[0];

        if (gameBody) {
            // Disable RMB (right-click) on the inner game body
            gameBody.addEventListener("contextmenu", e => e.preventDefault());
            //listen for and record rmb
            //gameBox.contentWindow.document.getElementsByTagName("body")[0].addEventListener('contextmenu', function (e) {
            //    console.log("rmb");
            //    recordRightClick();
            //});
        } else {
            console.warn("Iframe body not found after 5 seconds.");
        }
    } else {
        console.warn("gameBox or its contentWindow not available after 5 seconds.");
    }
}, 5000);


//ADS CONVERSIONS
/////////////////

//setup...
window.dataLayer = window.dataLayer || [];

function gtag() {
    dataLayer.push(arguments);
}
gtag('js', new Date());
gtag('config', 'AW-10805618303');

//event...
if (gamePlays == 0) { //new user
    setTimeout(function () {
        console.log("conv new");
        gtag('event', 'conversion', {
            'send_to': 'AW-10805618303/vc_CCJLRooIDEP_MwqAo'
        });
    }, 90000); //90 seconds of gameplay
}

//MUSIC RATING
//////////////

if (game.musicVote == true && Math.random() > 0.7 && (shortLang == "en" || shortLang == "es" || shortLang == "pt" || shortLang == "fr" || shortLang == "pl") && os.indexOf("Desktop") > -1) {

    //shortLang = "pl";
    var thankyouString = "Thank you! ðŸ˜Š";
    console.log("Will run music rating. Shortlang: " + shortLang);

    setTimeout(function () {

        spare1.style.display = "block";

        var userInteraction = false;
        const voteBlock = "&nbsp;&nbsp;<span id=spare1ThumbsUp>ðŸ‘</span>&nbsp;&nbsp;<span id=spare1ThumbsDown>ðŸ‘Ž</span>";

        switch (shortLang) {
            case "es":
                spare1.innerHTML = "ðŸŽµ Â¡Por favor ayuda! Â¿CÃ³mo calificarÃ­as el sonido de este juego? Por ejemplo, si hay mÃºsica, Â¿te gusta?" + voteBlock;
                thankyouString = "Â¡Gracias! ðŸ˜Š";
                break;
            case "pt":
                spare1.innerHTML = "ðŸŽµ Por favor ajude! Como vocÃª avaliaria o som neste jogo? Por exemplo, se tem mÃºsica, vocÃª gosta?" + voteBlock;
                thankyouString = "Obrigado! ðŸ˜Š";
                break;
            case "fr":
                spare1.innerHTML = "ðŸŽµ Aidez nous s'il vous plaÃ®t! Comment Ã©valueriez-vous le son de ce jeuÂ ? Par exemple, sâ€™il y a de la musique, lâ€™aimez-vous ?" + voteBlock;
                thankyouString = "Merci! ðŸ˜Š";
                break;
            case "pl":
                spare1.innerHTML = "ðŸŽµ ProszÄ™ pomÃ³Å¼! Jak oceniasz dÅºwiÄ™k w tej grze? Na przykÅ‚ad, jeÅ›li jest muzyka, czy ci siÄ™ podoba?" + voteBlock;
                thankyouString = "DziÄ™kujÄ™! ðŸ˜Š";
                break;
            default:
                spare1.innerHTML = "ðŸŽµ Please help! How would you rate the sound in this game? For example, if there is music, do you like it?" + voteBlock;
        }

        spare1.onmouseover = function () {
            userInteraction = true;
        };
        spare1ThumbsUp.addEventListener('click', surveyYes);
        spare1ThumbsDown.addEventListener('click', surveyNo);

        setTimeout(function () {
            if (!userInteraction) {
                spare1.style.display = "none";
            }
        }, 30000); //30000 = 30 secs

    }, 240000); //240000 = 4 mins | 10000
}

function surveyYes() {

    gtag('event', "MusicZUpVote-" + gameTitleTruncated);

    console.log("MusicZUpVote-" + gameTitleTruncated);

    removeSurvey();
}

function surveyNo() {
    gtag('event', "MusicZDownVote-" + gameTitleTruncated);

    console.log("MusicZDownVote-" + gameTitleTruncated);

    removeSurvey();
}

function removeSurvey() {
    spare1.innerHTML = thankyouString;

    setTimeout(function () {
        spare1.style.display = "none";
    }, 2000);

}

//SURVEY
////////

if (game.popIndex == undefined) {
    game.popIndex = 0;
}

console.log("game.popIndex: " + game.popIndex);

//if (Math.random() > 0.93 && game.popIndex < 20 && !game.pop && (shortLang == "es" || shortLang == "pt" || shortLang == "fr" || shortLang == "pl") && os.indexOf("Desktop") > -1) { //shortLang == "en" || 

if (false) {

    //shortLang = "pl";
    var thankyouString = "Thank you! ðŸ˜Š";
    console.log("Will run survey. Shortlang: " + shortLang);

    setTimeout(function () {

        spare1.style.display = "block";

        var userInteraction = false;
        console.log("userInteraction: " + userInteraction);

        const voteBlock = "&nbsp;&nbsp;<span id=spare1Yes>Yes</span>&nbsp;&nbsp;<span id=spare1No>No</span>";

        switch (shortLang) {
            case "es":
                spare1.innerHTML = "Â¡Por favor ayuda! ..." + voteBlock;
                spare1Yes.innerHTML = "SÃ­";
                spare1No.innerHTML = "No";
                thankyouString = "Â¡Gracias! ðŸ˜Š";
                break;
            case "pt":
                spare1.innerHTML = "Por favor ajude! ..." + voteBlock;
                spare1Yes.innerHTML = "Sim";
                spare1No.innerHTML = "NÃ£o";
                thankyouString = "Obrigado! ðŸ˜Š";
                break;
            case "fr":
                spare1.innerHTML = "S'il vous plaÃ®t, aidez-moiÂ ! ..." + voteBlock;
                thankyouString = "Merci! ðŸ˜Š";
                spare1Yes.innerHTML = "Oui";
                spare1No.innerHTML = "Non";
                break;
            case "pl":
                spare1.innerHTML = "ProszÄ™ pomÃ³Å¼! ..." + voteBlock;
                thankyouString = "DziÄ™kujÄ™! ðŸ˜Š";
                spare1Yes.innerHTML = "Tak";
                spare1No.innerHTML = "Nie";
                break;
            default:
                spare1.innerHTML = "Please help! Do you like this game?" + voteBlock;
        }

        spare1.onmouseover = function () {
            userInteraction = true;
            console.log("userInteraction: " + userInteraction);

        };
        spare1Yes.addEventListener('click', famousSurveyYes);
        spare1No.addEventListener('click', famousSurveyNo);

        setTimeout(function () {
            if (!userInteraction) {
                spare1.style.display = "none";
            }
        }, 60000); //hide message after shown| 60000 = 1 min | 40000

    }, 90000); //show message | 90000 = 1.5 mins | 10000
} else {
    console.log("Will NOT run survey. Shortlang: " + shortLang);
}

function famousSurveyYes() {

    gtag('event', "FamousSurveyYes-" + gameTitleTruncated);

    console.log("FamousSurveyYes-" + gameTitleTruncated);

    removeSurvey();
}

function famousSurveyNo() {
    gtag('event', "FamousSurveyNo-" + gameTitleTruncated);

    console.log("FamousSurveyNo-" + gameTitleTruncated);

    removeSurvey();
}






//belt and braces removal of ios highlighting
function disableTextSelection() {
    const style = document.createElement('style');
    style.textContent = `
    * {
      -webkit-touch-callout: none;
      -webkit-tap-highlight-color: transparent;
      -moz-user-select: -moz-none;
      -webkit-user-select: none;
      -ms-user-select: none;
      user-select: none;
    }
  `;
    document.head.appendChild(style);
}



//RELOAD GAME TO ALLOW CORRECT RESIZING (fixes iOS bug)
///////////////////////////////////////////////////////
if (shortOS == "IPH" && game.timedReloadEnabled) { // typeof game !== 'undefined' &&
    let canReload = true;

    setTimeout(() => {
        canReload = false;
    }, 20000);

    window.addEventListener('orientationchange', function () {
        if (canReload) {
            location.reload();
        }
    });
}






//GFX INDICATOR FOR DEBUGGING
/////////////////////////////
(function () {
    let debugCircle = null;
    let colors = ['lime', 'cyan', 'red'];
    let colorIndex = 0;

    function createDebugCircle() {
        if (!debugCircle) {
            debugCircle = document.createElement('div');
            debugCircle.style.opacity = "0.8";
            debugCircle.style.position = 'fixed';
            debugCircle.style.bottom = '10px';
            debugCircle.style.right = '10px';
            debugCircle.style.width = '10px';
            debugCircle.style.height = '10px';
            debugCircle.style.borderRadius = '50%';
            debugCircle.style.zIndex = '9999';
            document.body.appendChild(debugCircle);

            setTimeout(() => {
                document.body.removeChild(debugCircle);
            }, 30000);
        }
    }

    window.showDebugCircle = function () {
        createDebugCircle();
        debugCircle.style.backgroundColor = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
    };
})();

//showDebugCircle()