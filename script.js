function parbauditAtkritumu() {
    let atkritums = document.getElementById("atkritums").value;
    let rezultats = document.getElementById("rezultats");

    if (atkritums === "") {
        rezultats.innerHTML = "Lūdzu, izvēlies atkrituma veidu!";
    } else if (atkritums === "papirs") {
        rezultats.innerHTML = "Papīrs jāmet zilajā konteinerā.";
    } else if (atkritums === "plastmasa") {
        rezultats.innerHTML = "Plastmasa jāmet dzeltenajā konteinerā.";
    } else if (atkritums === "stikls") {
        rezultats.innerHTML = "Stikls jāmet zaļajā konteinerā.";
    } else if (atkritums === "bio") {
        rezultats.innerHTML = "Bioloģiskie atkritumi jāmet brūnajā konteinerā.";
    } else if (atkritums === "sadzives") {
        rezultats.innerHTML = "Sadzīves atkritumi jāmet parastajā konteinerā.";
    }
}

function parbauditKonteineru() {
    let statuss = document.getElementById("statuss");
    let aizpildijums = Math.floor(Math.random() * 101);

    if (aizpildijums < 50) {
        statuss.innerHTML = "Statuss: konteiners ir gandrīz tukšs (" + aizpildijums + "%)";
    } else if (aizpildijums < 80) {
        statuss.innerHTML = "Statuss: konteiners ir daļēji pilns (" + aizpildijums + "%)";
    } else {
        statuss.innerHTML = "Brīdinājums: konteiners ir pilns (" + aizpildijums + "%)!";
    }
}