// Catálogo completo y campos de las plantillas detalladas

// Infoboxes de Wikipedia en inglés, por tema (nombre sin «Infobox»)
const CATALOG = {
 "Arte y cultura": [
  "awards list", "award", "British Academy video games awards", "beauty pageant", "film awards", "medal templates", "order", "sports award",
  "character", "G.I. Joe character", "comics character", "comics species", "comics species and title", "character class", "fictional race",
  "mythical creature", "soap character", "fictional family", "Water Margin character", "comics element", "fictional artifact",
  "fictional location", "fictional organisation", "fictional vehicle", "film", "film or theatre festival", "cinema market", "movie quote",
  "game", "card game", "chess opening", "darts tournament", "First Lego League Challenge", "First Robotics Competition game",
  "FIRST Robotics Competition team", "First Tech Challenge game", "juggling pattern", "individual darts tournament",
  "individual snooker tournament", "Lego theme", "Magic: The Gathering Pro Tour season", "Magic: The Gathering set", "mancala",
  "Mosconi Cup", "paintball marker", "pinball", "snooker season", "snooker tournament", "toy", "video game", "video game series",
  "manner of address", "archbishop styles", "Austrian royalty styles", "bishop styles", "British royalty styles", "cardinal styles",
  "consort styles", "Dutch royalty styles", "French royalty styles", "pope styles", "Portuguese royalty styles", "royal styles",
  "Spanish royalty styles", "viceroy styles", "Arabic name", "Arabic term", "Chinese", "country languages", "ethnonym", "name",
  "hieroglyphs", "IPA", "kana", "Kangxi radical", "Korean name", "language", "language family", "rune", "Russian term", "Semitic letter",
  "Tibetan-Chinese", "Vietnamese", "writing system", "book", "book series", "hymnal", "manuscript", "New Testament manuscript",
  "short story", "Bible chapter", "Asian comic series", "manhua", "manhwa", "original English manga", "comic", "comic book title",
  "comic strip", "comics creator biblio", "comics in other media", "comics meta series", "comics nationality", "comics organization",
  "comics set and title", "comics set index", "comics story arc", "comics team and title", "graphic novel", "Star Wars comics", "animanga",
  "author bibliography", "bibliographic database", "folk tale", "literary genre", "medieval text", "poem", "music genre", "ballet", "dance",
  "opera", "musical", "musical composition", "album", "song", "anthem", "artist discography", "producer discography", "Rock Band DLC",
  "chord", "guitar pickup", "musical interval", "musical scale", "regular tuning", "instrument", "saxophone", "guitar model", "synthesizer",
  "choir", "orchestra", "ballet company", "pipe band", "drums corps", "marching band", "musical artist", "concert", "song contest",
  "song contest entry", "song contest country", "song contest national year", "halftime show", "play", "performing art", "stage production",
  "performing arts company", "journal", "magazine", "newspaper", "publisher", "audio drama", "radio show", "radio station", "podcast",
  "television station", "broadcasting network", "Paris by Night", "programming block", "television", "television channel",
  "television episode", "Doctor Who episode", "Futurama episode", "Simpsons episode", "television season", "reality competition season",
  "television crossover episode", "art movement", "artifact", "artwork", "clothing item", "clothing type", "collection", "color", "crown",
  "cultural movement", "document", "Dungeons & Dragons module", "emblem", "Fabergé egg", "flag", "fragrance", "furniture",
  "geographical indication", "heraldic knot", "herald", "identity document", "intangible heritage", "knot theory", "knot",
  "library classification", "machinima", "mascot", "media franchise", "Noh", "piercing", "postage stamp", "region symbols", "textile",
  "typeface", "zodiac"
 ],
 "Salud": [
  "abortion method", "alternative medicine", "alternative intervention", "anatomy", "artery", "bone", "brain", "embryology", "ligament",
  "lymph", "muscle", "nerve", "neuron", "vein", "antibody", "birth control", "clinical trial", "diagnostic", "drug", "drug class",
  "drug mechanism", "heteroisoform", "medical condition", "medical intervention", "medical specialty", "monoisoform", "outbreak",
  "ambulance company", "NHS organisation", "nutritional value"
 ],
 "Historia y eventos": [
  "academic conference", "civil conflict", "civilian attack", "event", "flood", "famine", "holiday", "Holocaust event", "oil spill",
  "papal conclave", "public transit accident", "recurring event", "sports competition event", "summit meeting", "wildfire", "World's Fair",
  "archaeological culture", "Confederate State ACW", "historical era", "year in country"
 ],
 "Matemáticas": [
  "4-polytope", "code", "control chart", "data structure", "encryption method", "solution concept", "graph", "integer sequence",
  "mathematical function", "mathematical statement", "molecular geometry", "number", "polygon", "polyhedron", "probability distribution"
 ],
 "Personas": [
  "person", "Buddha", "Christian leader", "clergy", "Jewish leader", "Latter Day Saint biography", "religious biography", "saint",
  "Egyptian dignitary", "noble", "pharaoh", "pretender", "royalty", "college football player", "gridiron football biography",
  "football biography", "football official", "baseball biography", "basketball biography", "ice hockey biography", "Champ Car driver",
  "F1 driver", "Le Mans driver", "Motocross rider", "motorcycle rider", "NASCAR driver", "racing driver", "racing driver series section",
  "speedway rider", "WRC driver", "sportsperson", "biathlete", "boxer", "climber", "professional bowler", "sailor", "speed skater",
  "sport wrestler", "swimmer", "AFL biography", "alpine ski racer", "amateur wrestler", "badminton player", "bodybuilder", "cricketer",
  "curler", "cyclist", "equestrian", "fencer", "field hockey player", "figure skater", "Gaelic games player", "golfer", "gymnast",
  "handball biography", "horseracing personality", "lacrosse player", "martial artist", "NCAA athlete", "netball biography",
  "professional wrestler", "rugby biography", "rugby league biography", "skier", "sports announcer details", "squash player",
  "sumo wrestler", "surfer", "table tennis player", "tennis biography", "volleyball biography", "academic", "architect", "artist", "chef",
  "classical composer", "criminal", "dancer", "economist", "engineer", "engineering career", "medical details", "medical person", "model",
  "pageant titleholder", "philosopher", "pirate", "police officer", "presenter", "scientist", "sports announcer", "spy", "theologian",
  "astronaut", "aviator", "chess biography", "college coach", "comedian", "comics creator", "darts player", "FBI Ten Most Wanted",
  "go player", "Magic: The Gathering player", "military person", "officeholder", "Native American leader", "Playboy Playmate",
  "poker player", "snooker player", "social media personality", "video game player", "War on Terror detainee", "writer"
 ],
 "Lugares": [
  "country", "settlement", "time zone", "former subdivision", "protected area", "constituency", "designation list", "Australian place",
  "UK place", "UK country", "Albanian settlement", "Belgium municipality", "province or territory of Canada", "Cape Verde settlement",
  "English county", "French commune", "French subdivision", "German district", "German place", "Greece place", "Indian constituency",
  "Indian state or territory", "Israel village", "Italian comune", "frazione", "New Zealand suburb", "kommune", "Portuguese subdivision",
  "Romanian subdivision", "Russian district", "Russian federal subject", "Russian inhabited locality", "Switzerland municipality",
  "UK postcode area", "U.S. county", "U.S. state", "census", "subdivision type", "country deforestation", "place geography", "skyline",
  "water resources management", "water supply and sanitation", "administrative divisions of China",
  "administrative divisions of Russian federal subject", "body of water", "canal", "cave", "climbing area", "climbing route", "continent",
  "ecoregion", "farm", "fault", "forest", "glacier", "hill of Rome", "islands", "Scottish island", "landform", "mountain", "mountain pass",
  "park", "river", "seamount", "sedimentary basin", "spring", "tectonic plate", "terrestrial impact site", "valley", "waterfall", "trail",
  "amusement park", "attraction", "attraction model", "casino", "circus", "dual roller coaster", "campground", "roller coaster",
  "roller coaster/extend", "venue", "water park", "water ride", "zoo", "ancient site", "castrum", "Egyptian tomb", "historic site", "NRHP",
  "pyramid", "UNESCO World Heritage Site", "bridge", "bridge type", "building", "business park", "cemetery", "concentration camp",
  "convention center", "dam", "desalination plant", "docks", "factory", "future infrastructure project", "golf facility", "hospital",
  "housing project", "library", "lighthouse", "mill building", "mine", "monument", "motorway services", "museum", "observatory",
  "oil refinery", "pier", "pipeline", "port", "power station", "power transmission line", "prison", "property development", "restaurant",
  "retail market", "room", "shopping mall", "Site of Special Scientific Interest", "superfund", "transmitter", "tunnel",
  "urban development project", "urban feature", "whitewater course", "windmill"
 ],
 "Religión": [
  "church", "Hindu temple", "LDS Temple", "monastery", "religious building", "Spanish missions in the Americas", "yoga school",
  "Anglican province", "Bible translation", "Buddhist term", "Catholic apparition", "religion", "deity", "diocese", "ecumenical council",
  "Halacha", "martyrs", "Medieval Scottish Diocese", "papal document", "religious group", "surah", "Upanishad"
 ],
 "Ciencia y naturaleza": [
  "botanical product", "cultivar", "grape variety", "olive cultivar", "plant disease", "tomato cultivar", "tree", "animal", "animal breed",
  "cattle breed", "goat breed", "horse breed", "pig breed", "pigeon breed", "poultry breed", "sheep breed", "water buffalo breed", "bird",
  "cat breed", "dog breed", "donkey", "horse color", "named horse", "biodatabase", "body process", "chromosome", "enzyme", "fossil", "gene",
  "genetically modified organism", "genome", "haplogroup", "multi-gene haplotype", "nonhuman protein", "protein", "protein family",
  "RNA family", "single nucleotide polymorphism", "launch pad", "rocket", "rocket engine", "rocket stage", "space program", "space shuttle",
  "space station", "space station module", "spacecraft class", "spacecraft instrument", "spaceflight", "year in spaceflight",
  "astronomical event", "astronomical object", "astronomical survey", "astronomical formation", "open cluster", "comet", "constellation",
  "crater", "feature on celestial object", "galaxy", "galaxy cluster", "globular cluster", "lunar crater or mare", "magnetosphere",
  "meteor shower", "meteorite", "meteorite subdivision", "navigation satellite system", "nebula", "planet", "planetary system", "quasar",
  "solar cycle", "solar eclipse", "star", "earthquake", "earthquakes in date", "eruption", "gem", "historical continent", "mineral",
  "oil field", "rock", "rockunit", "soil", "volcanic hotspot", "cloud type", "tropical cyclone season", "tropical cyclone small", "storm",
  "tornado year", "chemical analysis", "electrolysis", "element", "fuel", "isotope", "material", "nuclear reactor", "particle",
  "periodic table group", "physical quantity", "pseudoscience", "unit"
 ],
 "Sociedad": [
  "advertising", "agricultural production", "brand", "certification mark", "company", "distillery", "economy", "electricity sector",
  "exchange", "financial index", "fishery", "interbank network", "livery company", "mining", "network service provider", "online service",
  "product", "project", "record label", "website", "education in country", "examination", "fraternity", "institute", "laboratory",
  "law school", "research project", "residential college", "school", "school district", "university", "university rankings",
  "Australian university ranking", "business school rankings", "India university ranking", "Japanese university ranking",
  "UK university rankings", "US university ranking", "beer style", "bottled water", "brewery", "cheese", "cocktail", "drink", "oil",
  "pepper", "food", "tea", "wine region", "winery", "court case", "California Supreme Court case", "court", "EU legislation",
  "European case", "home rule", "ICC situation", "International Labour Organization convention", "law enforcement agency",
  "law enforcement operation", "law enforcement unit", "law firm", "legislation", "LGBT rights", "SCC", "SCOTUS Appointments",
  "software licence", "treaty", "U.S. legislation", "US Supreme Court case", "UK legislation", "Uniform Crime Reports", "U.S. federal court",
  "Civil Air Patrol Wing", "command structure", "EUCOM SPP", "firearm cartridge", "militant organization", "military conflict",
  "military installation", "military memorial", "military operation", "military rating", "military unit", "national military",
  "nuclear weapons by country", "nuclear weapons test", "service record", "weapon", "banknote", "coin", "currency", "organization",
  "space agency", "architectural practice", "criminal organization", "Grand Lodge", "sport governing body", "students' union",
  "union by country", "WorldScouting"
 ],
 "Política": [
  "cabinet members", "Chile Cabinet", "Chile Cabinet Historical", "New York cabinet", "N.J. Cabinet", "U.S. Cabinet", "government cabinet",
  "Australian electorate", "Canada electoral district", "Ghana constituency", "Grand National Assembly of Turkey electoral district",
  "Nigeria federal constituency", "European Parliament constituency", "French constituency", "London Assembly constituency",
  "UK constituency", "California State Legislature district", "Maryland State Legislature district", "Massachusetts Senate district",
  "New Jersey State Legislature district", "United States legislative district", "U.S. congressional district", "SCOTUS CJcourt",
  "Canadian Parliament", "European Parliament term", "House of Representatives of Puerto Rico", "legislature", "legislative term",
  "New York Legislature", "National People's Congress", "Philippine Congress", "Senate of Puerto Rico", "Singapore Parliament",
  "U.S. congressional committee", "Central Committee outline", "political party", "Australian political party", "European political party",
  "Icelandic political party", "Indian political party", "Indonesian political party", "Italian political party", "Nepalese political party",
  "New Caledonian political party", "New Zealand political party", "Philippine political party", "Swiss political party",
  "Tunisian political party", "presidential government", "executive government", "bilateral relations", "Canadian leadership election",
  "central bank", "diplomatic mission", "election", "election campaign", "EU accession bid", "European Parliament group",
  "government agency", "government budget", "legislative election", "monarchy", "motion", "national political convention",
  "Norwegian national political convention", "official post", "political youth organization", "referendum", "state gun laws",
  "U.S. federal election campaign", "U.S. presidential document", "UN resolution", "United Nations membership", "United States elections"
 ],
 "Transporte": [
  "aircraft begin", "aircraft career", "aircraft engine", "aircraft occurrence", "aircraft program", "aircraft type", "airline",
  "airline alliance", "airport", "aviation in region", "automobile", "engine", "automobile platform", "monster truck", "motorcycle",
  "tractor", "Australian road", "highway system", "road", "road junction", "road small", "state highway system", "street", "bus company",
  "bus line", "public transit", "British computerised railway ticket system", "German railway vehicle", "heritage railway", "locomotive",
  "London station", "model rail scale", "New York City Subway station", "New York City Subway service", "rail", "rail line",
  "Paris Metro line", "rail network", "rail service", "railway depot", "station", "train", "train consist", "tram network", "ship begin",
  "ship career", "ship characteristics", "ship image", "water transit", "waterlock", "waterway", "aerial lift line"
 ],
 "Deportes": [
  "sport", "sport overview", "sport supporter group", "sport tournament bid", "sports draft", "sports in region", "sports league",
  "sports rivalry", "sports season", "sports team", "tournament", "athletics club", "school athletics", "American football game",
  "American Football League season", "American football team", "indoor American football team", "Belgian Football League season",
  "bowl series", "college football bowl game", "college football bowl season", "college football game", "college football season",
  "college football team", "international American football tournament", "NAIA Football Championship Series", "NCAA Division I FBS season",
  "NCAA Division I FCS season", "NCAA football rankings", "NCAA Football Tournament", "NFL", "NFL Cheerleaders", "NFL event", "NFL team",
  "NFL team season", "Pre-modern NFL team", "United Football League season", "USFL team", "college soccer team", "continental football",
  "football association", "football club", "football club season", "football country season", "football league", "football league season",
  "football match", "football tournament", "football tournament season", "international football competition", "national football team",
  "national football team season", "NCAA Division II season", "Athletics Championships", "athletics event", "athletics race",
  "college cross country team", "Olympic athletics event", "year in athletics", "AFL championship", "AFL club season", "AFL National Cup",
  "Australian football club", "Australian rules football match", "Australian rules football season", "Canadian football game",
  "U Sports football team", "badminton event", "baseball championship series", "baseball game", "baseball league championship series",
  "baseball league division series", "baseball league wild card game", "baseball team", "baseball team season", "Climax Series",
  "college baseball season", "college baseball team", "international baseball tournament", "Little League World Series qualification",
  "Minor League Baseball", "MLB", "MLB All-Star Game", "national baseball team", "NCAA Baseball Conference Tournament",
  "NCAA Baseball Tournament", "basketball club", "basketball club season", "basketball final", "basketball Final Four", "basketball game",
  "basketball league season", "basketball tournament at games", "college basketball team", "college basketball tournament", "FIBA tourney",
  "national basketball team", "NBA All-Star Game", "NBA season", "NBL season", "NCAA basketball conference tournament",
  "NCAA basketball game", "NCAA basketball rankings", "NCAA Division I basketball season", "PBA conference", "PBA conference finals",
  "PBA season", "boxing match", "cricket club season", "cricket final", "cricket ground", "cricket season", "cricket series", "cricket team",
  "cricket tour", "cricket tournament", "cricket tournament main", "Twenty20 club season", "Continental Cup", "curling club",
  "curling competition", "curling event", "cycling championship", "cycling race", "cycling race report", "cycling season", "cycling team",
  "cycling team season", "cycling hill climb", "field hockey club", "field hockey league season", "field hockey",
  "national field hockey team", "figure skating competition", "figure skating element", "floorball club", "floorball tournament",
  "tournament season", "All-Ireland Hurling", "Camogie All-Ireland", "Football All-Ireland", "GAA club", "GAA League", "GAA championship",
  "GAA overseas club", "Gaelic games county board", "Gaelic games manager", "Gaelic games province", "Gaelic games tournament",
  "Hurling All-Ireland", "hurling championship", "Ladies' Football All-Ireland", "minor football All-Ireland", "college golf team",
  "golf tournament", "individual golf tournament", "team golf tournament", "handball club", "international handball competition",
  "national handball team", "horse race", "horseraces", "racecourse", "racehorse", "national hockey team", "college ice hockey team",
  "hockey awards", "hockey league", "ice hockey game", "ice hockey series", "ice hockey team", "ice hockey team season",
  "international hockey competition", "International Ice Hockey Federation nation", "NCAA Division I ice hockey rankings",
  "NCAA ice hockey season", "NCAA Ice Hockey Conference Tournament", "NCAA Ice Hockey Tournament", "NCAA ice hockey team season", "NHL team",
  "college lacrosse championship", "college lacrosse team", "international lacrosse competition", "lacrosse team season", "Grappling hold",
  "Judo technique", "koryu", "martial art", "martial art form", "martial art school", "martial arts tournament", "MMA event",
  "MMA training association", "A1 Grand Prix team", "A1GP race summary", "A1GP race summary v2", "American championship car race report",
  "American championship car season", "Daytona 500", "F1 constructor", "F1 race", "F1 team", "FIA Formula 2 race report", "GP2 round report",
  "Grand Prix Final report", "Grand Prix motorcycle race report", "Grand Prix motorcycle team", "Grand Prix race report", "hillclimb venue",
  "Indy500", "Isle of Man TT races", "Long track national team", "motor race", "motor racing team", "motorsport championship",
  "motorsport formula", "motorsport round", "motorsport venue", "NASCAR race report", "NASCAR team", "racing car", "rally", "SEC Season",
  "SGP Country", "SGP Season", "speedway grand prix event", "speedway league season", "national motorcycle speedway team",
  "motorcycle speedway team", "Superbike race report", "Superbike team", "Superleague Formula race report", "SWC Event",
  "V8 Supercar race report", "V8 Supercar team", "V8 Supercar team closed", "WRC team", "WTCC race", "WTCC race report", "games",
  "Olympic bid", "Olympic event", "Olympic games", "Olympic sport", "Olympic torch relay", "Pan American Games event", "Paralympic event",
  "Paralympic sport", "Parapan American Games event", "Asian Games event", "Commonwealth Games event: 3", "World University Games event",
  "winter sport world cup", "international netball competition", "National netball association", "national netball team", "netball team",
  "netball team season", "rowing club", "college rowing team", "University Boat Race", "rugby football league season", "rugby league",
  "rugby league club", "rugby league football competition", "rugby league football match", "rugby league international tournament",
  "rugby league representative team", "rugby league team season", "State of Origin series", "European Rugby Cup pool stage",
  "European Rugby Cup season", "national rugby union", "national wheelchair rugby team", "rugby club season", "rugby match", "Rugby Sevens",
  "rugby team", "rugby tournament", "rugby union season", "Rugby World Cup", "Rugby World Sevens", "Six Nations Championship",
  "Super Rugby season", "rugby union tour", "Americas Cup competition", "recurring sailing competition", "sailboat specifications",
  "sailing team", "sailing yacht", "sailing competition", "yacht club", "college ski team", "ski area", "ski jumping hill",
  "national softball team", "college softball team", "international softball tournament", "NCAA Softball Season", "squash championship",
  "squash tournament", "squash team", "college swim team", "swim team", "swimming association", "swimming meet", "swimming pool",
  "swimming venue", "college tennis team", "tennis cup team", "Grand Slam tournaments", "GrandSlamTournamentsDisciplines",
  "GrandSlamTournamentsFinals", "International Premier Tennis League team season", "tennis circuit season", "tennis match",
  "tennis player season", "tennis tournament", "tennis tournament event", "tennis tournament year", "college volleyball team",
  "FIVB tournament", "national volleyball team", "NCAA Division I women's volleyball tournament", "volleyball club", "FILA wrestling event",
  "professional wrestling championship", "professional wrestling event", "professional wrestling event series",
  "professional wrestling promotion", "professional wrestling team", "artificial fly", "boat race", "college fencing team",
  "college gymnastics team", "college sports team season", "college track and field team", "college wrestling team", "country at games",
  "equestrian championships", "game score", "hunt", "multigame series", "national futsal team", "national korfball team",
  "National Olympic Committee", "National Paralympic Committee", "national pitch and putt team", "national racquetball team",
  "national sports federations", "national water polo team", "NCAA conference tournament", "PH collegiate finals",
  "Philippine college sports general championship", "Philippine collegiate team", "roller derby league", "shinty club", "shooting sport",
  "skating event", "synchronized skating team", "Triathlon World Cup", "caste", "clan", "country demographics", "demographics",
  "ethnic group", "family", "fire department", "iwi", "Japanese clan", "lottery", "occupation", "shipping job", "tribe", "waka",
  "women by region"
 ],
 "Tecnología": [
  "calculator", "chipset", "computing device", "computer hardware", "computer hardware bus", "CPU", "CPU architecture", "CPU socket",
  "custom computer", "graphics processing unit", "keyboard", "algorithm", "character encoding", "distributed computing project",
  "fieldbus protocol", "file format", "file system", "malware", "networking protocol", "OS", "software", "software license",
  "software platform", "Internet exchange point", "IRC network", "programming language", "protocol", "technology standard",
  "top level domain", "Unicode block", "wifi network", "camera", "camera mount", "lens design", "movie camera", "photographic film",
  "photographic lens", "Audio over Ethernet technology", "avionics", "battery", "cable", "combat robot", "connector",
  "country telephone plan", "DAB ensemble", "diving equipment", "electronic component", "electronic payment", "historic engine",
  "identifier", "industrial process", "irrigation", "laboratory equipment", "machine", "mobile phone", "night vision device", "radar",
  "reactor", "robot", "storage medium", "submarine communications cable", "telecommunications network", "telescope", "telephone area code",
  "tool", "vacuum tube", "watch"
 ]
};
// Campos para las plantillas más usadas del catálogo (parámetros aproximados)
const F = {
 'book':'name=Título;image=Portada;caption=Pie de imagen;author=Autor;translator=Traductor;cover_artist=Portada de;country=País;language=Idioma;series=Serie;genre=Género;publisher=Editorial;pub_date=Publicación;pages=Páginas;isbn=ISBN;preceded_by=Precedido por;followed_by=Seguido por',
 'video game':'title=Título;image=Portada;developer=Desarrollador;publisher=Editor;director=Director;designer=Diseñador;composer=Música;series=Serie;engine=Motor;platforms=Plataformas;released=Lanzamiento;genre=Género;modes=Modos',
 'song':'name=Título;cover=Portada;artist=Artista;album=Álbum;released=Lanzamiento;recorded=Grabación;genre=Género;length=Duración;label=Sello;writer=Compositor;producer=Productor',
 'musical artist':'name=Nombre;image=Imagen;caption=Pie de imagen;birth_name=Nombre de nacimiento;birth_date=Nacimiento;origin=Origen;genre=Géneros;occupation=Ocupación;instrument=Instrumentos;years_active=Años activo;label=Sellos;website=Sitio web',
 'television':'name=Título;image=Imagen;genre=Género;creator=Creador;starring=Reparto;country=País;language=Idioma;num_seasons=Temporadas;num_episodes=Episodios;runtime=Duración;network=Cadena;first_aired=Estreno;last_aired=Final',
 'officeholder':'name=Nombre;image=Imagen;caption=Pie de imagen;office=Cargo;term_start=Inicio del mandato;term_end=Fin del mandato;predecessor=Predecesor;successor=Sucesor;birth_date=Nacimiento;birth_place=Lugar de nacimiento;party=Partido;occupation=Profesión',
 'military conflict':'conflict=Conflicto;image=Imagen;caption=Pie de imagen;date=Fecha;place=Lugar;result=Resultado;combatant1=Bando 1;combatant2=Bando 2;commander1=Comandantes 1;commander2=Comandantes 2;strength1=Fuerzas 1;strength2=Fuerzas 2;casualties1=Bajas 1;casualties2=Bajas 2',
 'military unit':'unit_name=Nombre;image=Imagen;dates=Activa;country=País;branch=Rama;type=Tipo;role=Función;size=Tamaño;garrison=Base;motto=Lema;battles=Batallas',
 'military person':'name=Nombre;image=Imagen;birth_date=Nacimiento;death_date=Defunción;allegiance=Lealtad;branch=Rama;serviceyears=Años de servicio;rank=Rango;commands=Mandos;battles=Batallas;awards=Condecoraciones',
 'country':'common_name=Nombre;image_flag=Bandera;capital=Capital;largest_city=Ciudad más grande;official_languages=Idiomas oficiales;government_type=Gobierno;leader_title1=Cargo principal;leader_name1=Titular;area_km2=Superficie (km²);population_estimate=Población;currency=Moneda;time_zone=Zona horaria;calling_code=Prefijo;cctld=Dominio',
 'mountain':'name=Nombre;photo=Foto;elevation_m=Altitud (m);prominence_m=Prominencia (m);range=Cordillera;location=Ubicación;coordinates=Coordenadas;type=Tipo;first_ascent=Primer ascenso;easiest_route=Ruta más fácil',
 'river':'name=Nombre;image=Imagen;source1_location=Nacimiento;mouth_location=Desembocadura;length=Longitud;basin_size=Cuenca;discharge1_avg=Caudal medio;subdivision_name1=Países',
 'school':'name=Nombre;image=Imagen;motto=Lema;established=Fundación;type=Tipo;principal=Director;grades=Grados;enrollment=Alumnos;colors=Colores;mascot=Mascota;website=Sitio web',
 'organization':'name=Nombre;logo=Logotipo;formation=Fundación;type=Tipo;headquarters=Sede;leader_title=Cargo;leader_name=Titular;membership=Miembros;website=Sitio web',
 'website':'name=Nombre;logo=Logotipo;url=Dirección;type=Tipo de sitio;language=Idiomas;owner=Propietario;author=Creador;launch_date=Lanzamiento;current_status=Estado',
 'writer':'name=Nombre;image=Imagen;pseudonym=Seudónimo;birth_date=Nacimiento;birth_place=Lugar de nacimiento;occupation=Ocupación;language=Idioma;period=Periodo;genre=Género;notableworks=Obras destacadas;awards=Premios',
 'scientist':'name=Nombre;image=Imagen;birth_date=Nacimiento;death_date=Defunción;fields=Campo;workplaces=Instituciones;education=Formación;doctoral_advisor=Director de tesis;known_for=Conocido por;awards=Premios',
 'sportsperson':'name=Nombre;image=Imagen;nationality=Nacionalidad;birth_date=Nacimiento;height=Estatura;weight=Peso;sport=Deporte;event=Especialidad;club=Club;coach=Entrenador',
 'football biography':'name=Nombre;image=Imagen;full_name=Nombre completo;birth_date=Nacimiento;birth_place=Lugar de nacimiento;height=Estatura;position=Posición;currentclub=Club actual;clubnumber=Dorsal;youthclubs1=Cantera;clubs1=Club;caps1=Partidos;goals1=Goles;nationalteam1=Selección',
 'language':'name=Nombre;nativename=Nombre nativo;states=Países;region=Región;speakers=Hablantes;familycolor=Color de familia;fam1=Familia;script=Escritura;nation=Oficial en;iso1=ISO 639-1',
 'museum':'name=Nombre;image=Imagen;established=Fundación;location=Ubicación;type=Tipo;collection=Colección;visitors=Visitantes;director=Director;website=Sitio web',
 'church':'name=Nombre;image=Imagen;location=Ubicación;country=País;denomination=Denominación;founded_date=Fundación;dedication=Advocación;architect=Arquitecto;style=Estilo;status=Estado',
 'food':'name=Nombre;image=Imagen;country=País de origen;region=Región;course=Tiempo de comida;main_ingredient=Ingredientes;served=Temperatura;variations=Variantes',
 'weapon':'name=Nombre;image=Imagen;type=Tipo;origin=Origen;service=En servicio;used_by=Usuarios;designer=Diseñador;manufacturer=Fabricante;weight=Peso;length=Longitud',
 'planet':'name=Nombre;image=Imagen;discoverer=Descubridor;discovered=Descubrimiento;mass=Masa;mean_radius=Radio medio;orbital_period=Periodo orbital;satellites=Satélites',
 'artwork':'title=Título;image_file=Imagen;artist=Artista;year=Año;medium=Técnica;height_metric=Alto (cm);width_metric=Ancho (cm);museum=Museo;city=Ciudad',
 'newspaper':'name=Nombre;logo=Logotipo;type=Tipo;format=Formato;owners=Propietario;founded=Fundación;editor=Director;language=Idioma;headquarters=Sede;circulation=Tirada;website=Sitio web',
 'station':'name=Nombre;image=Imagen;address=Dirección;country=País;owned=Propietario;operator=Operador;line=Líneas;platforms=Andenes;tracks=Vías;opened=Inauguración',
 'radio station':'name=Nombre;logo=Logotipo;city=Ciudad;area=Cobertura;frequency=Frecuencia;format=Formato;language=Idioma;owner=Propietario;airdate=Inicio de emisiones;website=Sitio web'
};
const GENERIC = {'Personas':'name=Nombre;image=Imagen;birth_date=Nacimiento;birth_place=Lugar de nacimiento;occupation=Ocupación;years_active=Años activo;known_for=Conocido por','Lugares':'name=Nombre;image=Imagen;location=Ubicación;country=País;coordinates=Coordenadas;established=Fundación;area=Superficie;website=Sitio web','Deportes':'name=Nombre;image=Imagen;sport=Deporte;season=Temporada;country=País;venue=Sede;champion=Campeón;website=Sitio web'};
const BASE = Object.keys(TEMPLATES);
// Ordenadas por número de usos en Wikipedia
const ES = {settlement:'Asentamiento',person:'Persona',album:'Álbum',film:'Película','football biography':'Futbolista','musical artist':'Músico o banda',officeholder:'Cargo público',song:'Canción',television:'Serie de TV',book:'Libro',company:'Empresa',sportsperson:'Deportista','military person':'Militar',school:'Escuela','video game':'Videojuego',station:'Estación de transporte',scientist:'Científico',writer:'Escritor',university:'Universidad','military unit':'Unidad militar',mountain:'Montaña','radio station':'Emisora de radio',building:'Edificio','military conflict':'Conflicto militar',country:'País',river:'Río',airport:'Aeropuerto',airline:'Aerolínea',language:'Idioma',software:'Software',website:'Sitio web',museum:'Museo',church:'Iglesia',food:'Comida',weapon:'Arma',planet:'Planeta',artwork:'Obra de arte',newspaper:'Periódico',magazine:'Revista',organization:'Organización',hospital:'Hospital',bridge:'Puente',park:'Parque',road:'Carretera',automobile:'Automóvil',animal:'Animal',election:'Elección'};
const DETAIL = {
"settlement": "name=Nombre;official_name=Nombre oficial;native_name=Nombre nativo;settlement_type=Tipo de localidad;nickname=Apodo;motto=Lema;image_skyline=Imagen;image_caption=Pie de imagen;image_flag=Bandera;image_seal=Sello;image_map=Mapa;~Ubicación;coordinates=Coordenadas;subdivision_type=Tipo de división 1;subdivision_name=País;subdivision_type1=Tipo de división 2;subdivision_name1=Estado o región;subdivision_type2=Tipo de división 3;subdivision_name2=Provincia o municipio;~Gobierno;established_title=Hito histórico;established_date=Fecha del hito;founder=Fundador;named_for=Nombrado en honor a;government_type=Tipo de gobierno;leader_title=Cargo del líder;leader_name=Líder;~Superficie y altitud;area_total_km2=Superficie total (km²);area_land_km2=Tierra (km²);area_water_km2=Agua (km²);area_metro_km2=Área metropolitana (km²);elevation_m=Altitud (m);~Población;population_total=Población total;population_as_of=Año del censo;population_density_km2=Densidad (hab./km²);population_metro=Población metropolitana;population_demonym=Gentilicio;~Más datos;timezone1=Zona horaria;utc_offset1=Diferencia UTC;postal_code_type=Tipo de código postal;postal_code=Código postal;area_code=Prefijo telefónico;website=Sitio web",
"person": "name=Nombre;honorific_prefix=Tratamiento;honorific_suffix=Sufijo honorífico;native_name=Nombre nativo;image=Imagen;caption=Pie de imagen;~Datos personales;birth_name=Nombre de nacimiento;birth_date=Fecha de nacimiento;birth_place=Lugar de nacimiento;death_date=Fecha de defunción;death_place=Lugar de defunción;resting_place=Lugar de descanso;citizenship=Ciudadanía;other_names=Otros nombres;education=Educación;alma_mater=Alma máter;~Trayectoria;occupation=Ocupación;years_active=Años activo;employer=Empleador;organization=Organización;known_for=Conocido por;notable_works=Obras destacadas;title=Título;predecessor=Predecesor;successor=Sucesor;awards=Premios;~Familia;spouse=Cónyuge;partner=Pareja;children=Hijos;parents=Padres;relatives=Familiares;~Enlaces;website=Sitio web;signature=Firma",
"album": "name=Título;type=Tipo (estudio, directo…);artist=Artista;cover=Portada;caption=Pie de imagen;~Publicación;released=Lanzamiento;recorded=Grabación;studio=Estudio;venue=Recinto;genre=Género;length=Duración;language=Idioma;label=Sello;producer=Producción;~Cronología;prev_title=Álbum anterior;prev_year=Año del anterior;next_title=Álbum siguiente;next_year=Año del siguiente",
"film": "name=Título;native_name=Título original;image=Imagen;caption=Pie de imagen;~Equipo;director=Dirección;producer=Producción;writer=Escrita por;screenplay=Guion;story=Historia;based_on=Basada en;starring=Reparto;narrator=Narrador;music=Música;cinematography=Fotografía;editing=Montaje;studio=Productora;distributor=Distribución;~Estreno;released=Estreno;runtime=Duración;country=País;language=Idioma;budget=Presupuesto;gross=Recaudación",
"football biography": "name=Nombre;image=Imagen;caption=Pie de imagen;~Información personal;full_name=Nombre completo;birth_date=Fecha de nacimiento;birth_place=Lugar de nacimiento;death_date=Fecha de defunción;death_place=Lugar de defunción;height=Estatura;position=Posición;~Equipo actual;currentclub=Club actual;clubnumber=Dorsal;~Categorías juveniles;youthyears1=Años;youthclubs1=Club juvenil;youthyears2=Años (2);youthclubs2=Club juvenil (2);~Clubes;years1=Años;clubs1=Club;caps1=Partidos;goals1=Goles;years2=Años (2);clubs2=Club (2);caps2=Partidos (2);goals2=Goles (2);years3=Años (3);clubs3=Club (3);caps3=Partidos (3);goals3=Goles (3);~Selección nacional;nationalyears1=Años;nationalteam1=Selección;nationalcaps1=Partidos;nationalgoals1=Goles;~Entrenador;manageryears1=Años;managerclubs1=Equipo dirigido;medaltemplates=Medallas",
"musical artist": "name=Nombre;image=Imagen;caption=Pie de imagen;alias=Alias;native_name=Nombre nativo;background=Tipo (solista o grupo);~Origen;birth_name=Nombre de nacimiento;birth_date=Nacimiento;birth_place=Lugar de nacimiento;origin=Origen;death_date=Defunción;death_place=Lugar de defunción;~Carrera;genre=Géneros;occupation=Ocupación;instrument=Instrumentos;years_active=Años activo;label=Sellos;discography=Discografía;~Grupo;spinoff_of=Surgido de;past_member_of=Antes miembro de;current_members=Miembros actuales;past_members=Antiguos miembros;website=Sitio web",
"officeholder": "honorific_prefix=Tratamiento;name=Nombre;image=Imagen;caption=Pie de imagen;~Cargo;office=Cargo;status=Estado del cargo;term_start=Inicio del mandato;term_end=Fin del mandato;president=Presidente;prime_minister=Primer ministro;deputy=Adjunto;predecessor=Predecesor;successor=Sucesor;~Cargo anterior;office1=Cargo;term_start1=Inicio;term_end1=Fin;predecessor1=Predecesor;successor1=Sucesor;~Datos personales;birth_name=Nombre de nacimiento;birth_date=Fecha de nacimiento;birth_place=Lugar de nacimiento;death_date=Fecha de defunción;death_place=Lugar de defunción;party=Partido;spouse=Cónyuge;children=Hijos;education=Educación;alma_mater=Alma máter;occupation=Profesión;awards=Premios;signature=Firma;website=Sitio web;~Servicio militar;allegiance=Lealtad;branch=Rama;serviceyears=Años de servicio;rank=Rango",
"song": "name=Título;type=Tipo (sencillo o canción);artist=Artista;cover=Portada;caption=Pie de imagen;~Publicación;album=Álbum;B-side=Lado B;released=Lanzamiento;recorded=Grabación;studio=Estudio;genre=Género;length=Duración;language=Idioma;label=Sello;writer=Composición;producer=Producción;~Cronología;prev_title=Sencillo anterior;prev_year=Año del anterior;next_title=Sencillo siguiente;next_year=Año del siguiente",
"television": "name=Título;image=Imagen;caption=Pie de imagen;alt_name=Otros títulos;genre=Género;~Producción;creator=Creador;based_on=Basada en;developer=Desarrollador;showrunner=Showrunner;writer=Guion;director=Dirección;presenter=Presentador;starring=Reparto;voices=Voces;narrator=Narrador;theme_music_composer=Música del tema;composer=Música;country=País;language=Idioma;num_seasons=Temporadas;num_episodes=Episodios;executive_producer=Producción ejecutiva;producer=Producción;runtime=Duración;company=Productora;~Emisión;network=Cadena;first_aired=Estreno;last_aired=Final",
"book": "name=Título;title_orig=Título original;image=Imagen;caption=Pie de imagen;author=Autor;translator=Traductor;illustrator=Ilustrador;cover_artist=Portada de;~Contenido;country=País;language=Idioma;series=Serie;subject=Tema;genre=Género;set_in=Ambientado en;~Edición;publisher=Editorial;pub_date=Publicación;english_pub_date=Publicación en inglés;media_type=Formato;pages=Páginas;awards=Premios;isbn=ISBN;oclc=OCLC;dewey=Dewey;congress=Biblioteca del Congreso;~Cronología;preceded_by=Precedido por;followed_by=Seguido por;website=Sitio web",
"company": "name=Nombre;logo=Logotipo;native_name=Nombre nativo;image=Imagen;caption=Pie de imagen;~Datos generales;trade_name=Nombre comercial;type=Tipo;traded_as=Cotiza como;ISIN=ISIN;industry=Industria;genre=Género;predecessor=Predecesora;successor=Sucesora;founded=Fundación;founder=Fundador(es);defunct=Disolución;fate=Destino;~Operaciones;hq_location_city=Ciudad de la sede;hq_location_country=País de la sede;num_locations=Sedes;area_served=Área de servicio;key_people=Personas clave;products=Productos;brands=Marcas;services=Servicios;~Cifras;revenue=Ingresos;operating_income=Resultado operativo;net_income=Beneficio neto;assets=Activos;equity=Patrimonio neto;num_employees=Empleados;~Estructura;owner=Propietario;parent=Empresa matriz;divisions=Divisiones;subsid=Filiales;website=Sitio web",
"sportsperson": "name=Nombre;image=Imagen;caption=Pie de imagen;~Información personal;full_name=Nombre completo;native_name=Nombre nativo;nickname=Apodo;nationality=Nacionalidad deportiva;birth_date=Fecha de nacimiento;birth_place=Lugar de nacimiento;death_date=Fecha de defunción;death_place=Lugar de defunción;height=Estatura;weight=Peso;~Deporte;country=País que representa;sport=Deporte;position=Posición;event=Prueba;club=Club;team=Equipo;turnedpro=Profesional desde;coach=Entrenador;retired=Retiro;~Logros;worlds=Mundiales;olympics=Juegos Olímpicos;highestranking=Mejor clasificación;pb=Mejor marca;medaltemplates=Medallas;website=Sitio web",
"military person": "honorific_prefix=Tratamiento;name=Nombre;image=Imagen;caption=Pie de imagen;~Datos personales;birth_date=Fecha de nacimiento;birth_place=Lugar de nacimiento;death_date=Fecha de defunción;death_place=Lugar de defunción;placeofburial=Sepultura;nickname=Apodo;~Servicio;allegiance=Lealtad;branch=Rama;serviceyears=Años de servicio;rank=Rango;servicenumber=Número de servicio;unit=Unidad;commands=Mandos;battles=Batallas y guerras;awards=Condecoraciones;~Otros;spouse=Cónyuge;relations=Familiares;laterwork=Trabajo posterior;signature=Firma;website=Sitio web",
"school": "name=Nombre;native_name=Nombre nativo;logo=Logotipo;image=Imagen;caption=Pie de imagen;motto=Lema;~Ubicación;address=Dirección;city=Ciudad;state=Estado;zipcode=Código postal;country=País;coordinates=Coordenadas;~Datos generales;type=Tipo;religious_affiliation=Afiliación religiosa;established=Fundación;founder=Fundador;school_district=Distrito escolar;principal=Director;head=Jefe de estudios;teaching_staff=Docentes;grades=Grados;gender=Alumnado (mixto…);enrollment=Matrícula;enrollment_as_of=Año de la matrícula;ratio=Alumnos por docente;campus_type=Tipo de campus;~Identidad;colors=Colores;mascot=Mascota;nickname=Apodo;newspaper=Periódico;yearbook=Anuario;accreditation=Acreditación;website=Sitio web",
"video game": "title=Título;image=Imagen;caption=Pie de imagen;~Desarrollo;developer=Desarrollador;publisher=Editor;director=Director;producer=Productor;designer=Diseñador;programmer=Programador;artist=Artista;writer=Guionista;composer=Música;~Juego;series=Serie;engine=Motor;platforms=Plataformas;released=Lanzamiento;genre=Género;modes=Modos",
"station": "name=Nombre;native_name=Nombre nativo;type=Tipo;style=Estilo;image=Imagen;image_caption=Pie de imagen;~Ubicación;address=Dirección;borough=Municipio;country=País;coordinates=Coordenadas;elevation=Altitud;~Servicio;owned=Propietario;operator=Operador;line=Líneas;distance=Distancia;platforms=Andenes;tracks=Vías;train_operators=Operadoras;connections=Conexiones;~Construcción;structure=Estructura;parking=Estacionamiento;bicycle=Bicicletas;accessible=Accesibilidad;architect=Arquitecto;~Otros datos;status=Estado;code=Código;zone=Zona;website=Sitio web;~Historia;opened=Inauguración;closed=Cierre;rebuilt=Reconstrucción;electrified=Electrificación;passengers=Pasajeros;pass_year=Año de la cifra",
"scientist": "honorific_prefix=Tratamiento;name=Nombre;native_name=Nombre nativo;image=Imagen;caption=Pie de imagen;~Datos personales;birth_name=Nombre de nacimiento;birth_date=Fecha de nacimiento;birth_place=Lugar de nacimiento;death_date=Fecha de defunción;death_place=Lugar de defunción;citizenship=Ciudadanía;education=Educación;alma_mater=Alma máter;spouse=Cónyuge;children=Hijos;~Carrera científica;known_for=Conocido por;fields=Campos;workplaces=Instituciones;thesis_title=Tesis;thesis_year=Año de la tesis;doctoral_advisor=Director de tesis;academic_advisors=Otros mentores;doctoral_students=Doctorandos;notable_students=Alumnos destacados;influences=Influencias;influenced=Influyó en;awards=Premios;author_abbrev_bot=Abreviatura botánica;signature=Firma;website=Sitio web",
"writer": "name=Nombre;image=Imagen;caption=Pie de imagen;native_name=Nombre nativo;pseudonym=Seudónimo;~Datos personales;birth_name=Nombre de nacimiento;birth_date=Fecha de nacimiento;birth_place=Lugar de nacimiento;death_date=Fecha de defunción;death_place=Lugar de defunción;resting_place=Lugar de descanso;nationality=Nacionalidad;citizenship=Ciudadanía;education=Educación;alma_mater=Alma máter;~Obra;occupation=Ocupación;language=Idioma;period=Período;genre=Géneros;subject=Temas;movement=Movimiento;years_active=Años activo;notableworks=Obras destacadas;awards=Premios;~Familia;spouse=Cónyuge;partner=Pareja;children=Hijos;relatives=Familiares;signature=Firma;website=Sitio web",
"university": "name=Nombre;native_name=Nombre nativo;latin_name=Nombre en latín;image=Imagen;caption=Pie de imagen;motto=Lema;mottoeng=Traducción del lema;~Datos generales;type=Tipo;established=Fundación;founder=Fundador;accreditation=Acreditación;religious_affiliation=Afiliación religiosa;endowment=Patrimonio;budget=Presupuesto;~Autoridades;chancellor=Canciller;president=Rector o presidente;provost=Vicerrector;~Comunidad;academic_staff=Profesores;administrative_staff=Personal administrativo;students=Estudiantes;undergrad=De grado;postgrad=De posgrado;doctoral=De doctorado;~Campus;city=Ciudad;state=Estado;country=País;coordinates=Coordenadas;campus=Campus;colors=Colores;nickname=Apodo;mascot=Mascota;website=Sitio web;logo=Logotipo",
"military unit": "unit_name=Nombre de la unidad;native_name=Nombre nativo;image=Imagen;caption=Pie de imagen;~Información;dates=Fechas de actividad;disbanded=Disolución;country=País;allegiance=Lealtad;branch=Rama;type=Tipo;role=Función;size=Tamaño;command_structure=Estructura de mando;garrison=Cuartel;nickname=Apodo;motto=Lema;colors=Colores;march=Marcha;mascot=Mascota;anniversaries=Aniversarios;equipment=Equipo;battles=Batallas;decorations=Condecoraciones;website=Sitio web;~Comandantes;current_commander=Comandante actual;ceremonial_chief=Jefe honorario;notable_commanders=Comandantes destacados;~Insignias;identification_symbol=Distintivo",
"mountain": "name=Nombre;other_name=Otros nombres;photo=Fotografía;photo_caption=Pie de imagen;~Altitud y relieve;elevation_m=Altitud (m);prominence_m=Prominencia (m);isolation_km=Aislamiento (km);parent_peak=Pico padre;listing=Listados;~Ubicación;location=Ubicación;country=País;range=Cordillera;coordinates=Coordenadas;map=Mapa;topo=Mapa topográfico;~Geología;age=Edad;type=Tipo;volcanic_arc=Arco volcánico;last_eruption=Última erupción;~Ascensos;first_ascent=Primer ascenso;easiest_route=Ruta más fácil",
"radio station": "name=Nombre;logo=Logotipo;image=Imagen;image_caption=Pie de imagen;~Emisión;city=Ciudad de licencia;country=País;area=Cobertura;branding=Nombre comercial;frequency=Frecuencia;rds=RDS;airdate=Inicio de emisiones;language=Idioma;format=Formato;~Datos técnicos;class=Clase;erp=Potencia radiada (ERP);power=Potencia;haat=Altura de antena;coordinates=Coordenadas;facility_id=ID de instalación;licensing_authority=Autoridad reguladora;~Propiedad;callsign_meaning=Significado del indicativo;former_callsigns=Indicativos anteriores;former_frequencies=Frecuencias anteriores;owner=Propietario;licensee=Concesionario;sister_stations=Emisoras hermanas;webcast=Señal en línea;website=Sitio web",
"building": "name=Nombre;native_name=Nombre nativo;former_names=Nombres anteriores;image=Imagen;caption=Pie de imagen;~Información general;status=Estado;building_type=Tipo de edificio;architectural_style=Estilo;location=Ubicación;address=Dirección;location_country=País;coordinates=Coordenadas;current_tenants=Inquilinos;named_for=Nombrado en honor a;~Obra;groundbreaking_date=Inicio de obras;topped_out_date=Coronación;completion_date=Finalización;opened_date=Inauguración;renovation_date=Renovación;cost=Coste;client=Cliente;owner=Propietario;height=Altura;~Datos técnicos;structural_system=Sistema estructural;floor_count=Plantas;floor_area=Superficie construida;elevator_count=Ascensores;~Diseño y construcción;architect=Arquitecto;architecture_firm=Estudio de arquitectura;structural_engineer=Ingeniero estructural;main_contractor=Contratista;awards=Premios;website=Sitio web",
"military conflict": "conflict=Nombre del conflicto;partof=Parte de;image=Imagen;caption=Pie de imagen;date=Fecha;place=Lugar;coordinates=Coordenadas;casus=Causa;result=Resultado;territory=Cambios territoriales;status=Estado;~Beligerantes;combatant1=Bando 1;combatant2=Bando 2;combatant3=Bando 3;~Comandantes;commander1=Comandantes del bando 1;commander2=Comandantes del bando 2;~Unidades;units1=Unidades del bando 1;units2=Unidades del bando 2;~Fuerzas;strength1=Fuerzas del bando 1;strength2=Fuerzas del bando 2;~Bajas;casualties1=Bajas del bando 1;casualties2=Bajas del bando 2;casualties3=Bajas totales o civiles;notes=Notas"
};
for(const [n,spec] of Object.entries(DETAIL)){
  const id = BASE.find(i => TEMPLATES[i].name === 'Infobox '+n) || 'x:'+n;
  TEMPLATES[id] = T('Infobox '+n, ES[n], spec);
}
const BY_NAME = {}; for(const id of BASE) BY_NAME[TEMPLATES[id].name] = id;
const catOf = n => Object.keys(CATALOG).find(c => CATALOG[c].includes(n));
const TOTAL = Object.values(CATALOG).reduce((a,l) => a+l.length, 0);
function register(id){
  if(TEMPLATES[id]) return true;
  if(!String(id).startsWith('x:')) return false;
  const n = id.slice(2), c = catOf(n); if(!c) return false;
  TEMPLATES[id] = T('Infobox '+n, ES[n] || n.charAt(0).toUpperCase()+n.slice(1), F[n] || GENERIC[c] || 'name=Nombre;image=Imagen;caption=Pie de imagen;type=Tipo;date=Fecha;location=Ubicación;website=Sitio web');
  return true;
}
// Ejemplo inventado para cualquier otra plantilla, según el nombre de cada campo
function anySample(){
  const out = {};
  for(const f of flist()){
    const k = f.k; if(f.sec || /image|logo|cover$|photo|caption|signature|^map$|medaltemplates/.test(k)) continue;
    const val = /demonym|nickname|motto|mascot/.test(k) ? pick(['Los del valle','Siempre adelante','El faro'])
      : /^(name|title|common_name|unit_name|conflict|official_name|full_name|birth_name)$/.test(k) ? (/^(person|military person|officeholder|scientist|writer|sportsperson|football biography|musical artist)$/.test(TEMPLATES[state.tpl].name.slice(8)) ? persona() : `${pick(['Proyecto','Cumbre','Archivo','Colección'])} ${pick(APELLIDOS)}`)
      : /subdivision_type/.test(k) ? pick(['Región','Provincia','Distrito'])
      : /_year$|_as_of$|^pass_year$/.test(k) ? String(rnd(1990,2026))
      : /years|^dates$|serviceyears/.test(k) ? `${rnd(1950,1999)}–${rnd(2000,2026)}`
      : /date|founded|formation|established|released|recorded|aired|term_|opened|closed|airdate|defunct|ascent|eruption|retired|turnedpro/.test(k) ? fecha(1900,2026)
      : /language/.test(k) ? pick(['Español','Inglés','Francés','Portugués'])
      : /genre/.test(k) ? pick(['Novela','Ensayo','Aventura','Misterio'])
      : /length|runtime/.test(k) ? (k === 'runtime' ? `${rnd(25,150)} min` : `${rnd(3,58)}:${rnd(10,59)}`)
      : /publisher|studio|label|manufacturer|owner|operator|company|distributor|brands|employer|architecture_firm|contractor/.test(k) ? marca()
      : /isbn/.test(k) ? `978-0-${rnd(1000,9999)}-${rnd(1000,9999)}-${rnd(0,9)}`
      : /^(series|preceded_by|followed_by|prev_title|next_title|album)$/.test(k) ? `${pick(['La saga de','Crónicas de'])} ${pick(LUGARES)}`
      : /place|location|capital|city|origin|region|source|mouth|headquarters|garrison|range|states|state$|borough|address|resting|burial|area$|area_served/.test(k) && !/_km2/.test(k) ? pick(LUGARES)
      : /country|nation|allegiance|citizenship|subdivision_name$/.test(k) ? pais()
      : /website|url|webcast/.test(k) ? web()
      : /area_|_km|elevation|height|prominence/.test(k) ? miles(rnd(20,4000))
      : /num_|pages|population|visitors|enrollment|students|staff|undergrad|postgrad|doctoral$|membership|passengers|caps|goals|number|strength|casualties|platforms|tracks|floor|elevator|size|revenue|income|assets|equity|endowment|budget|gross|cost/.test(k) && !(k === 'platforms' && state.tpl === 'x:video game') ? miles(rnd(2,90000))
      : /author|artist|director|leader_name|predecessor|successor|commander|designer|composer|editor|coach|architect|discoverer|creator|writer|producer|principal|starring|founder|president|translator|spouse|children|parents|music$|cinematography/.test(k) ? persona()
      : '';
    if(val) out[k] = val;
  }
  return out;
}
