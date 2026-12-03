/* Maison Vérone : le catalogue et les réglages communs à toutes les pages */
window.MV = {
  client: "maison-verone",
  formulaire: "https://nocia-ia.app.n8n.cloud/webhook/site-demande-c7fd77b95869c91b7758",
  email: "maisonverone.paris@gmail.com",
  instagram: "https://www.instagram.com/maisonverone.paris/",
  facebook: "",
  adresse: "Rue de Saintonge, 75003 Paris",
  pieces: [
    { id: "veste-verone",    cat: "manteaux",   nom: "Veste Vérone",       desc: "Blazer croisé, laine et cachemire camel", img: "images/veste-fin.jpg" },
    { id: "trench-seine",    cat: "manteaux",   nom: "Trench Seine",       desc: "Gabardine de coton camel, ceinturé" },
    { id: "manteau-milano",  cat: "manteaux",   nom: "Manteau Milano",     desc: "Laine sable, long et droit" },
    { id: "pull-alba",       cat: "hauts",      nom: "Pull Alba",          desc: "Grosse maille torsadée ivoire" },
    { id: "blouse-nuvola",   cat: "hauts",      nom: "Blouse Nuvola",      desc: "Soie crème, col lavallière" },
    { id: "pantalon-roma",   cat: "pantalons",  nom: "Pantalon Roma",      desc: "Laine crème, large à pinces" },
    { id: "pantalon-sera",   cat: "pantalons",  nom: "Pantalon Sera",      desc: "Cigarette taupe, taille haute" },
    { id: "pantalon-lido",   cat: "pantalons",  nom: "Pantalon Lido",      desc: "Lin sable, taille coulissée" },
    { id: "jean-capri",      cat: "pantalons",  nom: "Jean Capri",         desc: "Denim écru, coupe droite" },
    { id: "mocassins-siena", cat: "chaussures", nom: "Mocassins Siena",    desc: "Daim beige à pompons" },
    { id: "sandales-amalfi", cat: "chaussures", nom: "Sandales Amalfi",    desc: "Cuir crème à brides, petit talon" },
    { id: "bottines-notte",  cat: "chaussures", nom: "Bottines Notte",     desc: "Daim taupe, talon bloc" },
    { id: "sac-brera",       cat: "chaussures", nom: "Sac Brera",          desc: "Cuir façon croco taupe, boucle dorée", sansTaille: true },
    { id: "fleurs-nuage",    cat: "fleurs",     nom: "Bouquet Nuage",      desc: "Gypsophile, pichet en céramique" },
    { id: "fleurs-pampa",    cat: "fleurs",     nom: "Pampa dorée",        desc: "Herbe de la pampa séchée, grès sable" },
    { id: "fleurs-saintonge",cat: "fleurs",     nom: "Bouquet Saintonge",  desc: "Roses de jardin et renoncules crème" },
    { id: "fleurs-douceur",  cat: "fleurs",     nom: "Douceur",            desc: "Lagurus et eucalyptus, vase taupe" }
  ],
  tailles: {
    manteaux: ["34", "36", "38", "40", "42", "44"], hauts: ["34", "36", "38", "40", "42", "44"], pantalons: ["34", "36", "38", "40", "42", "44"],
    chaussures: ["36", "37", "38", "39", "40", "41"], fleurs: []
  }
};
