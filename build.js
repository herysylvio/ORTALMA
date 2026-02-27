const fs = require('fs');
const path = require('path');

const sourceBase = __dirname;
const targetDir = path.join(sourceBase, 'dist');

const map = {
    "index.html": "ortalma_home_-_nature_&_heritage/code.html",
    "about.html": "about_ortalma_&_the_region/code.html",
    "destination_alaotra.html": "destination_alaotra__lake_&_rice_fields/code.html",
    "discover_andasibe.html": "discover_andasibe__parks_&_reserves/code.html",
    "moramanga_heritage.html": "moramanga__historical_heritage_sites/code.html",
    "interactive_map.html": "interactive_map__explore_alaotra-mangoro/code.html",
    "events_calendar.html": "ortalma__cultural_events_calendar/code.html",
    "practical_info.html": "practical_info_&_travel_guide/code.html",
    "where_to_stay.html": "where_to_stay__moramanga_hotels/code.html"
};

// 1. Prepare target directory
if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
}
fs.mkdirSync(targetDir);

// 2. Copy fresh files
for (const [targetName, sourcePath] of Object.entries(map)) {
    const fullSourcePath = path.join(sourceBase, sourcePath);
    if (fs.existsSync(fullSourcePath)) {
        fs.copyFileSync(fullSourcePath, path.join(targetDir, targetName));
    }
}

// 2b. Copy assets folder
const sourceAssets = path.join(sourceBase, 'assets');
const targetAssets = path.join(targetDir, 'assets');
if (fs.existsSync(sourceAssets)) {
    fs.cpSync(sourceAssets, targetAssets, { recursive: true });
}

// 3. Extract header and footer from index.html (source)
const indexPath = path.join(targetDir, 'index.html');
if (!fs.existsSync(indexPath)) {
    console.error("index.html not found, cannot proceed");
    process.exit(1);
}

let indexContent = fs.readFileSync(indexPath, 'utf8');

const headerRegex = /<header[\s\S]*?<\/header>/;
const footerRegex = /<footer[\s\S]*?<\/footer>/;

let masterHeader = indexContent.match(headerRegex)?.[0] || '';
let masterFooter = indexContent.match(footerRegex)?.[0] || '';

// Update links inside master components
masterHeader = masterHeader.replace(/href="#"([^>]*>ACCUEIL<)/g, 'href="index.html"$1');
masterHeader = masterHeader.replace(/href="#"([^>]*>[^<]*PROPOS<)/g, 'href="about.html"$1');
masterHeader = masterHeader.replace(/href="#"([^>]*>[^<]*COUVRIR<)/g, 'href="discover_andasibe.html"$1');
masterHeader = masterHeader.replace(/href="#"([^>]*>INFOS PRATIQUES<)/g, 'href="practical_info.html"$1');
masterHeader = masterHeader.replace(/href="#"([^>]*)>PLANIFIER</g, 'href="interactive_map.html"$1>PLANIFIER<');

masterFooter = masterFooter.replace(/href="#"([^>]*)>Le Lac Alaotra</g, 'href="destination_alaotra.html"$1>Le Lac Alaotra<');
masterFooter = masterFooter.replace(/href="#"([^>]*)>Parc National Zahamena</g, 'href="discover_andasibe.html"$1>Parc National Zahamena<');
masterFooter = masterFooter.replace(/href="#"([^>]*)>Circuit des Rizières</g, 'href="destination_alaotra.html"$1>Circuit des Rizières<');

const aosCss = '<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">';
const aosJs = '<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>\n<script>AOS.init({ duration: 800, once: true });</script>';

// 4. Process all files
const htmlFiles = fs.readdirSync(targetDir).filter(f => f.endsWith('.html'));

