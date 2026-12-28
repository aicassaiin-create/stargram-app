const HISTORICAL_BOOKS = [
  {
    id: "bphs",
    title: "Brihat Parashara Hora Shastra",
    author: "Maharishi Parashara",
    tradition: "Vedic / Jyotisha",
    era: "Classical India",
    tags: ["houses", "bhava", "dasha", "vimshottari", "vargas", "divisional", "yoga", "rajayoga", "shadbala", "love", "career", "wealth", "remedies"],
    coreIdea: "Foundational encyclopedia of Vedic horoscopy introducing the 16 Vargas (divisional charts), Shadbala (six-fold planetary strength), Vimshottari Dasha timing, and planetary aspects.",
    rules: [
      "Lords of Kendra (1, 4, 7, 10) and Trikona (1, 5, 9) associating together create Rajayoga for authority and rise.",
      "The 10th house and its lord (plus Dasamsha D-10) govern profession, status, and public deeds.",
      "The 2nd and 11th houses govern accumulated wealth and gains; the 5th and 9th govern intelligence, children, and fortune.",
      "Vimshottari Dasha (120-year Moon-nakshatra cycle) determines when natal promises actually manifest."
    ]
  },
  {
    id: "brihat-jataka",
    title: "Brihat Jataka",
    author: "Varahamihira",
    tradition: "Vedic / Jyotisha",
    era: "6th Century CE",
    tags: ["natal", "birth chart", "signs", "rashi", "nabhasa", "yoga", "longevity", "profession", "marriage", "moon"],
    coreIdea: "Concise Sanskrit classic on natal horoscopy, Nabhasa Yogas, planetary dignities, female horoscopy, and Ashtakavarga.",
    rules: [
      "The Moon's sign and strength at birth shape mind, temperament, and early resilience.",
      "Pancha Mahapurusha Yogas form when Mars, Mercury, Jupiter, Venus, or Saturn occupy their own or exaltation sign in a Kendra.",
      "Profession is judged from the 10th house from Lagna, Moon, or Sun—whichever is strongest."
    ]
  },
  {
    id: "phaladeepika",
    title: "Phaladeepika",
    author: "Mantreswara",
    tradition: "Vedic / Jyotisha",
    era: "13th–16th Century CE",
    tags: ["transits", "gochara", "avastha", "houses", "bhava", "career", "wealth", "love", "marriage", "saturn", "jupiter"],
    coreIdea: "Practical treatise on planetary states (Avasthas), house results, Pancha Mahapurusha Yogas, and Gochara (planetary transits).",
    rules: [
      "Transits (Gochara) are always read from the natal Moon sign, and their fruit depends on whether the natal Dasha supports them.",
      "Jupiter transiting the 2nd, 5th, 7th, 9th, or 11th from the natal Moon brings growth, marriage, or fortune.",
      "Saturn transiting 12th, 1st, and 2nd from the Moon (Sade Sati) tests discipline and strips away illusions."
    ]
  },
  {
    id: "saravali",
    title: "Saravali",
    author: "Kalyana Varma",
    tradition: "Vedic / Jyotisha",
    era: "8th–10th Century CE",
    tags: ["moon", "sunapha", "anapha", "durudhara", "conjunctions", "signs", "houses", "wealth", "character"],
    coreIdea: "Detailed compendium of planetary combinations in signs and houses, lunar yogas, and multi-planet conjunctions.",
    rules: [
      "Planets (other than the Sun) in the 2nd or 12th from the Moon form Sunapha, Anapha, or Durudhara Yogas, stabilizing wealth and support.",
      "Kemadruma (Moon with no flanking planets and no benefic aspect) creates periods of solitude or self-reliance.",
      "Exalted planets in friendly signs multiply the strength of the house they occupy."
    ]
  },
  {
    id: "jataka-parijata",
    title: "Jataka Parijata",
    author: "Vaidyanatha Dikshita",
    tradition: "Vedic / Jyotisha",
    era: "15th Century CE",
    tags: ["yoga", "marriage", "progeny", "timing", "dasha", "kalachakra", "remedies", "wealth"],
    coreIdea: "Monumental synthesis of classical Vedic yogas, marriage and progeny timing, and Kalachakra Dasha.",
    rules: [
      "Marriage harmony depends on the 7th house, 7th lord, Venus (Kalatrakaraka), and the Navamsha (D-9) chart.",
      "Benefics in Kendras (1, 4, 7, 10) protect the chart from afflictions and stabilize life path."
    ]
  },
  {
    id: "uttara-kalamrita",
    title: "Uttara Kalamrita",
    author: "Kalidasa",
    tradition: "Vedic / Jyotisha",
    era: "17th Century CE",
    tags: ["karaka", "houses", "rahu", "ketu", "kendradhipati", "dasha", "sub-periods", "wealth", "career"],
    coreIdea: "Sharp analytical text expanding house significations, Kendradhipati Dosha, and Rahu-Ketu interpretation.",
    rules: [
      "Rahu and Ketu act like the lord of the sign they occupy and the planets conjoining or aspecting them.",
      "Natural benefics owning Kendras (4, 7, 10) lose some beneficence unless they also own a Trikona or occupy their own sign.",
      "Mutual exchange (Parivartana) between house lords binds their two life areas tightly together."
    ]
  },
  {
    id: "hora-sara",
    title: "Hora Sara",
    author: "Prithuyasas",
    tradition: "Vedic / Jyotisha",
    era: "6th–7th Century CE",
    tags: ["ascendant", "lagna", "rising", "moon", "longevity", "profession", "character"],
    coreIdea: "Classical work by Varahamihira's son focusing on ascendant traits, lunar combinations, and livelihood.",
    rules: [
      "The Rising sign (Lagna) and its lord determine physical vitality, self-direction, and how the world receives you.",
      "The lord of the 10th house in the 9th or 11th favors independent enterprise and respected counsel."
    ]
  },
  {
    id: "prasna-marga",
    title: "Prasna Marga",
    author: "Panakkad Namboodiri",
    tradition: "Vedic / Jyotisha",
    era: "17th Century CE",
    tags: ["horary", "prasna", "question", "timing", "omens", "remedies", "decisions"],
    coreIdea: "Kerala masterwork on Prasna (horary) astrology—answering urgent questions from the chart of the moment.",
    rules: [
      "A question asked with sincere focus reflects in the Lagna of that exact moment (Prasna Lagna).",
      "Benefics in the Prasna Lagna or 11th house indicate swift success; malefics in the 8th or 12th warn to pause."
    ]
  },
  {
    id: "jaimini-sutras",
    title: "Jaimini Sutras",
    author: "Maharishi Jaimini",
    tradition: "Vedic / Jyotisha",
    era: "Classical India",
    tags: ["atmakaraka", "chara dasha", "rashi drishti", "arudha", "soul", "purpose", "career"],
    coreIdea: "Aphoristic alternative Vedic system using Chara Karakas (variable significators), sign aspects, and Arudha Padas.",
    rules: [
      "The planet with the highest degree in any sign is the Atmakaraka—the soul's primary lesson and desire in this lifetime.",
      "The Karakamsha (Atmakaraka's sign in Navamsha) reveals true spiritual and vocational calling.",
      "Arudha Lagna (AL) shows public perception, status, and how others experience your actions."
    ]
  },
  {
    id: "surya-siddhanta",
    title: "Surya Siddhanta",
    author: "Classical Siddhanta Tradition",
    tradition: "Vedic / Jyotisha",
    era: "4th–5th Century CE",
    tags: ["astronomy", "ephemeris", "ayanamsha", "eclipses", "lunar phase", "sun", "moon", "time"],
    coreIdea: "Foundational Indian astronomical treatise calculating planetary longitudes, lunar phases (Tithis), and eclipse geometry.",
    rules: [
      "Sidereal (Nirayana) longitudes anchor Vedic nakshatras against the fixed stars.",
      "Lunar phases (Tithis) measure the exact 12-degree angular separation between Sun and Moon."
    ]
  },
  {
    id: "mul-apin",
    title: "MUL.APIN",
    author: "Mesopotamian Scribes",
    tradition: "Babylonian & Hellenistic",
    era: "c. 1000–686 BCE",
    tags: ["history", "babylon", "stars", "constellations", "planets", "cycles", "omens"],
    coreIdea: "Oldest surviving systematic star catalogue and planetary omen compendium from ancient Babylon.",
    rules: [
      "Astrology began by observing heliacal risings of fixed stars and planetary stations along the Path of the Moon (ecliptic).",
      "Synchronizing lunar months with solar seasons laid the mathematical base for the 12-sign zodiac."
    ]
  },
  {
    id: "enuma-anu-enlil",
    title: "Enuma Anu Enlil",
    author: "Babylonian Astrologers",
    tradition: "Babylonian & Hellenistic",
    era: "2nd–1st Millennium BCE",
    tags: ["omens", "mundane", "eclipses", "moon", "history", "weather", "kings"],
    coreIdea: "70-tablet Mesopotamian omen series correlating lunar eclipses, halos, and planetary appearances with collective fate.",
    rules: [
      "Eclipses and planetary conjunctions were read as celestial signs for kingdoms, harvests, and public stability.",
      "The Moon's visibility and color at crescent phase signaled the mood of the coming month."
    ]
  },
  {
    id: "tetrabiblos",
    title: "Tetrabiblos (Apotelesmatika)",
    author: "Claudius Ptolemy",
    tradition: "Babylonian & Hellenistic",
    era: "2nd Century CE",
    tags: ["tropical", "seasons", "temperament", "aspects", "sun", "moon", "natal", "compatibility", "science"],
    coreIdea: "Systematic Greek synthesis grounding astrology in natural philosophy, seasonal temperaments, and geometric aspects.",
    rules: [
      "The tropical zodiac aligns with the equinoxes and solstices—hot, cold, moist, and dry seasonal qualities.",
      "Trine (120°) and Sextile (60°) aspects harmonize signs of compatible gender/element; Square (90°) and Opposition (180°) create tension and action.",
      "Compatibility (synastry) is strongest when the Sun and Moon of two charts form trines, sextiles, or conjunctions."
    ]
  },
  {
    id: "anthologiae",
    title: "Anthologiae",
    author: "Vettius Valens",
    tradition: "Babylonian & Hellenistic",
    era: "2nd Century CE",
    tags: ["profections", "zodiacal releasing", "lots", "fortune", "career", "timing", "natal", "practical"],
    coreIdea: "Nine-book practical manual featuring over 120 real Hellenistic charts, annual profections, and the Lot of Fortune.",
    rules: [
      "Annual Profections advance the Ascendant one sign per year of life; the ruler of that sign becomes the Lord of the Year.",
      "The Lot of Fortune (Ascendant + Moon - Sun by day) shows material circumstances, health, and body.",
      "The Lot of Spirit (Ascendant + Sun - Moon by day) shows career, intention, and intellect."
    ]
  },
  {
    id: "carmen-astrologicum",
    title: "Carmen Astrologicum",
    author: "Dorotheus of Sidon",
    tradition: "Babylonian & Hellenistic",
    era: "1st Century CE",
    tags: ["triplicity", "electional", "marriage", "timing", "natal", "decisions"],
    coreIdea: "Five-book verse treatise on triplicity rulers, timing of life chapters, and electional (katarchic) astrology.",
    rules: [
      "Three triplicity rulers of the Sun (day) or Moon (night) divide life into early, middle, and late chapters.",
      "For starting a venture or marriage, ensure the Moon is waxing, unafflicted, and applying to a benefic."
    ]
  },
  {
    id: "astronomica",
    title: "Astronomica",
    author: "Marcus Manilius",
    tradition: "Babylonian & Hellenistic",
    era: "1st Century CE",
    tags: ["decans", "houses", "temples", "zodiac", "stoic", "fate", "signs"],
    coreIdea: "Latin didactic poem detailing zodiacal signs, the 12 celestial temples (houses), decans, and cosmic sympathy.",
    rules: [
      "The 1st temple (Horoscopus) governs life and temperament; the 10th (Midheaven) governs honor and public achievement.",
      "Each 30° sign is divided into three 10° decans, shading its expression."
    ]
  },
  {
    id: "mathesis",
    title: "Mathesis",
    author: "Julius Firmicus Maternus",
    tradition: "Babylonian & Hellenistic",
    era: "4th Century CE",
    tags: ["natal", "antiscia", "houses", "planets", "ethics", "character"],
    coreIdea: "Eight-book Latin synthesis of Hellenistic natal astrology, planetary combinations, and ethical counsel for astrologers.",
    rules: [
      "Planets in the 1st, 10th, 7th, or 4th angles exert the loudest influence over one's life story.",
      "An astrologer must speak with integrity, clarity, and restraint rather than fear."
    ]
  },
  {
    id: "eisagogika",
    title: "Introduction to Astrology (Eisagogika)",
    author: "Paulus Alexandrinus",
    tradition: "Babylonian & Hellenistic",
    era: "378 CE",
    tags: ["sect", "day", "night", "joys", "houses", "basics", "planets"],
    coreIdea: "Clear late-antique textbook defining Sect (diurnal vs. nocturnal charts) and the Planetary Joys in the 12 houses.",
    rules: [
      "In a day chart, Sun, Jupiter, and Saturn are of the diurnal sect; in a night chart, Moon, Venus, and Mars lead.",
      "Mercury rejoices in the 1st house, Moon in the 3rd, Venus in the 5th, Mars in the 6th, Sun in the 9th, Jupiter in the 11th, Saturn in the 12th."
    ]
  },
  {
    id: "great-introduction",
    title: "Great Introduction to Astrology",
    author: "Abu Ma'shar al-Balkhi",
    tradition: "Persian & Arabic",
    era: "9th Century CE",
    tags: ["dignities", "lots", "arabic parts", "elements", "planets", "history"],
    coreIdea: "Landmark Baghdad treatise uniting Greek, Persian, and Indian doctrines, essential dignities, and Arabic Parts.",
    rules: [
      "Essential dignity (domicile, exaltation, triplicity, term, face) measures a planet's innate quality and resources.",
      "A planet in its own sign acts like a host in its own house; in detriment or fall, it must work through external help."
    ]
  },
  {
    id: "great-conjunctions",
    title: "Book of Religions and Dynasties (Great Conjunctions)",
    author: "Abu Ma'shar al-Balkhi",
    tradition: "Persian & Arabic",
    era: "9th Century CE",
    tags: ["mundane", "saturn", "jupiter", "conjunctions", "epochs", "world", "history"],
    coreIdea: "Classic of mundane astrology tracking 20-year Jupiter-Saturn conjunctions and 200-year elemental shifts.",
    rules: [
      "Jupiter-Saturn conjunctions every ~20 years mark new social, economic, and leadership cycles.",
      "When conjunctions shift into a new element (e.g., Earth to Air), historical eras transform."
    ]
  },
  {
    id: "al-biruni-elements",
    title: "Elements of the Art of Astrology",
    author: "Al-Biruni",
    tradition: "Persian & Arabic",
    era: "1029 CE",
    tags: ["astronomy", "mathematics", "india", "dignities", "houses", "basics", "clarity"],
    coreIdea: "Question-and-answer encyclopedia by the polymath Al-Biruni uniting mathematics, astronomy, and Indo-Islamic astrology.",
    rules: [
      "Sound astrological judgement requires accurate astronomical geometry first.",
      "Every planet carries both natural significations and accidental roles determined by house rulership."
    ]
  },
  {
    id: "kitab-al-mawalid",
    title: "Kitab al-Mawalid (On Nativities)",
    author: "Umar al-Tabari",
    tradition: "Persian & Arabic",
    era: "8th–9th Century CE",
    tags: ["natal", "almuten", "longevity", "timing", "parents", "career"],
    coreIdea: "Influential Persian-Arabic natal manual teaching how to find the Almuten (chart ruler) and judge life chapters.",
    rules: [
      "The Almuten Figuris—the planet with the highest combined dignity across Sun, Moon, Ascendant, and Fortune—steers the life's main theme.",
      "Always inspect the condition of the Moon before judging emotional stability or early life."
    ]
  },
  {
    id: "nine-judges",
    title: "The Book of the Nine Judges",
    author: "Al-Kindi, Sahl ibn Bishr, Masha'allah et al.",
    tradition: "Persian & Arabic",
    era: "8th–12th Century CE",
    tags: ["horary", "questions", "decisions", "travel", "wealth", "lost", "love"],
    coreIdea: "Compendium of nine Arabic masters on horary interrogations, travel, business, and relationship questions.",
    rules: [
      "If the Moon is Void of Course (makes no major applying aspect before leaving its sign), matters rarely change or come to nothing.",
      "Applying aspects show what is about to happen; separating aspects show what has already passed."
    ]
  },
  {
    id: "mashaallah-reception",
    title: "On Reception & Interrogations",
    author: "Masha'allah ibn Athari",
    tradition: "Persian & Arabic",
    era: "8th Century CE",
    tags: ["horary", "reception", "aspects", "love", "help", "negotiation"],
    coreIdea: "Foundational manual on planetary reception—how planets help each other when placed in each other's dignities.",
    rules: [
      "Mutual Reception (Planet A in Planet B's sign and vice versa) allows two seemingly blocked factors to cooperate and succeed.",
      "Even a square or opposition can produce a positive outcome when accompanied by strong mutual reception."
    ]
  },
  {
    id: "liber-astronomiae",
    title: "Liber Astronomiae",
    author: "Guido Bonatti",
    tradition: "Medieval & Renaissance",
    era: "13th Century CE",
    tags: ["considerations", "horary", "electional", "natal", "rules", "warnings"],
    coreIdea: "Ten-part medieval masterwork famous for its 146 Considerations on chart validity, combustion, and perfection.",
    rules: [
      "A planet within 8.5° of the Sun is Combust (hidden/overwhelmed); within 17 arcminutes (Cazimi), it is extraordinarily empowered.",
      "Perfection occurs by conjunction, aspect, translation of light, or collection of light."
    ]
  },
  {
    id: "centiloquium",
    title: "Centiloquium",
    author: "Pseudo-Ptolemy / Ahmad ibn Yusuf",
    tradition: "Medieval & Renaissance",
    era: "10th–13th Century CE",
    tags: ["aphorisms", "wisdom", "free will", "electional", "love", "decisions"],
    coreIdea: "100 famous astrological aphorisms emphasizing free will, timing, and concise diagnostic rules.",
    rules: [
      "Aphorism 5: A skillful person can avert many planetary effects by knowing their nature in advance ('The wise man rules his stars').",
      "Aphorism 20: Do not pierce or treat a bodily part while the Moon transits the sign governing that part."
    ]
  },
  {
    id: "ficino-three-books",
    title: "Three Books on Life (De Vita Coelitus Comparanda)",
    author: "Marsilio Ficino",
    tradition: "Medieval & Renaissance",
    era: "1489 CE",
    tags: ["wellness", "health", "melancholy", "saturn", "sun", "venus", "jupiter", "remedies", "music"],
    coreIdea: "Renaissance treatise on balancing Saturnian melancholy with Solar, Jovian, and Venusian habits, colors, and music.",
    rules: [
      "Balance heavy Saturnian focus with the Three Graces: Sun (vitality, light), Jupiter (wisdom, generosity), and Venus (joy, art).",
      "Daily rhythm, sunlight, music, and warm nourishment harmonize planetary temperaments."
    ]
  },
  {
    id: "agrippa-occulta",
    title: "De Occulta Philosophia",
    author: "Heinrich Cornelius Agrippa",
    tradition: "Medieval & Renaissance",
    era: "1533 CE",
    tags: ["correspondences", "colors", "numbers", "planets", "talismans", "remedies"],
    coreIdea: "Renaissance encyclopedia of planetary correspondences—linking planets to colors, numbers, herbs, stones, and days.",
    rules: [
      "Each planet resonates with a specific day, color, metal, and number (e.g., Sun=Sunday/Gold, Moon=Monday/Silver, Mars=Tuesday/Red, Jupiter=Thursday/Yellow).",
      "Aligning actions with the planetary hour and day strengthens intention."
    ]
  },
  {
    id: "christian-astrology",
    title: "Christian Astrology",
    author: "William Lilly",
    tradition: "Medieval & Renaissance",
    era: "1647 CE",
    tags: ["horary", "natal", "dignities", "love", "career", "wealth", "houses", "lilly"],
    coreIdea: "The landmark English manual of traditional astrology—systematic essential/accidental dignity tables and horary judgement.",
    rules: [
      "Judge the querent by the 1st house and Moon; judge career by the 10th, wealth by the 2nd, and love/partnerships by the 7th.",
      "A planet in an Angular house (1, 4, 7, 10) has maximum power to act; Cadent houses (3, 6, 9, 12) act more quietly."
    ]
  },
  {
    id: "astrologia-gallica",
    title: "Astrologia Gallica",
    author: "Jean-Baptiste Morin",
    tradition: "Medieval & Renaissance",
    era: "1661 CE",
    tags: ["rulership", "determinations", "houses", "aspects", "natal", "career"],
    coreIdea: "French masterwork on planetary determinations—ranking sign rulership, house placement, and aspectual geometry.",
    rules: [
      "A planet's universal nature (e.g., Venus = harmony) is always shaped by its local house determination (where it sits and what it rules).",
      "Never judge a single placement in isolation; synthesize sign, house, rulership, and aspects together."
    ]
  }
];