htmlFiles.forEach(fileName => {
    const filePath = path.join(targetDir, fileName);
    let content = fs.readFileSync(filePath, 'utf8');

    // Specific page translations
    if (fileName === "interactive_map.html") {
        content = content.replace(/Interactive Map: Explore Alaotra-Mangoro/g, 'Carte Interactive : Explorez Alaotra-Mangoro')
            .replace(/>Home</g, '>Accueil<')
            .replace(/Explore Alaotra-Mangoro/g, 'Explorez Alaotra-Mangoro')
            .replace(/>Explore</g, '>Explorer<')
            .replace(/>Plan Trip</g, '>Planifier<')
            .replace(/>Language</g, '>Langue<')
            .replace(/Search places\.\.\./g, 'Rechercher des lieux...')
            .replace(/>Login</g, '>Connexion<')
            .replace(/>Interactive Map</g, '>Carte Interactive<')
            .replace(/Filter by interest to discover hidden gems, or plan your route through our beautiful region\./g, "Filtrez par centre d'intérêt pour découvrir des trésors cachés, ou planifiez votre itinéraire à travers notre magnifique région.")
            .replace(/Filter by Interest/g, 'Filtrer par centre d\'intérêt')
            .replace(/Reset all/g, 'Tout réinitialiser')
            .replace(/Nature Parks/g, 'Parcs Naturels')
            .replace(/Historical Sites/g, 'Sites Historiques')
            .replace(/Lakes &amp; Waterways/g, 'Lacs &amp; Voies Navigables')
            .replace(/Eco-Luxe Stays/g, 'Séjours Éco-Luxe')
            .replace(/Route Planner/g, "Planificateur d'itinéraire")
            .replace(/Start location/g, 'Lieu de départ')
            .replace(/Destination/g, 'Destination')
            .replace(/>Distance:</g, '>Distance :<')
            .replace(/>Est\. Time:</g, '>Temps Est. :<')
            .replace(/Start Navigation/g, 'Démarrer la navigation')
            .replace(/Zahamena National Park/g, 'Parc National de Zahamena')
            .replace(/>Lake Alaotra</g, '>Lac Alaotra<')
            .replace(/The largest lake in Madagascar, home to the rare Bandro lemur and vast rice fields\./g, 'Le plus grand lac de Madagascar, abritant le rare lémurien Bandro et de vastes rizières.')
            .replace(/View Details/g, 'Voir les détails')
            .replace(/Royal Palace Ruins/g, 'Ruines du Palais Royal')
            .replace(/Vakona Forest Lodge/g, 'Vakona Forest Lodge')
            .replace(/>Start</g, '>Départ<')
            .replace(/>Parks</g, '>Parcs<')
            .replace(/>History</g, '>Histoire<')
            .replace(/>Lakes</g, '>Lacs<')
            .replace(/>Stays</g, '>Séjours<');
    } else if (fileName === "discover_andasibe.html") {
        content = content.replace(/Discover Andasibe - ORTALMA/g, 'Découvrir Andasibe - ORTALMA')
            .replace(/>Destinations</g, '>Destinations<')
            .replace(/>Events</g, '>Événements<')
            .replace(/>Plan Your Trip</g, '>Planifier votre voyage<')
            .replace(/>Contact</g, '>Contact<')
            .replace(/>Book Now</g, '>Réserver<')
            .replace(/Discover Madagascar/g, 'Découvrir Madagascar')
            .replace(/The Heart of <br\/>/g, 'Le Cœur de la <br/>')
            .replace(/>Biodiversity</g, '>Biodiversité<')
            .replace(/Immerse yourself in the legendary rainforests of Andasibe\. Home to the Indri Indri and a sanctuary for the soul\./g, "Plongez dans les légendaires forêts tropicales d'Andasibe. Foyer du Indri Indri et véritable sanctuaire pour l'âme.")
            .replace(/Explore Parks/g, 'Explorer les parcs')
            .replace(/Watch Video/g, 'Voir la vidéo')
            .replace(/>Scroll</g, '>Défiler<')
            .replace(/Scientific Research/g, 'Recherche Scientifique')
            .replace(/Managed by GERP \(Groupe d'Étude et de Recherche sur les Primates\), Maromizaha is a haven for researchers and eco-tourists alike\. Discover rare orchids, amphibians, and the haunting call of the Indri in a preserved primary forest setting\. This sanctuary emphasizes conservation through rigorous scientific study\./g, "Géré par le GERP, Maromizaha est un havre pour les chercheurs et les écoutouristes. Découvrez des orchidées rares, des amphibiens et le chant envoûtant de l'Indri.")
            .replace(/Biodiversity Hotspot/g, 'Point Chaud de Biodiversité')
            .replace(/Research Center/g, 'Centre de Recherche')
            .replace(/>Orchids</g, '>Orchidées<')
            .replace(/Entry Fees &amp; Guides/g, "Frais d'Entrée & Guides")
            .replace(/Updated 2024/g, 'Mise à jour 2024')
            .replace(/>Category</g, '>Catégorie<')
            .replace(/Nationals \(MGA\)/g, 'Nationaux (MGA)')
            .replace(/Foreigners \(MGA\)/g, 'Étrangers (MGA)')
            .replace(/>Adult</g, '>Adulte<')
            .replace(/Student \/ Child/g, 'Étudiant / Enfant')
            .replace(/>Location</g, '>Emplacement<')
            .replace(/RN2, 140km from Tana/g, 'RN2, à 140km de Tana')
            .replace(/Community &amp; Nocturnal/g, 'Communauté & Nocturne')
            .replace(/Managed by the local community association "Association Mitsinjo", this park offers a more intimate experience\. It is famous for its night walks where you can spot the mouse lemur, sleeping chameleons, and unique frogs\. Your visit directly supports local reforestation and community projects\./g, "Géré par l'association Mitsinjo, ce parc offre des marches nocturnes pour observer microcèbes, caméléons endormis et grenouilles uniques. Votre visite soutient le reboisement.")
            .replace(/Night Walks/g, 'Marches Nocturnes')
            .replace(/Community Based/g, 'Axé sur la Communauté')
            .replace(/Tree Nursery/g, 'Pépinière')
            .replace(/Tarifs \(Day &amp; Night\)/g, 'Tarifs (Jour & Nuit)')
            .replace(/Visit Type/g, 'Type de Visite')
            .replace(/>Nationals</g, '>Nationaux<')
            .replace(/>Foreigners</g, '>Étrangers<')
            .replace(/Day Visit/g, 'Visite de Jour')
            .replace(/Night Walk/g, 'Marche Nocturne')
            .replace(/Guide Fee/g, 'Frais de Guide')
            .replace(/National Park/g, 'Parc National')
            .replace(/The most famous park in the region, managed by Madagascar National Parks \(MNP\)\. It is the easiest place to observe the Indri Indri, the largest living lemur, known for its distinct song that echoes through the forest for kilometers\./g, "Le parc le plus célèbre de la région (MNP). Il est le plus facile pour observer l'Indri Indri, connu pour son chant résonnant dans la forêt.")
            .replace(/>Indri Indri</g, '>Indri Indri<')
            .replace(/Easy Trails/g, 'Sentiers Faciles')
            .replace(/Birdwatching/g, 'Ornithologie')
            .replace(/MNP Official Rates/g, 'Tarifs Officiels MNP')
            .replace(/>Visitor</g, '>Visiteur<')
            .replace(/>Entrance</g, '>Entrée<')
            .replace(/Guide \(Group 1-4\)/g, 'Guide (Groupe 1-4)')
            .replace(/Adult \(Foreign\)/g, 'Adulte (Étranger)')
            .replace(/>Circuits:</g, '>Circuits :<')
            .replace(/Child \(Foreign\)/g, 'Enfant (Étranger)')
            .replace(/Adult \(National\)/g, 'Adulte (National)')
            .replace(/Most Popular/g, 'Plus Populaire')
            .replace(/Wilderness/g, 'Nature Sauvage')
            .replace(/For the adventurous\. A primary forest located 20km north of Andasibe\. Offering tougher trekking trails, waterfalls, and a wilder atmosphere\. Requires a 4x4 vehicle\./g, "Pour les aventuriers. Forêt primaire à 20km nord d'Andasibe. Pistes de trekking dures, cascades et atmosphère sauvage. 4x4 requis.")
            .replace(/Entry \(Foreigner\)/g, 'Entrée (Étranger)')
            .replace(/Guide \(Circuit\)/g, 'Guide (Circuit)')
            .replace(/\*Vehicle rental required for access/g, '*Location de véhicule requise')
            .replace(/View Trail Map/g, 'Voir la carte des sentiers')
            .replace(/Private Reserve/g, 'Réserve Privée')
            .replace(/Known as "Lemur Island"\. This private sanctuary allows for up-close encounters with habituated lemurs\. Ideal for families and photographers wanting guaranteed sightings\./g, "Aussi appelée l'île aux Lémuriens. Sanctuaire privé pour de belles rencontres proches. Idéal pour les familles.")
            .replace(/Entry \(Adult\)/g, 'Entrée (Adulte)')
            .replace(/Entry \(Child\)/g, 'Entrée (Enfant)')
            .replace(/\*Canoe trip included in entry/g, '*Balade en canoë incluse')
            .replace(/Book Visit/g, 'Réserver une Visite')
            .replace(/Ready to hear the song of the Indri\?/g, 'Prêt à entendre le chant de l\'Indri ?')
            .replace(/Plan your eco-trip to Andasibe today\. We can help you find certified guides, sustainable lodges, and transport\./g, "Planifiez votre éco-voyage à Andasibe dès aujourd'hui.")
            .replace(/Contact ORTALMA/g, 'Contacter ORTALMA')
            .replace(/Download Brochure \(PDF\)/g, 'Télécharger la Brochure (PDF)')
            .replace(/Office Régional du Tourisme d'Alaotra-Mangoro\. Promoting sustainable tourism and conservation\./g, "Office Régional du Tourisme d'Alaotra-Mangoro. Promouvoir le tourisme durable.")
            .replace(/>Information</g, '>Informations<')
            .replace(/Contact Us/g, 'Nous Contacter')
            .replace(/All rights reserved\./g, 'Tous droits réservés.');
    } else if (fileName === "practical_info.html") {
        content = content.replace(/Practical Info &amp; Travel Guide/g, 'Guide Pratique &amp; Voyage')
            .replace(/Essential Travel Info/g, 'Infos Essentielles de Voyage')
            .replace(/Your Practical Guide to Alaotra-Mangoro/g, 'Votre Guide Pratique pour Alaotra-Mangoro')
            .replace(/Everything you need to know for a seamless journey through Madagascar's rice bowl. From navigating the RN44 to finding the perfect eco-lodge./g, 'Tout ce que vous devez savoir pour un voyage fluide à travers le grenier à riz de Madagascar. De la navigation sur la RN44 à la recherche de l\'écolodge parfait.')
            .replace(/Getting There &amp; Around/g, 'S\'y Rendre &amp; Se Déplacer')
            .replace(/By Road \(RN44\)/g, 'Par la Route (RN44)')
            .replace(/The newly paved RN44 connects Moramanga to Ambatondrazaka. The drive offers scenic views of the highlands./g, 'La nouvelle route pavée RN44 relie Moramanga à Ambatondrazaka. Le trajet offre des vues panoramiques sur les hauts plateaux.')
            .replace(/3-4 Hours/g, '3-4 Heures')
            .replace(/From Moramanga/g, 'Depuis Moramanga')
            .replace(/Regular departures from Antananarivo \(Gare Routière Maccamp\) and Tamatave. A budget-friendly authentic experience./g, 'Départs réguliers depuis Antananarivo (Gare Routière Maccamp) et Tamatave. Une expérience authentique et économique.')
            .replace(/Daily/g, 'Quotidien')
            .replace(/Train \(TCE Line\)/g, 'Train (Ligne TCE)')
            .replace(/The "Dia Sooa" train runs between Moramanga and Ambatondrazaka. It is slower than the road but offers a unique perspective of the landscape inaccessible by car./g, 'Le train "Dia Sooa" circule entre Moramanga et Ambatondrazaka. Il est plus lent que la route mais offre une perspective unique des paysages inaccessibles en voiture.')
            .replace(/Check Schedule/g, 'Voir les Horaires')
            .replace(/Scenic Route/g, 'Route Panoramique')
            .replace(/Where to Stay/g, 'Où Dormir')
            .replace(/Budget/g, 'Budget')
            .replace(/Ar \/ night/g, 'Ar / nuit')
            .replace(/Basic guest houses and backpacker hostels. Clean, simple amenities./g, 'Maisons d\'hôtes basiques et auberges pour routards. Propres, équipements simples.')
            .replace(/Shared facilities/g, 'Sanitaires partagés')
            .replace(/Fan only/g, 'Ventilateur uniquement')
            .replace(/>Comfort</g, '>Confort<')
            .replace(/Standard hotels with private bathrooms, Wi-Fi, and breakfast options./g, 'Hôtels standards avec salle de bain privée, Wi-Fi et petit-déjeuner.')
            .replace(/Private En-suite/g, 'Salle de bain privée')
            .replace(/Hot Water/g, 'Eau chaude')
            .replace(/AC Available/g, 'Climatisation')
            .replace(/Eco-Luxe/g, 'Éco-Luxe')
            .replace(/Premium lodges focused on sustainability, nature immersion, and full service./g, 'Lodges haut de gamme axés sur la durabilité, l\'immersion dans la nature et le service complet.')
            .replace(/Lake\/Nature Views/g, 'Vue sur Lac/Nature')
            .replace(/Full Board/g, 'Pension Complète')
            .replace(/Guided Tours/g, 'Visites Guidées')
            .replace(/Health &amp; Safety/g, 'Santé &amp; Sécurité')
            .replace(/Malaria Prevention/g, 'Prévention du Paludisme')
            .replace(/Anti-malarial medication is highly recommended. Use mosquito repellent, especially at dawn and dusk./g, 'Un traitement antipaludique est fortement recommandé. Utilisez un répulsif, surtout à l\'aube et au crépuscule.')
            .replace(/Water Safety/g, 'Sécurité de l\'eau')
            .replace(/Drink only bottled or filtered water. Avoid ice cubes in remote areas./g, 'Ne buvez que de l\'eau embouteillée ou filtrée. Évitez les glaçons dans les zones reculées.')
            .replace(/>Emergency</g, '>Urgence<')
            .replace(/Dial 117 for police or 124 for medical emergencies. The main hospital is in Ambatondrazaka./g, 'Composez le 117 pour la police ou le 124 pour les urgences médicales. L\'hôpital principal est à Ambatondrazaka.')
            .replace(/Climate &amp; When to Go/g, 'Climat &amp; Quand Partir')
            .replace(/Alaotra-Mangoro has a tropical climate. The best time to visit is during the dry season for easier travel and wildlife viewing./g, 'Alaotra-Mangoro a un climat tropical. La meilleure période pour visiter est la saison sèche pour faciliter vos déplacements.')
            .replace(/Dry Season/g, 'Saison Sèche')
            .replace(/May - October/g, 'Mai - Octobre')
            .replace(/Best Time/g, 'Meilleure Période')
            .replace(/Wet Season/g, 'Saison des Pluies')
            .replace(/November - April/g, 'Novembre - Avril')
            .replace(/Lush Greenery/g, 'Verdure Luxuriante')
            .replace(/Entry Formalities/g, 'Formalités d\'Entrée')
            .replace(/Visas &amp; Documents/g, 'Visas &amp; Documents')
            .replace(/A visa is required for all foreign visitors. Visas for less than 60 days can be obtained upon arrival at Ivato International Airport./g, 'Un visa est requis. Les visas de moins de 60 jours peuvent être obtenus à l\'arrivée à l\'aéroport international d\'Ivato.')
            .replace(/Passport Validity > 6 months/g, 'Passeport valide > 6 mois')
            .replace(/Return Ticket/g, 'Billet de retour')
            .replace(/Hotel Booking/g, 'Réservation d\'hôtel')
            .replace(/Tourist Tax:/g, 'Taxe Touristique:')
            .replace(/A small regional tax \(Vignette Touristique\) may be charged at hotels. Keep your receipts./g, 'Une petite taxe régionale (Vignette Touristique) peut être facturée dans les hôtels. Conservez vos reçus.')
            .replace(/ORTALMA Office/g, 'Bureau ORTALMA')
            .replace(/Official Tourism Board/g, 'Office du Tourisme')
            .replace(/>Phone</g, '>Téléphone<')
            .replace(/Office Hours/g, 'Heures d\'Ouverture')
            .replace(/Mon - Fri/g, 'Lun - Ven')
            .replace(/>Sat</g, '>Sam<')
            .replace(/>Location</g, '>Emplacement<')
            .replace(/Lot 123K, Independence Ave/g, 'IMMEUBLE RESTAURANT BEZANOZANO (1è ETAGE) 514, Moramanga, Madagascar')
            .replace(/Download Brochure/g, 'Télécharger la Brochure')
            .replace(/View Interactive Map/g, 'Voir la Carte Interactive');
    }

    // Standardize Header & Footer
    content = content.replace(headerRegex, masterHeader);
    content = content.replace(footerRegex, masterFooter);

    // Inject AOS CSS/JS
    if (!content.includes('aos.css')) {
        content = content.replace('</head>', `\n    ${aosCss}\n</head>`);
    }
    if (!content.includes('aos.js')) {
        content = content.replace('</body>', `\n    ${aosJs}\n</body>`);
    }

    // Inject data-aos INSIDE the tags
    content = content.replace(/(<div[^>]*class="[^"]*group relative rounded-xl overflow-hidden[^"]*"[^>]*)(>)/g, `$1 data-aos="fade-up" data-aos-delay="100"$2`);
    content = content.replace(/(<div[^>]*class="[^"]*group bg-white dark:bg-slate-800 p-6 rounded-xl border[^"]*"[^>]*)(>)/g, `$1 data-aos="fade-up" data-aos-delay="100"$2`);
    content = content.replace(/(<h[12][^>]*)(>)/g, `$1 data-aos="fade-down"$2`);
    content = content.replace(/(<p[^>]*class="[^"]*text-slate-100[^"]*"[^>]*)(>)/g, `$1 data-aos="fade-up" data-aos-delay="200"$2`);

    fs.writeFileSync(filePath, content, 'utf8');
});

console.log("Site build complete in /dist folder!");
