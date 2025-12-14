// ==============================================
// ARCANA CELESTIA - COMPLETE MYSTICAL PORTAL
// ==============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🔮 Arcana Celestia Portal Fully Activated 🔮');
    
    // ==================== LANGUAGE SYSTEM ====================
    let currentLanguage = 'en';
    const translations = {
        en: {
            // UI Elements
            heroTitle: "ARCANA CELESTIA",
            heroTagline: "Where Stars Whisper Secrets & Destiny Unfolds",
            heroDescription: "Enter your birth details to unlock cosmic wisdom, zodiac secrets, and mystical insights woven by the universe itself.",
            enterPortal: "ENTER THE COSMIC PORTAL",
            scrollHint: "Scroll to Begin Journey",
            
            // Mystical Experience Section
            mysticalExperience: "THE MYSTICAL EXPERIENCE",
            mysticalSubtitle: "Three pillars of cosmic revelation await your discovery",
            zodiacRevelation: "Zodiac Revelation",
            zodiacRevelationDesc: "Uncover your true astrological essence with precise zodiac calculations based on celestial alignments at your moment of birth.",
            zodiacRevelationDetail: "Western & Chinese Zodiac",
            temporalInsight: "Temporal Insight",
            temporalInsightDesc: "Discover how your birth year imprints upon your soul, revealing generational traits and hidden temporal patterns.",
            temporalInsightDetail: "Past, Present & Future Echoes",
            arcaneKnowledge: "Arcane Knowledge",
            arcaneKnowledgeDesc: "Receive personalized mystical guidance, compatible pairings, and cosmic advice from the celestial realms.",
            arcaneKnowledgeDetail: "Ancient Wisdom Applied",
            
            // Form
            dateLabel: "DATE OF COSMIC ARRIVAL",
            dateHint: "The celestial bodies were in precise alignment at this moment",
            advancedInsights: "Include advanced celestial insights",
            moonPhase: "Calculate lunar phase at birth",
            unlockButton: "UNLOCK COSMIC PROFILE",
            privacyNote: "Your birth data remains ephemeral - not stored, only interpreted",
            
            // Results
            cosmicManifest: "YOUR COSMIC MANIFEST",
            consultAgain: "CONSULT AGAIN",
            essentialNature: "ESSENTIAL NATURE",
            cosmicElements: "COSMIC ELEMENTS",
            soulResonance: "SOUL RESONANCE",
            temporalSignature: "TEMPORAL SIGNATURE",
            associatedTarot: "ASSOCIATED TAROT",
            resonantCrystal: "RESONANT CRYSTAL",
            celestialGuidance: "CELESTIAL GUIDANCE",
            easternEcho: "EASTERN ECHO",
            
            // Actions
            shareManifest: "SHARE MANIFEST",
            downloadReading: "DOWNLOAD READING",
            getQRCode: "GET QR CODE",
            
            // Footer
            cosmicWisdom: "Cosmic Wisdom Since 2023",
            stellarBlog: "Stellar Blog",
            cosmicLibrary: "Cosmic Library",
            contactOracles: "Contact Oracles",
            privacyCovenant: "Privacy Covenant",
            wovenWith: "Woven with stardust and",
            allRights: "All cosmic rights reserved"
        },
        
        es: {
            // UI Elements
            heroTitle: "ARCANA CELESTIA",
            heroTagline: "Donde las Estrellas Susurran Secretos y el Destino se Revela",
            heroDescription: "Ingresa tus datos de nacimiento para desbloquear sabiduría cósmica, secretos zodiacales e insights místicos tejidos por el universo mismo.",
            enterPortal: "ENTRAR AL PORTAL CÓSMICO",
            scrollHint: "Desplázate para Comenzar el Viaje",
            
            // Mystical Experience Section
            mysticalExperience: "LA EXPERIENCIA MÍSTICA",
            mysticalSubtitle: "Tres pilares de revelación cósmica aguardan tu descubrimiento",
            zodiacRevelation: "Revelación Zodiacal",
            zodiacRevelationDesc: "Descubre tu esencia astrológica verdadera con cálculos zodiacales precisos basados en alineaciones celestiales en tu momento de nacimiento.",
            zodiacRevelationDetail: "Zodiaco Occidental y Chino",
            temporalInsight: "Perspectiva Temporal",
            temporalInsightDesc: "Descubre cómo tu año de nacimiento imprime en tu alma, revelando rasgos generacionales y patrones temporales ocultos.",
            temporalInsightDetail: "Ecos del Pasado, Presente y Futuro",
            arcaneKnowledge: "Conocimiento Arcano",
            arcaneKnowledgeDesc: "Recibe guía mística personalizada, emparejamientos compatibles y consejos cósmicos de los reinos celestiales.",
            arcaneKnowledgeDetail: "Sabiduría Antigua Aplicada",
            
            // Form
            dateLabel: "FECHA DE LLEGADA CÓSMICA",
            dateHint: "Los cuerpos celestes estaban en alineación precisa en este momento",
            advancedInsights: "Incluir insights celestiales avanzados",
            moonPhase: "Calcular fase lunar al nacer",
            unlockButton: "DESBLOQUEAR PERFIL CÓSMICO",
            privacyNote: "Tus datos de nacimiento permanecen efímeros - no se almacenan, solo se interpretan",
            
            // Results
            cosmicManifest: "TU MANIFIESTO CÓSMICO",
            consultAgain: "CONSULTAR NUEVAMENTE",
            essentialNature: "NATURALEZA ESENCIAL",
            cosmicElements: "ELEMENTOS CÓSMICOS",
            soulResonance: "RESONANCIA DEL ALMA",
            temporalSignature: "FIRMA TEMPORAL",
            associatedTarot: "TAROT ASOCIADO",
            resonantCrystal: "CRISTAL RESONANTE",
            celestialGuidance: "GUÍA CELESTIAL",
            easternEcho: "ECO ORIENTAL",
            
            // Actions
            shareManifest: "COMPARTIR MANIFIESTO",
            downloadReading: "DESCARGAR LECTURA",
            getQRCode: "OBTENER CÓDIGO QR",
            
            // Footer
            cosmicWisdom: "Sabiduría Cósmica Desde 2023",
            stellarBlog: "Blog Estelar",
            cosmicLibrary: "Biblioteca Cósmica",
            contactOracles: "Contactar Oráculos",
            privacyCovenant: "Pacto de Privacidad",
            wovenWith: "Tejido con polvo de estrellas y",
            allRights: "Todos los derechos cósmicos reservados"
        },
        
        fr: {
            // UI Elements
            heroTitle: "ARCANA CELESTIA",
            heroTagline: "Où les Étoiles Chuchotent des Secrets et le Destin se Dévoile",
            heroDescription: "Entrez vos détails de naissance pour débloquer la sagesse cosmique, les secrets du zodiaque et les aperçus mystiques tissés par l'univers lui-même.",
            enterPortal: "ENTRER DANS LE PORTAL COSMIQUE",
            scrollHint: "Faites défiler pour Commencer le Voyage",
            
            // Mystical Experience Section
            mysticalExperience: "L'EXPÉRIENCE MYSTIQUE",
            mysticalSubtitle: "Trois piliers de révélation cosmique attendent votre découverte",
            zodiacRevelation: "Révélation Zodiacale",
            zodiacRevelationDesc: "Découvrez votre véritable essence astrologique avec des calculs zodiacaux précis basés sur les alignements célestes au moment de votre naissance.",
            zodiacRevelationDetail: "Zodiaque Occidental et Chinois",
            temporalInsight: "Perspective Temporelle",
            temporalInsightDesc: "Découvrez comment votre année de naissance imprime votre âme, révélant des traits générationnels et des modèles temporels cachés.",
            temporalInsightDetail: "Échos du Passé, Présent et Futur",
            arcaneKnowledge: "Connaissance Arcane",
            arcaneKnowledgeDesc: "Recevez des conseils mystiques personnalisés, des compatibilités et des conseils cosmiques des royaumes célestes.",
            arcaneKnowledgeDetail: "Sagesse Ancienne Appliquée",
            
            // Form
            dateLabel: "DATE D'ARRIVÉE COSMIQUE",
            dateHint: "Les corps célestes étaient en alignement précis à ce moment",
            advancedInsights: "Inclure des aperçus célestes avancés",
            moonPhase: "Calculer la phase lunaire à la naissance",
            unlockButton: "DÉBLOQUER LE PROFIL COSMIQUE",
            privacyNote: "Vos données de naissance restent éphémères - non stockées, seulement interprétées",
            
            // Results
            cosmicManifest: "VOTRE MANIFESTE COSMIQUE",
            consultAgain: "CONSULTER À NOUVEAU",
            essentialNature: "NATURE ESSENTIELLE",
            cosmicElements: "ÉLÉMENTS CÓSMIQUES",
            soulResonance: "RÉSONANCE DE L'ÂME",
            temporalSignature: "SIGNATURE TEMPORELLE",
            associatedTarot: "TAROT ASSOCIÉ",
            resonantCrystal: "CRISTAL RÉSONANT",
            celestialGuidance: "GUIDANCE CÉLESTE",
            easternEcho: "ÉCHO ORIENTAL",
            
            // Actions
            shareManifest: "PARTAGER LE MANIFESTE",
            downloadReading: "TÉLÉCHARGER LA LECTURE",
            getQRCode: "OBTENIR LE CODE QR",
            
            // Footer
            cosmicWisdom: "Sagesse Cosmique Depuis 2023",
            stellarBlog: "Blog Stellaire",
            cosmicLibrary: "Biblioteca Cosmique",
            contactOracles: "Contacter les Oracles",
            privacyCovenant: "Pacte de Confidentialité",
            wovenWith: "Tissé avec de la poussière d'étoiles et",
            allRights: "Tous droits cosmiques réservés"
        },
        
        de: {
            // UI Elements
            heroTitle: "ARCANA CELESTIA",
            heroTagline: "Wo Sterne Geheimnisse Flüstern und Sich Das Schicksal Enthüllt",
            heroDescription: "Geben Sie Ihre Geburtsdaten ein, um kosmische Weisheit, Tierkreisgeheimnisse und mystische Einblicke freizuschalten, die vom Universum selbst gewoben wurden.",
            enterPortal: "BETRETEN SIE DAS KOSMISCHE PORTAL",
            scrollHint: "Scrollen Sie, um die Reise zu Beginnen",
            
            // Mystical Experience Section
            mysticalExperience: "DIE MYSTISCHE ERFAHRUNG",
            mysticalSubtitle: "Drei Säulen der kosmischen Offenbarung erwarten Ihre Entdeckung",
            zodiacRevelation: "Tierkreis-Enthüllung",
            zodiacRevelationDesc: "Entdecken Sie Ihr wahres astrologisches Wesen mit präzisen Tierkreisberechnungen basierend auf himmlischen Ausrichtungen zu Ihrem Geburtsmoment.",
            zodiacRevelationDetail: "Westlicher und Chinesischer Tierkreis",
            temporalInsight: "Zeitliche Einsicht",
            temporalInsightDesc: "Entdecken Sie, wie Ihr Geburtsjahr Ihre Seele prägt, generationelle Merkmale und verborgene zeitliche Muster offenbart.",
            temporalInsightDetail: "Echos der Vergangenheit, Gegenwart und Zukunft",
            arcaneKnowledge: "Geheimes Wissen",
            arcaneKnowledgeDesc: "Erhalten Sie persönliche mystische Führung, passende Partner und kosmische Ratschläge von den himmlischen Reichen.",
            arcaneKnowledgeDetail: "Alte Weisheit Angewendet",
            
            // Form
            dateLabel: "DATUM DER KOSMISCHEN ANKUNFT",
            dateHint: "Die Himmelskörper waren in diesem Moment in präziser Ausrichtung",
            advancedInsights: "Erweiterte himmlische Einblicke einschließen",
            moonPhase: "Mondphase bei der Geburt berechnen",
            unlockButton: "KOSMISCHES PROFIL FREISCHALTEN",
            privacyNote: "Ihre Geburtsdaten bleiben ephemer - nicht gespeichert, nur interpretiert",
            
            // Results
            cosmicManifest: "IHR KOSMISCHES MANIFEST",
            consultAgain: "ERNEUT KONSULTIEREN",
            essentialNature: "WESENTLICHE NATUR",
            cosmicElements: "KOSMISCHE ELEMENTE",
            soulResonance: "SEELENRESONANZ",
            temporalSignature: "ZEITLICHE SIGNATUR",
            associatedTarot: "ASSOCIIERTES TAROT",
            resonantCrystal: "RESONIERENDER KRISTALL",
            celestialGuidance: "HIMMLISCHE FÜHRUNG",
            easternEcho: "ÖSTLICHES ECHO",
            
            // Actions
            shareManifest: "MANIFEST TEILEN",
            downloadReading: "LESUNG HERUNTERLADEN",
            getQRCode: "QR-CODE ERHALTEN",
            
            // Footer
            cosmicWisdom: "Kosmische Weisheit Seit 2023",
            stellarBlog: "Stellare Blog",
            cosmicLibrary: "Kosmische Bibliothek",
            contactOracles: "Orakel Kontaktieren",
            privacyCovenant: "Datenschutzvereinbarung",
            wovenWith: "Gewebt mit Sternenstaub und",
            allRights: "Alle kosmischen Rechte vorbehalten"
        }
    };
    
    // ZODIAC TRANSLATIONS (YOUR ORIGINAL CODE - KEPT INTACT)
    const zodiacTranslations = {
        en: {
            aries: {
                name: "ARIES",
                description: "The Cardinal Fire - Pioneer of the Zodiac",
                traits: "Bold, Determined, Passionate, Courageous, Energetic",
                element: "Fire • Ruled by Mars • Cardinal Quality",
                compatibility: "Harmonizes with: Leo, Sagittarius, Gemini",
                insight: "Mars fuels your ambition today - charge forward fearlessly.",
                tarot: "The Emperor - Authority & Structure",
                crystal: "Bloodstone - Courage & Vitality"
            },
            taurus: {
                name: "TAURUS",
                description: "The Fixed Earth - Stabilizer of the Zodiac",
                traits: "Patient, Reliable, Sensual, Artistic, Grounded",
                element: "Earth • Ruled by Venus • Fixed Quality",
                compatibility: "Harmonizes with: Virgo, Capricorn, Cancer",
                insight: "Venus brings beauty to your surroundings - create something lasting.",
                tarot: "The Hierophant - Tradition & Spirituality",
                crystal: "Emerald - Abundance & Growth"
            },
            gemini: {
                name: "GEMINI",
                description: "The Mutable Air - Communicator of the Zodiac",
                traits: "Adaptable, Curious, Communicative, Witty, Expressive",
                element: "Air • Ruled by Mercury • Mutable Quality",
                compatibility: "Harmonizes with: Libra, Aquarius, Aries",
                insight: "Mercury sharpens your mind - share your ideas today.",
                tarot: "The Lovers - Choices & Connections",
                crystal: "Agate - Communication & Clarity"
            },
            cancer: {
                name: "CANCER",
                description: "The Cardinal Water - Nurturer of the Zodiac",
                traits: "Intuitive, Nurturing, Protective, Emotional, Empathetic",
                element: "Water • Ruled by Moon • Cardinal Quality",
                compatibility: "Harmonizes with: Scorpio, Pisces, Taurus",
                insight: "The Moon heightens your intuition - trust your feelings.",
                tarot: "The Chariot - Control & Willpower",
                crystal: "Moonstone - Intuition & Dreams"
            },
            leo: {
                name: "LEO",
                description: "The Fixed Fire - Performer of the Zodiac",
                traits: "Charismatic, Generous, Dramatic, Loyal, Creative",
                element: "Fire • Ruled by Sun • Fixed Quality",
                compatibility: "Harmonizes with: Aries, Sagittarius, Gemini",
                insight: "The Sun shines on you - step into the spotlight.",
                tarot: "Strength - Courage & Compassion",
                crystal: "Ruby - Passion & Leadership"
            },
            virgo: {
                name: "VIRGO",
                description: "The Mutable Earth - Analyst of the Zodiac",
                traits: "Analytical, Practical, Organized, Helpful, Modest",
                element: "Earth • Ruled by Mercury • Mutable Quality",
                compatibility: "Harmonizes with: Taurus, Capricorn, Cancer",
                insight: "Mercury brings precision - perfect your craft today.",
                tarot: "The Hermit - Wisdom & Introspection",
                crystal: "Peridot - Healing & Protection"
            },
            libra: {
                name: "LIBRA",
                description: "The Cardinal Air - Diplomat of the Zodiac",
                traits: "Diplomatic, Fair-minded, Social, Romantic, Harmonious",
                element: "Air • Ruled by Venus • Cardinal Quality",
                compatibility: "Harmonizes with: Gemini, Aquarius, Leo",
                insight: "Venus seeks balance - create harmony around you.",
                tarot: "Justice - Fairness & Truth",
                crystal: "Opal - Love & Passion"
            },
            scorpio: {
                name: "SCORPIO",
                description: "The Fixed Water - Transformer of the Zodiac",
                traits: "Passionate, Resourceful, Determined, Mysterious, Intense",
                element: "Water • Ruled by Pluto • Fixed Quality",
                compatibility: "Harmonizes with: Cancer, Pisces, Virgo",
                insight: "Pluto brings transformation - embrace deep change.",
                tarot: "Death - Transformation & Rebirth",
                crystal: "Obsidian - Protection & Grounding"
            },
            sagittarius: {
                name: "SAGITTARIUS",
                description: "The Mutable Fire - Explorer of the Zodiac",
                traits: "Adventurous, Optimistic, Philosophical, Honest, Free-spirited",
                element: "Fire • Ruled by Jupiter • Mutable Quality",
                compatibility: "Harmonizes with: Aries, Leo, Libra",
                insight: "Jupiter expands your horizons - seek adventure today.",
                tarot: "Temperance - Balance & Moderation",
                crystal: "Turquoise - Wisdom & Protection"
            },
            capricorn: {
                name: "CAPRICORN",
                description: "The Cardinal Earth - Achiever of the Zodiac",
                traits: "Ambitious, Disciplined, Responsible, Patient, Strategic",
                element: "Earth • Ruled by Saturn • Cardinal Quality",
                compatibility: "Harmonizes with: Taurus, Virgo, Scorpio",
                insight: "Saturn brings discipline - build your foundations.",
                tarot: "The Devil - Bondage & Materialism",
                crystal: "Garnet - Commitment & Energy"
            },
            aquarius: {
                name: "AQUARIUS",
                description: "The Fixed Air - Visionary of the Zodiac",
                traits: "Innovative, Humanitarian, Independent, Intellectual, Unconventional",
                element: "Air • Ruled by Uranus • Fixed Quality",
                compatibility: "Harmonizes with: Gemini, Libra, Sagittarius",
                insight: "Uranus sparks innovation - embrace your uniqueness.",
                tarot: "The Star - Hope & Inspiration",
                crystal: "Aquamarine - Courage & Communication"
            },
            pisces: {
                name: "PISCES",
                description: "The Mutable Water - Dreamer of the Zodiac",
                traits: "Compassionate, Artistic, Intuitive, Empathetic, Dreamy",
                element: "Water • Ruled by Neptune • Mutable Quality",
                compatibility: "Harmonizes with: Cancer, Scorpio, Taurus",
                insight: "Neptune enhances creativity - follow your dreams.",
                tarot: "The Moon - Intuition & Illusion",
                crystal: "Amethyst - Spirituality & Intuition"
            }
        },
        
        es: {
            aries: {
                name: "ARIES",
                description: "El Fuego Cardinal - Pionero del Zodíaco",
                traits: "Audaz, Determinado, Apasionado, Valiente, Energético",
                element: "Fuego • Regido por Marte • Cualidad Cardinal",
                compatibility: "Armoniza con: Leo, Sagitario, Géminis",
                insight: "Marte alimenta tu ambición hoy - avanza sin miedo.",
                tarot: "El Emperador - Autoridad y Estructura",
                crystal: "Heliotropo - Coraje y Vitalidad"
            },
            taurus: {
                name: "TAURO",
                description: "La Tierra Fija - Estabilizador del Zodíaco",
                traits: "Paciente, Confiable, Sensual, Artístico, Práctico",
                element: "Tierra • Regido por Venus • Cualidad Fija",
                compatibility: "Armoniza con: Virgo, Capricornio, Cáncer",
                insight: "Venus trae belleza a tu entorno - crea algo duradero.",
                tarot: "El Hierofante - Tradición y Espiritualidad",
                crystal: "Esmeralda - Abundancia y Crecimiento"
            },
            gemini: {
                name: "GÉMINIS",
                description: "El Aire Mutable - Comunicador del Zodíaco",
                traits: "Adaptable, Curioso, Comunicativo, Ingenioso, Expresivo",
                element: "Aire • Regido por Mercurio • Cualidad Mutable",
                compatibility: "Armoniza con: Libra, Acuario, Aries",
                insight: "Mercurio agudiza tu mente - comparte tus ideas hoy.",
                tarot: "Los Enamorados - Elecciones y Conexiones",
                crystal: "Ágata - Comunicación y Claridad"
            },
            cancer: {
                name: "CÁNCER",
                description: "El Agua Cardinal - Nutridor del Zodíaco",
                traits: "Intuitivo, Nutritivo, Protector, Emocional, Empático",
                element: "Agua • Regido por la Luna • Cualidad Cardinal",
                compatibility: "Armoniza con: Escorpio, Piscis, Tauro",
                insight: "La Luna aumenta tu intuición - confía en tus sentimientos.",
                tarot: "El Carro - Control y Voluntad",
                crystal: "Piedra Lunar - Intuición y Sueños"
            },
            leo: {
                name: "LEO",
                description: "El Fuego Fijo - Artista del Zodíaco",
                traits: "Charismático, Generoso, Dramático, Leal, Creativo",
                element: "Fuego • Regido por el Sol • Cualidad Fija",
                compatibility: "Armoniza con: Aries, Sagitario, Géminis",
                insight: "El Sol brilla sobre ti - toma el centro del escenario.",
                tarot: "La Fuerza - Coraje y Compasión",
                crystal: "Rubí - Pasión y Liderazgo"
            },
            virgo: {
                name: "VIRGO",
                description: "La Tierra Mutable - Analista del Zodíaco",
                traits: "Analítico, Práctico, Organizado, Servicial, Modesto",
                element: "Tierra • Regido por Mercurio • Cualidad Mutable",
                compatibility: "Armoniza con: Tauro, Capricornio, Cáncer",
                insight: "Mercurio trae precisión - perfecciona tu arte hoy.",
                tarot: "El Ermitaño - Sabiduría e Introspección",
                crystal: "Peridoto - Curación y Protección"
            },
            libra: {
                name: "LIBRA",
                description: "El Aire Cardinal - Diplomático del Zodíaco",
                traits: "Diplomático, Justo, Social, Romántico, Armonioso",
                element: "Aire • Regido por Venus • Cualidad Cardinal",
                compatibility: "Armoniza con: Géminis, Acuario, Leo",
                insight: "Venus busca equilibrio - crea armonía a tu alrededor.",
                tarot: "La Justicia - Equidad y Verdad",
                crystal: "Ópalo - Amor y Pasión"
            },
            scorpio: {
                name: "ESCORPIO",
                description: "El Agua Fijo - Transformador del Zodíaco",
                traits: "Apasionado, Ingenioso, Determinado, Misterioso, Intenso",
                element: "Agua • Regido por Plutón • Cualidad Fija",
                compatibility: "Armoniza con: Cáncer, Piscis, Virgo",
                insight: "Plutón trae transformación - abraza el cambio profundo.",
                tarot: "La Muerte - Transformación y Renacimiento",
                crystal: "Obsidiana - Protección y Enraizamiento"
            },
            sagittarius: {
                name: "SAGITARIO",
                description: "El Fuego Mutable - Explorador del Zodíaco",
                traits: "Aventurero, Optimista, Filosófico, Honesto, Libre",
                element: "Fuego • Regido por Júpiter • Cualidad Mutable",
                compatibility: "Armoniza con: Aries, Leo, Libra",
                insight: "Júpiter expande tus horizontes - busca aventura hoy.",
                tarot: "La Templanza - Equilibrio y Moderación",
                crystal: "Turquesa - Sabiduría y Protección"
            },
            capricorn: {
                name: "CAPRICORNIO",
                description: "La Tierra Cardinal - Triunfador del Zodíaco",
                traits: "Ambicioso, Disciplinado, Responsable, Paciente, Estratégico",
                element: "Tierra • Regido por Saturno • Cualidad Cardinal",
                compatibility: "Armoniza con: Tauro, Virgo, Escorpio",
                insight: "Saturno trae disciplina - construye tus cimientos.",
                tarot: "El Diablo - Ataduras y Materialismo",
                crystal: "Granate - Compromiso y Energía"
            },
            aquarius: {
                name: "ACUARIO",
                description: "El Aire Fijo - Visionario del Zodíaco",
                traits: "Innovador, Humanitario, Independiente, Intelectual, No Convencional",
                element: "Aire • Regido por Urano • Cualidad Fija",
                compatibility: "Armoniza con: Géminis, Libra, Sagitario",
                insight: "Urano genera innovación - abraza tu singularidad.",
                tarot: "La Estrella - Esperanza e Inspiración",
                crystal: "Aguamarina - Coraje y Comunicación"
            },
            pisces: {
                name: "PISCIS",
                description: "El Agua Mutable - Soñador del Zodíaco",
                traits: "Compasivo, Artístico, Intuitivo, Empático, Soñador",
                element: "Agua • Regido por Neptuno • Cualidad Mutable",
                compatibility: "Armoniza con: Cáncer, Escorpio, Tauro",
                insight: "Neptuno mejora la creatividad - sigue tus sueños.",
                tarot: "La Luna - Intuición e Ilusión",
                crystal: "Amatista - Espiritualidad e Intuición"
            }
        },
        
        fr: {
            aries: {
                name: "BÉLIER",
                description: "Le Feu Cardinal - Pionnier du Zodiaque",
                traits: "Audacieux, Déterminé, Passionné, Courageux, Énergique",
                element: "Feu • Ruled by Mars • Qualité Cardinale",
                compatibility: "Harmonise avec: Lion, Sagittaire, Gémeaux",
                insight: "Mars alimente votre ambition aujourd'hui - avancez sans crainte.",
                tarot: "L'Empereur - Autorité et Structure",
                crystal: "Héliotrope - Courage et Vitalité"
            },
            taurus: {
                name: "TAUREAU",
                description: "La Terre Fixe - Stabilisateur du Zodiaque",
                traits: "Patient, Fiable, Sensuel, Artistique, Pratique",
                element: "Terre • Ruled by Venus • Qualité Fixe",
                compatibility: "Harmonise avec: Vierge, Capricorne, Cancer",
                insight: "Vénus apporte la beauté à votre environnement - créez quelque chose de durable.",
                tarot: "Le Pape - Tradition et Spiritualité",
                crystal: "Émeraude - Abondance et Croissance"
            },
            gemini: {
                name: "GÉMEAUX",
                description: "L'Air Mutable - Communicateur du Zodiaque",
                traits: "Adaptable, Curieux, Communicatif, Spirituel, Expressif",
                element: "Air • Ruled by Mercury • Qualité Mutable",
                compatibility: "Harmonise avec: Balance, Verseau, Bélier",
                insight: "Mercure aiguise votre esprit - partagez vos idées aujourd'hui.",
                tarot: "Les Amoureux - Choix et Connexions",
                crystal: "Agate - Communication et Clarté"
            },
            cancer: {
                name: "CANCER",
                description: "L'Eau Cardinal - Nourricier du Zodiaque",
                traits: "Intuitif, Nourrissant, Protecteur, Émotionnel, Empathique",
                element: "Eau • Ruled by Moon • Qualité Cardinale",
                compatibility: "Harmonise avec: Scorpion, Poissons, Taureau",
                insight: "La Lune intensifie votre intuition - faites confiance à vos sentiments.",
                tarot: "Le Chariot - Contrôle et Volonté",
                crystal: "Pierre de Lune - Intuition et Rêves"
            },
            leo: {
                name: "LION",
                description: "Le Feu Fixe - Artiste du Zodiaque",
                traits: "Charismatique, Généreux, Dramatique, Loyal, Créatif",
                element: "Feu • Ruled by Sun • Qualité Fixe",
                compatibility: "Harmonise avec: Bélier, Sagittaire, Gémeaux",
                insight: "Le Soleil brille sur vous - entrez dans la lumière.",
                tarot: "La Force - Courage et Compassion",
                crystal: "Rubis - Passion et Leadership"
            },
            virgo: {
                name: "VIERGE",
                description: "La Terre Mutable - Analyste du Zodiaque",
                traits: "Analytique, Pratique, Organisé, Serviable, Modeste",
                element: "Terre • Ruled by Mercury • Qualité Mutable",
                compatibility: "Harmonise avec: Taureau, Capricorne, Cancer",
                insight: "Mercure apporte la précision - perfectionnez votre art aujourd'hui.",
                tarot: "L'Hermite - Sagesse et Introspection",
                crystal: "Péridot - Guérison et Protection"
            },
            libra: {
                name: "BALANCE",
                description: "L'Air Cardinal - Diplomate du Zodiaque",
                traits: "Diplomatique, Juste, Sociable, Romantique, Harmonieux",
                element: "Air • Ruled by Venus • Qualité Cardinale",
                compatibility: "Harmonise avec: Gémeaux, Verseau, Lion",
                insight: "Vénus cherche l'équilibre - créez l'harmonie autour de vous.",
                tarot: "La Justice - Équité et Vérité",
                crystal: "Opale - Amour et Passion"
            },
            scorpio: {
                name: "SCORPION",
                description: "L'Eau Fixe - Transformateur du Zodiaque",
                traits: "Passionné, Ingénieux, Déterminé, Mystérieux, Intense",
                element: "Eau • Ruled by Pluto • Qualité Fixe",
                compatibility: "Harmonise avec: Cancer, Poissons, Vierge",
                insight: "Pluton apporte la transformation - embrassez le changement profond.",
                tarot: "La Mort - Transformation et Renaissance",
                crystal: "Obsidienne - Protection et Enracinement"
            },
            sagittarius: {
                name: "SAGITTAIRE",
                description: "Le Feu Mutable - Explorateur du Zodiaque",
                traits: "Aventureux, Optimiste, Philosophique, Honnête, Libre d'esprit",
                element: "Feu • Ruled by Jupiter • Qualité Mutable",
                compatibility: "Harmonise avec: Bélier, Lion, Balance",
                insight: "Jupiter élargit vos horizons - cherchez l'aventure aujourd'hui.",
                tarot: "Tempérance - Équilibre et Modération",
                crystal: "Turquoise - Sagesse et Protection"
            },
            capricorn: {
                name: "CAPRICORNE",
                description: "La Terre Cardinal - Réalisateur du Zodiaque",
                traits: "Ambitieux, Discipliné, Responsable, Patient, Stratégique",
                element: "Terre • Ruled by Saturn • Qualité Cardinale",
                compatibility: "Harmonise avec: Taureau, Vierge, Scorpion",
                insight: "Saturne apporte la discipline - construisez vos fondations.",
                tarot: "Le Diable - Servitude et Matérialisme",
                crystal: "Grenat - Engagement et Énergie"
            },
            aquarius: {
                name: "VERSEAU",
                description: "L'Air Fixe - Visionnaire du Zodiaque",
                traits: "Innovant, Humanitaire, Indépendant, Intellectuel, Non conventionnel",
                element: "Air • Ruled by Uranus • Qualité Fixe",
                compatibility: "Harmonise avec: Gémeaux, Balance, Sagittaire",
                insight: "Uranus suscite l'innovation - embrassez votre unicité.",
                tarot: "L'Étoile - Espoir et Inspiration",
                crystal: "Aigue-marine - Courage et Communication"
            },
            pisces: {
                name: "POISSONS",
                description: "L'Eau Mutable - Rêveur du Zodiaque",
                traits: "Compatissant, Artistique, Intuitif, Empathique, Rêveur",
                element: "Eau • Ruled by Neptune • Qualité Mutable",
                compatibility: "Harmonise avec: Cancer, Scorpion, Taureau",
                insight: "Neptune améliore la créativité - suivez vos rêves.",
                tarot: "La Lune - Intuition et Illusion",
                crystal: "Améthyste - Spiritualité et Intuition"
            }
        },
        
        de: {
            aries: {
                name: "WIDDER",
                description: "Das Kardinalfeuer - Pionier des Tierkreises",
                traits: "Mutig, Entschlossen, Leidenschaftlich, Tapfer, Energisch",
                element: "Feuer • Regiert von Mars • Kardinale Qualität",
                compatibility: "Harmonisiert mit: Löwe, Schütze, Zwillinge",
                insight: "Mars treibt heute Ihren Ehrgeiz an - gehen Sie furchtlos voran.",
                tarot: "Der Kaiser - Autorität und Struktur",
                crystal: "Heliotrop - Mut und Vitalität"
            },
            taurus: {
                name: "STIER",
                description: "Die Feste Erde - Stabilisator des Tierkreises",
                traits: "Geduldig, Zuverlässig, Sinnlich, Künstlerisch, Praktisch",
                element: "Erde • Regiert von Venus • Feste Qualität",
                compatibility: "Harmonisiert mit: Jungfrau, Steinbock, Krebs",
                insight: "Venus bringt Schönheit in Ihre Umgebung - schaffen Sie etwas Beständiges.",
                tarot: "Der Hierophant - Tradition und Spiritualität",
                crystal: "Smaragd - Fülle und Wachstum"
            },
            gemini: {
                name: "ZWILLINGE",
                description: "Die Verändliche Luft - Kommunikator des Tierkreises",
                traits: "Anpassungsfähig, Neugierig, Kommunikativ, Geistreich, Ausdrucksstark",
                element: "Luft • Regiert von Merkur • Verändliche Qualität",
                compatibility: "Harmonisiert mit: Waage, Wassermann, Widder",
                insight: "Merkur schärft Ihren Verstand - teilen Sie heute Ihre Ideen.",
                tarot: "Die Liebenden - Entscheidungen und Verbindungen",
                crystal: "Achat - Kommunikation und Klarheit"
            },
            cancer: {
                name: "KREBS",
                description: "Das Kardinalwasser - Ernährer des Tierkreises",
                traits: "Intuitiv, Fürsorglich, Beschützend, Emotional, Einfühlsam",
                element: "Wasser • Regiert vom Mond • Kardinale Qualität",
                compatibility: "Harmonisiert mit: Skorpion, Fische, Stier",
                insight: "Der Mond verstärkt Ihre Intuition - vertrauen Sie Ihren Gefühlen.",
                tarot: "Der Wagen - Kontrolle und Willenskraft",
                crystal: "Mondstein - Intuition und Träume"
            },
            leo: {
                name: "LÖWE",
                description: "Das Feste Feuer - Darsteller des Tierkreises",
                traits: "Charismatisch, Großzügig, Dramatisch, Loyal, Kreativ",
                element: "Feuer • Regiert von der Sonne • Feste Qualität",
                compatibility: "Harmonisiert mit: Widder, Schütze, Zwillinge",
                insight: "Die Sonne scheint auf Sie - treten Sie ins Rampenlicht.",
                tarot: "Die Kraft - Mut und Mitgefühl",
                crystal: "Rubin - Leidenschaft und Führung"
            },
            virgo: {
                name: "JUNGFRAU",
                description: "Die Verändliche Erde - Analyst des Tierkreises",
                traits: "Analytisch, Praktisch, Organisiert, Hilfsbereit, Bescheiden",
                element: "Erde • Regiert von Merkur • Verändliche Qualität",
                compatibility: "Harmonisiert mit: Stier, Steinbock, Krebs",
                insight: "Merkur bringt Präzision - vervollkommnen Sie heute Ihr Handwerk.",
                tarot: "Der Eremit - Weisheit und Selbstbesinnung",
                crystal: "Peridot - Heilung und Schutz"
            },
            libra: {
                name: "WAAGE",
                description: "Die Kardinal Luft - Diplomat des Tierkreises",
                traits: "Diplomatisch, Fair, Gesellig, Romantisch, Harmonisch",
                element: "Luft • Regiert von Venus • Kardinale Qualität",
                compatibility: "Harmonisiert mit: Zwillinge, Wassermann, Löwe",
                insight: "Venus sucht Gleichgewicht - schaffen Sie Harmonie um sich.",
                tarot: "Gerechtigkeit - Fairness und Wahrheit",
                crystal: "Opal - Liebe und Leidenschaft"
            },
            scorpio: {
                name: "SKORPION",
                description: "Das Feste Wasser - Verwandler des Tierkreises",
                traits: "Leidenschaftlich, Einfallsreich, Entschlossen, Geheimnisvoll, Intensiv",
                element: "Wasser • Regiert von Pluto • Feste Qualität",
                compatibility: "Harmonisiert mit: Krebs, Fische, Jungfrau",
                insight: "Pluto bringt Transformation - umarmen Sie tiefgreifende Veränderung.",
                tarot: "Der Tod - Verwandlung und Wiedergeburt",
                crystal: "Obsidian - Schutz und Erdung"
            },
            sagittarius: {
                name: "SCHÜTZE",
                description: "Das Verändliche Feuer - Entdecker des Tierkreises",
                traits: "Abenteuerlustig, Optimistisch, Philosophisch, Ehrlich, Freiheitsliebend",
                element: "Feuer • Regiert von Jupiter • Verändliche Qualität",
                compatibility: "Harmonisiert mit: Widder, Löwe, Waage",
                insight: "Jupiter erweitert Ihre Horizonte - suchen Sie heute Abenteuer.",
                tarot: "Mäßigkeit - Balance und Mäßigung",
                crystal: "Türkis - Weisheit und Schutz"
            },
            capricorn: {
                name: "STEINBOCK",
                description: "Die Kardinal Erde - Leistungsträger des Tierkreises",
                traits: "Ehrgeizig, Diszipliniert, Verantwortungsbewusst, Geduldig, Strategisch",
                element: "Erde • Regiert von Saturn • Kardinale Qualität",
                compatibility: "Harmonisiert mit: Stier, Jungfrau, Skorpion",
                insight: "Saturn bringt Disziplin - bauen Sie Ihre Fundamente.",
                tarot: "Der Teufel - Bindungen und Materialismus",
                crystal: "Granat - Engagement und Energie"
            },
            aquarius: {
                name: "WASSERMANN",
                description: "Die Feste Luft - Visionär des Tierkreises",
                traits: "Innovativ, Humanitär, Unabhängig, Intellektuell, Unkonventionell",
                element: "Luft • Regiert von Uranus • Feste Qualität",
                compatibility: "Harmonisiert mit: Zwillinge, Waage, Schütze",
                insight: "Uranus löst Innovation aus - umarmen Sie Ihre Einzigartigkeit.",
                tarot: "Der Stern - Hoffnung und Inspiration",
                crystal: "Aquamarin - Mut und Kommunikation"
            },
            pisces: {
                name: "FISCHE",
                description: "Das Verändliche Wasser - Träumer des Tierkreises",
                traits: "Mitfühlend, Künstlerisch, Intuitiv, Einfühlsam, Träumerisch",
                element: "Wasser • Regiert von Neptun • Verändliche Qualität",
                compatibility: "Harmonisiert mit: Krebs, Skorpion, Stier",
                insight: "Neptun verstärkt Kreativität - folgen Sie Ihren Träumen.",
                tarot: "Der Mond - Intuition und Illusion",
                crystal: "Amethyst - Spiritualität und Intuition"
            }
        }
    };
    
    // CHINESE ZODIAC TRANSLATIONS (YOUR ORIGINAL CODE - KEPT INTACT)
    const chineseZodiacTranslations = {
        en: {
            rat: "Quick-witted, resourceful, and full of charm. A year of new beginnings and opportunities.",
            ox: "Diligent, dependable, and strong. A year of steady progress and hard work.",
            tiger: "Brave, competitive, and unpredictable. A year of adventure and risk-taking.",
            rabbit: "Gentle, elegant, and vigilant. A year of peace, diplomacy, and reflection.",
            dragon: "Confident, intelligent, and enthusiastic. A year of power, luck, and transformation.",
            snake: "Enigmatic, intelligent, and wise. A year of mystery, transformation, and rebirth.",
            horse: "Energetic, independent, and free-spirited. A year of movement, travel, and freedom.",
            goat: "Gentle, calm, and compassionate. A year of creativity, art, and family.",
            monkey: "Sharp, intelligent, and curious. A year of cleverness, innovation, and fun.",
            rooster: "Observant, hardworking, and resourceful. A year of honesty, punctuality, and responsibility.",
            dog: "Loyal, honest, and cautious. A year of protection, loyalty, and justice.",
            pig: "Compassionate, generous, and diligent. A year of abundance, kindness, and pleasure."
        },
        es: {
            rat: "Astuto, ingenioso y lleno de encanto. Un año de nuevos comienzos y oportunidades.",
            ox: "Diligente, confiable y fuerte. Un año de progreso constante y trabajo duro.",
            tiger: "Valiente, competitivo e impredecible. Un año de aventura y toma de riesgos.",
            rabbit: "Gentil, elegante y vigilante. Un año de paz, diplomacia y reflexión.",
            dragon: "Seguro, inteligente y entusiasta. Un año de poder, suerte y transformación.",
            snake: "Enigmático, inteligente y sabio. Un año de misterio, transformación y renacimiento.",
            horse: "Energético, independiente y de espíritu libre. Un año de movimiento, viaje y libertad.",
            goat: "Suave, calmado y compasivo. Un año de creatividad, arte y familia.",
            monkey: "Agudo, inteligente y curioso. Un año de ingenio, innovación y diversión.",
            rooster: "Observador, trabajador e ingenioso. Un año de honestidad, puntualidad y responsabilidad.",
            dog: "Leal, honesto y cauteloso. Un año de protección, lealtad y justicia.",
            pig: "Compasivo, generoso y diligente. Un año de abundancia, bondad y placer."
        },
        fr: {
            rat: "Vif d'esprit, ingénieux et plein de charme. Une année de nouveaux débuts et d'opportunités.",
            ox: "Diligent, fiable et fort. Une année de progrès constant et de travail acharné.",
            tiger: "Courageux, compétitif et imprévisible. Une année d'aventure et de prise de risques.",
            rabbit: "Doux, élégant et vigilant. Une année de paix, de diplomatie et de réflexion.",
            dragon: "Confiant, intelligent et enthousiaste. Une année de puissance, de chance et de transformation.",
            snake: "Énigmatique, intelligent et sage. Une année de mystère, de transformation et de renaissance.",
            horse: "Énergique, indépendant et libre d'esprit. Une année de mouvement, de voyage et de liberté.",
            goat: "Doux, calme et compatissant. Une année de créativité, d'art et de famille.",
            monkey: "Vif, intelligent et curieux. Une année d'ingéniosité, d'innovation et d'amusement.",
            rooster: "Observateur, travailleur et ingénieux. Une année d'honnêteté, de ponctualité et de responsabilité.",
            dog: "Loyal, honnête et prudent. Une année de protection, de loyauté et de justice.",
            pig: "Compatissant, généreux et diligent. Une année d'abondance, de gentillesse et de plaisir."
        },
        de: {
            rat: "Geistesgegenwärtig, einfallsreich und voller Charme. Ein Jahr der neuen Anfänge und Möglichkeiten.",
            ox: "Fleißig, zuverlässig und stark. Ein Jahr des stetigen Fortschritts und harter Arbeit.",
            tiger: "Mutig, wettbewerbsfähig und unvorhersehbar. Ein Jahr des Abenteuers und der Risikobereitschaft.",
            rabbit: "Sanft, elegant und wachsam. Ein Jahr des Friedens, der Diplomatie und Reflexion.",
            dragon: "Selbstbewusst, intelligent und begeisterungsfähig. Ein Jahr der Macht, des Glücks und der Verwandlung.",
            snake: "Rätselhaft, intelligent und weise. Ein Jahr des Geheimnisses, der Verwandlung und Wiedergeburt.",
            horse: "Energisch, unabhängig und freiheitsliebend. Ein Jahr der Bewegung, Reise und Freiheit.",
            goat: "Sanft, ruhig und mitfühlend. Ein Jahr der Kreativität, Kunst und Familie.",
            monkey: "Scharfsinnig, intelligent und neugierig. Ein Jahr der Klugheit, Innovation und des Spaßes.",
            rooster: "Aufmerksam, fleißig und einfallsreich. Ein Jahr der Ehrlichkeit, Pünktlichkeit und Verantwortung.",
            dog: "Loyal, ehrlich und vorsichtig. Ein Jahr des Schutzes, der Loyalität und Gerechtigkeit.",
            pig: "Mitfühlend, großzügig und fleißig. Ein Jahr des Überflusses, der Güte und Freude."
        }
    };
    
    // ==================== LANGUAGE FUNCTIONS ====================
    function setLanguage(lang) {
        currentLanguage = lang;
        
        // Update UI language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            }
        });
        
        // Update page content
        updatePageContent();
        
        // Save preference to localStorage
        localStorage.setItem('arcana-language', lang);
        
        // Play button sound
        playButtonSound();
        
        // Show notification
        showMysticalAlert(getLanguageName(lang) + ' language activated', 'info');
    }
    
    function getLanguageName(code) {
        const names = {
            'en': 'English',
            'es': 'Español',
            'fr': 'Français',
            'de': 'Deutsch'
        };
        return names[code] || code;
    }
    
    function updatePageContent() {
        const t = translations[currentLanguage];
        
        // Update hero section
        const heroDescription = document.querySelector('.hero-description');
        if (heroDescription) heroDescription.textContent = t.heroDescription;
        
        const scrollHint = document.querySelector('.scroll-hint span');
        if (scrollHint) scrollHint.textContent = t.scrollHint;
        
        const portalBtn = document.querySelector('.portal-btn');
        if (portalBtn) {
            portalBtn.innerHTML = `<span class="btn-text">${t.enterPortal}</span><i class="fas fa-door-open btn-icon"></i>`;
        }
        
        // Update Mystical Experience Section
        const sectionTitle = document.querySelector('.section-title');
        if (sectionTitle) {
            sectionTitle.innerHTML = `<i class="fas fa-eye"></i> ${t.mysticalExperience}`;
        }
        
        const sectionSubtitle = document.querySelector('.section-subtitle');
        if (sectionSubtitle) {
            sectionSubtitle.textContent = t.mysticalSubtitle;
        }
        
        // Update tarot cards in the about section
        const tarotCards = document.querySelectorAll('.arcane-grid .tarot-card');
        if (tarotCards.length >= 3) {
            // Card 1: Zodiac Revelation
            tarotCards[0].querySelector('h3').textContent = t.zodiacRevelation;
            tarotCards[0].querySelector('p').textContent = t.zodiacRevelationDesc;
            const detail1 = tarotCards[0].querySelector('.card-detail span');
            if (detail1) detail1.textContent = t.zodiacRevelationDetail;
            
            // Card 2: Temporal Insight
            tarotCards[1].querySelector('h3').textContent = t.temporalInsight;
            tarotCards[1].querySelector('p').textContent = t.temporalInsightDesc;
            const detail2 = tarotCards[1].querySelector('.card-detail span');
            if (detail2) detail2.textContent = t.temporalInsightDetail;
            
            // Card 3: Arcane Knowledge
            tarotCards[2].querySelector('h3').textContent = t.arcaneKnowledge;
            tarotCards[2].querySelector('p').textContent = t.arcaneKnowledgeDesc;
            const detail3 = tarotCards[2].querySelector('.card-detail span');
            if (detail3) detail3.textContent = t.arcaneKnowledgeDetail;
        }
        
        // Update form section
        const formLabel = document.querySelector('.form-label');
        if (formLabel) {
            formLabel.innerHTML = `<i class="fas fa-calendar-star"></i> ${t.dateLabel}`;
        }
        
        const formHint = document.querySelector('.form-hint');
        if (formHint) formHint.textContent = t.dateHint;
        
        const advancedInsightsLabel = document.querySelector('label[for="advanced-insights"]');
        if (advancedInsightsLabel) {
            advancedInsightsLabel.innerHTML = `<i class="fas fa-stars"></i> ${t.advancedInsights}`;
        }
        
        const moonPhaseLabel = document.querySelector('label[for="moon-phase"]');
        if (moonPhaseLabel) {
            moonPhaseLabel.innerHTML = `<i class="fas fa-moon"></i> ${t.moonPhase}`;
        }
        
        const revealBtn = document.querySelector('.reveal-btn');
        if (revealBtn) {
            revealBtn.innerHTML = `<i class="fas fa-unlock"></i> ${t.unlockButton}<div class="btn-shine"></div>`;
        }
        
        const privacyNote = document.querySelector('.privacy-note');
        if (privacyNote) {
            privacyNote.innerHTML = `<i class="fas fa-lock"></i> ${t.privacyNote}`;
        }
        
        // Update results section if visible
        const resultsSection = document.getElementById('results');
        if (resultsSection && resultsSection.style.display !== 'none') {
            const resultsHeader = document.querySelector('.results-header h2');
            if (resultsHeader) {
                resultsHeader.innerHTML = `<i class="fas fa-scroll-old"></i> ${t.cosmicManifest}`;
            }
            
            const resetBtn = document.querySelector('#reset-btn');
            if (resetBtn) {
                resetBtn.innerHTML = `<i class="fas fa-redo-alt"></i> ${t.consultAgain}`;
            }
            
            // Update insight cards
            document.querySelectorAll('.insight-card h4').forEach((h4, index) => {
                const titles = [t.essentialNature, t.cosmicElements, t.soulResonance, t.temporalSignature];
                if (titles[index]) h4.textContent = titles[index];
            });
            
            // Update mystic cards
            document.querySelectorAll('.mystic-card h4').forEach((h4, index) => {
                const titles = [t.associatedTarot, t.resonantCrystal, t.celestialGuidance];
                if (titles[index]) {
                    const icon = h4.querySelector('i').cloneNode(true);
                    h4.innerHTML = `${icon.outerHTML} ${titles[index]}`;
                }
            });
            
            // Update Chinese zodiac title
            const chineseTitle = document.querySelector('.chinese-zodiac h4');
            if (chineseTitle) {
                const currentZodiac = document.getElementById('chinese-zodiac').textContent;
                chineseTitle.innerHTML = `<i class="fas fa-dragon"></i> ${t.easternEcho}: <span id="chinese-zodiac">${currentZodiac}</span>`;
            }
            
            // Update action buttons
            document.querySelectorAll('.action-btn .btn-text').forEach((btn, index) => {
                const texts = [t.shareManifest, t.downloadReading, t.getQRCode];
                if (texts[index]) btn.textContent = texts[index];
            });
        }
        
        // Update footer
        const footerLogoText = document.querySelector('.footer-logo p');
        if (footerLogoText) footerLogoText.textContent = t.cosmicWisdom;
        
        document.querySelectorAll('.footer-links a').forEach((a, index) => {
            const texts = [t.stellarBlog, t.cosmicLibrary, t.contactOracles, t.privacyCovenant];
            if (texts[index]) {
                const icon = a.querySelector('i').cloneNode(true);
                a.innerHTML = `${icon.outerHTML} ${texts[index]}`;
            }
        });
        
        const footerCredits = document.querySelector('.footer-credits p');
        if (footerCredits) {
            footerCredits.innerHTML = `${t.wovenWith} <i class="fas fa-heart" style="color:#c084fc;"></i> by cosmic developers`;
        }
        
        const copyright = document.querySelector('.copyright');
        if (copyright) {
            copyright.textContent = `© 2023 Arcana Celestia • ${t.allRights}`;
        }
    }
    
    // Initialize language
    function initLanguage() {
        const savedLang = localStorage.getItem('arcana-language') || 'en';
        setLanguage(savedLang);
        
        // Add event listeners to language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const lang = this.getAttribute('data-lang');
                setLanguage(lang);
            });
        });
    }
    
    // ==================== AUDIO CONTROL ====================
    const bgMusic = document.getElementById('bg-music');
    const btnSound = document.getElementById('btn-sound');
    const muteToggle = document.getElementById('mute-toggle');
    
    if (bgMusic && muteToggle) {
        const icon = muteToggle.querySelector('i');
        const soundText = muteToggle.querySelector('.sound-text');
        
        // Set initial state for background music
        bgMusic.muted = true;
        bgMusic.volume = 0.6;
        
        // Set button sound properties
        if (btnSound) {
            btnSound.volume = 0.4;
        }
        
        // Attempt autoplay for background music (muted)
        bgMusic.play().catch(e => {
            console.log("Audio autoplay prevented. Waiting for user interaction.");
        });
        
        // Toggle mute/unmute functionality (for BACKGROUND MUSIC only)
        muteToggle.addEventListener('click', function() {
            bgMusic.muted = !bgMusic.muted;
            
            if (bgMusic.muted) {
                icon.className = 'fas fa-volume-mute';
                if (soundText) {
                    soundText.textContent = currentLanguage === 'es' ? 'Activar Sonido' : 'Unmute Sound';
                }
            } else {
                icon.className = 'fas fa-volume-up';
                if (soundText) {
                    soundText.textContent = currentLanguage === 'es' ? 'Silenciar' : 'Mute Sound';
                }
                // If paused, try to play when unmuting
                if (bgMusic.paused) {
                    bgMusic.play().catch(e => console.log("Playback failed:", e));
                }
            }
        });
        
        // Fallback: Enable audio on first user interaction
        document.addEventListener('click', function initAudio() {
            if (bgMusic.paused) {
                bgMusic.muted = false;
                bgMusic.play().then(() => {
                    icon.className = 'fas fa-volume-up';
                    if (soundText) {
                        soundText.textContent = currentLanguage === 'es' ? 'Silenciar' : 'Mute Sound';
                    }
                });
            }
            document.removeEventListener('click', initAudio);
        }, { once: true });
    }
    
    // ==================== BUTTON CLICK SOUND FUNCTION ====================
    function playButtonSound() {
        if (!btnSound) return;
        
        try {
            // Reset sound to beginning if already playing
            btnSound.currentTime = 0;
            // Play the button sound
            btnSound.play().catch(e => {
                console.log("Button sound play failed:", e);
            });
        } catch (error) {
            console.log("Error playing button sound:", error);
        }
    }
    
    // ==================== FORM SUBMISSION ====================
    const birthForm = document.getElementById('birth-form');
    const resultsSection = document.getElementById('results');
    const resetBtn = document.getElementById('reset-btn');
    
    if (birthForm) {
        birthForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            playButtonSound(); // Button sound on form submit
            
            const birthdate = document.getElementById('birthdate').value;
            
            // Validate date
            if (!validateBirthdate(birthdate)) return;
            
            // Get all zodiac information
            const zodiacInfo = getEnhancedZodiacInfo(birthdate);
            const chineseInfo = getChineseZodiac(birthdate);
            
            // Create visual effects
            createCosmicExplosion();
            
            // Update the UI with results
            updateCosmicProfile(zodiacInfo, chineseInfo, birthdate);
            
            // Show results with smooth transition
            setTimeout(() => {
                if (resultsSection) {
                    resultsSection.style.display = 'block';
                    resultsSection.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'start' 
                    });
                }
            }, 800);
        });
    }
    
    // ==================== RESET FUNCTIONALITY ====================
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            playButtonSound(); // Button sound on reset
            
            if (resultsSection) {
                resultsSection.style.opacity = '0';
                setTimeout(() => {
                    resultsSection.style.display = 'none';
                    resultsSection.style.opacity = '1';
                    
                    // Reset form
                    if (birthForm) birthForm.reset();
                    
                    // Scroll back to form
                    document.querySelector('.portal-section').scrollIntoView({ 
                        behavior: 'smooth' 
                    });
                }, 300);
            }
        });
    }
    
    // ==================== CHECKBOX INTERACTIONS ====================
    const advancedCheckbox = document.getElementById('advanced-insights');
    const moonCheckbox = document.getElementById('moon-phase');
    
    if (advancedCheckbox) {
        advancedCheckbox.addEventListener('change', function() {
            if (this.checked) {
                playButtonSound(); // Button sound on checkbox
                createSparkleEffect(this.parentElement);
            }
        });
    }
    
    if (moonCheckbox) {
        moonCheckbox.addEventListener('change', function() {
            if (this.checked) {
                playButtonSound(); // Button sound on checkbox
                createMoonGlow(this.parentElement);
            }
        });
    }
    
    // ==================== CORE FUNCTIONS ====================
    
    // ---------- DATE VALIDATION ----------
    function validateBirthdate(dateString) {
        if (!dateString) {
            showMysticalAlert(
                currentLanguage === 'es' ? 
                'Por favor selecciona tu fecha de llegada cósmica' : 
                'Please select your date of cosmic arrival', 
                'error'
            );
            return false;
        }
        
        const birthDate = new Date(dateString);
        const today = new Date();
        const minDate = new Date('1900-01-01');
        
        // Check if date is in future
        if (birthDate > today) {
            showMysticalAlert(
                currentLanguage === 'es' ?
                'Tu llegada cósmica no puede ser en el futuro' :
                'Your cosmic arrival cannot be in the future',
                'warning'
            );
            return false;
        }
        
        // Check if date is too old
        if (birthDate < minDate) {
            showMysticalAlert(
                currentLanguage === 'es' ?
                'Por favor ingresa una fecha después de 1900 para lecturas cósmicas precisas' :
                'Please enter a date after 1900 for accurate cosmic readings',
                'warning'
            );
            return false;
        }
        
        // Check minimum age (5 years)
        const minAgeDate = new Date();
        minAgeDate.setFullYear(minAgeDate.getFullYear() - 5);
        
        if (birthDate > minAgeDate) {
            showMysticalAlert(
                currentLanguage === 'es' ?
                'La alineación cósmica requiere al menos 5 ciclos solares para una lectura precisa' :
                'The cosmic alignment requires at least 5 solar cycles for accurate reading',
                'info'
            );
            return false;
        }
        
        return true;
    }
    
    // ---------- COMPLETE WESTERN ZODIAC DATA ----------
    function getEnhancedZodiacInfo(birthdate) {
        const date = new Date(birthdate);
        const month = date.getMonth() + 1;
        const day = date.getDate();
        
        let zodiacKey = '';
        
        // Determine zodiac sign
        if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) zodiacKey = 'aries';
        else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) zodiacKey = 'taurus';
        else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) zodiacKey = 'gemini';
        else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) zodiacKey = 'cancer';
        else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) zodiacKey = 'leo';
        else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) zodiacKey = 'virgo';
        else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) zodiacKey = 'libra';
        else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) zodiacKey = 'scorpio';
        else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) zodiacKey = 'sagittarius';
        else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) zodiacKey = 'capricorn';
        else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) zodiacKey = 'aquarius';
        else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) zodiacKey = 'pisces';
        
        // Get dates range (always in English format)
        const dateRanges = {
            aries: "March 21 - April 19",
            taurus: "April 20 - May 20",
            gemini: "May 21 - June 20",
            cancer: "June 21 - July 22",
            leo: "July 23 - August 22",
            virgo: "August 23 - September 22",
            libra: "September 23 - October 22",
            scorpio: "October 23 - November 21",
            sagittarius: "November 22 - December 21",
            capricorn: "December 22 - January 19",
            aquarius: "January 20 - February 18",
            pisces: "February 19 - March 20"
        };
        
        // Get zodiac icon
        const icons = {
            aries: "♈",
            taurus: "♉",
            gemini: "♊",
            cancer: "♋",
            leo: "♌",
            virgo: "♍",
            libra: "♎",
            scorpio: "♏",
            sagittarius: "♐",
            capricorn: "♑",
            aquarius: "♒",
            pisces: "♓"
        };
        
        // Get translated zodiac info
        const zodiacTrans = zodiacTranslations[currentLanguage] ? 
            zodiacTranslations[currentLanguage][zodiacKey] : 
            zodiacTranslations.en[zodiacKey];
        
        return {
            name: zodiacTrans.name,
            dates: dateRanges[zodiacKey],
            icon: icons[zodiacKey],
            element: zodiacTrans.element,
            traits: zodiacTrans.traits,
            compatibility: zodiacTrans.compatibility,
            description: zodiacTrans.description,
            insight: zodiacTrans.insight,
            tarot: zodiacTrans.tarot,
            crystal: zodiacTrans.crystal,
            planet: zodiacTrans.planet || "Mars"
        };
    }
    
    // ---------- COMPLETE CHINESE ZODIAC ----------
    function getChineseZodiac(birthdate) {
        const date = new Date(birthdate);
        const year = date.getFullYear();
        
        // Chinese zodiac animals in order
        const animals = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"];
        const startYear = 1900; // Rat year
        const animalIndex = (year - startYear) % 12;
        
        // Handle negative index
        const animalKey = animals[animalIndex >= 0 ? animalIndex : animalIndex + 12].toLowerCase();
        
        // Get Chinese element
        function getChineseElement(year) {
            const elements = ["Wood", "Fire", "Earth", "Metal", "Water"];
            const elementIndex = Math.floor((year - 4) % 10 / 2);
            return elements[elementIndex] || "Wood";
        }
        
        const element = getChineseElement(year);
        const animalName = animals[animalIndex >= 0 ? animalIndex : animalIndex + 12];
        
        // Get translated description
        const description = chineseZodiacTranslations[currentLanguage] ? 
            chineseZodiacTranslations[currentLanguage][animalKey] : 
            chineseZodiacTranslations.en[animalKey];
        
        return {
            name: `${element} ${animalName}`,
            description: description
        };
    }
    
    // ---------- YEAR SIGNIFICANCE ----------
    function getYearSignificance(birthdate) {
        const birthYear = new Date(birthdate).getFullYear();
        const currentYear = new Date().getFullYear();
        const age = currentYear - birthYear;
        
        let generation = "";
        let traits = "";
        
        // Generation names (always in English for simplicity)
        if (birthYear >= 2013) {
            generation = "Generation Alpha";
            traits = "digitally native, globally connected, creative, and adaptive to rapid change";
        } else if (birthYear >= 1997) {
            generation = "Generation Z";
            traits = "tech-savvy, entrepreneurial, value authenticity, socially conscious";
        } else if (birthYear >= 1981) {
            generation = "Millennials";
            traits = "adaptable, value work-life balance, achievement-oriented, socially progressive";
        } else if (birthYear >= 1965) {
            generation = "Generation X";
            traits = "independent, resourceful, skeptical of authority, value work-life balance";
        } else if (birthYear >= 1946) {
            generation = "Baby Boomers";
            traits = "optimistic, competitive, value personal growth, team-oriented";
        } else if (birthYear >= 1928) {
            generation = "Silent Generation";
            traits = "disciplined, respectful, value financial security, loyal";
        } else {
            generation = "The Greatest Generation";
            traits = "resilient, experienced, with unique historical perspective and wisdom";
        }
        
        // Cosmic flair in current language
        const cosmicFlair = {
            en: [
                "Your birth year aligns with cosmic cycles of innovation and celestial shifts.",
                "The stars were in a unique, powerful configuration during your birth year.",
                "Celestial events of your birth year have imprinted specific energies upon your soul.",
                "Your generation carries a distinct cosmic signature that influences your path.",
                "The universe was preparing special cosmic vibrations for your arrival."
            ],
            es: [
                "Tu año de nacimiento se alinea con ciclos cósmicos de innovación y cambios celestiales.",
                "Las estrellas estaban en una configuración única y poderosa durante tu año de nacimiento.",
                "Los eventos celestiales de tu año de nacimiento han impreso energías específicas en tu alma.",
                "Tu generación lleva una firma cósmica distintiva que influye en tu camino.",
                "El universo estaba preparando vibraciones cósmicas especiales para tu llegada."
            ],
            fr: [
                "Votre année de naissance s'aligne sur les cycles cosmiques d'innovation et de changements célestes.",
                "Les étoiles étaient dans une configuration unique et puissante pendant votre année de naissance.",
                "Les événements célestes de votre année de naissance ont imprimé des énergies spécifiques sur votre âme.",
                "Votre génération porte une signature cosmique distincte qui influence votre chemin.",
                "L'univers préparait des vibrations cosmiques spéciales pour votre arrivée."
            ],
            de: [
                "Ihr Geburtsjahr steht im Einklang mit kosmischen Zyklen von Innovation und himmlischen Veränderungen.",
                "Die Sterne waren während Ihres Geburtsjahres in einer einzigartigen, mächtigen Konfiguration.",
                "Himmlische Ereignisse Ihres Geburtsjahres haben spezifische Energien in Ihrer Seele hinterlassen.",
                "Ihre Generation trägt eine deutliche kosmische Signatur, die Ihren Weg beeinflusst.",
                "Das Universum bereitete spezielle kosmische Schwingungen für Ihre Ankunft vor."
            ]
        };
        
        const randomFlair = cosmicFlair[currentLanguage] ? 
            cosmicFlair[currentLanguage][Math.floor(Math.random() * cosmicFlair[currentLanguage].length)] :
            cosmicFlair.en[Math.floor(Math.random() * cosmicFlair.en.length)];
        
        return currentLanguage === 'es' ? 
            `Con ${age} años (nacido en ${birthYear}), eres parte de ${generation}, conocido por ser ${traits}. ${randomFlair}` :
            `As a ${age}-year-old (born in ${birthYear}), you're part of ${generation}, known for being ${traits}. ${randomFlair}`;
    }
    
    // ---------- UPDATE UI WITH RESULTS ----------
    function updateCosmicProfile(zodiacInfo, chineseInfo, birthdate) {
        // Update all zodiac information elements
        const elements = {
            'zodiac-icon': zodiacInfo.icon,
            'zodiac-name': zodiacInfo.name,
            'zodiac-dates': zodiacInfo.dates,
            'zodiac-description': zodiacInfo.description,
            'traits': zodiacInfo.traits,
            'element': zodiacInfo.element,
            'compatibility': zodiacInfo.compatibility,
            'daily-insight': zodiacInfo.insight,
            'tarot-card': zodiacInfo.tarot,
            'crystal': zodiacInfo.crystal,
            'chinese-zodiac': chineseInfo.name,
            'chinese-description': chineseInfo.description,
            'year-significance': getYearSignificance(birthdate)
        };
        
        // Update each element
        for (const [id, value] of Object.entries(elements)) {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        }
        
        // Animate the reveal
        animateProfileReveal();
    }
    
    // ==================== VISUAL EFFECTS ====================
    
    // ---------- COSMIC EXPLOSION EFFECT ----------
    function createCosmicExplosion() {
        const colors = ['#6a2ba0', '#c084fc', '#4f46e5', '#9333ea', '#8a2be2'];
        const container = document.querySelector('.portal-form') || document.body;
        
        for (let i = 0; i < 60; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                const size = Math.random() * 10 + 3;
                const color = colors[Math.floor(Math.random() * colors.length)];
                
                particle.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: ${color};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1000;
                    top: 50%;
                    left: 50%;
                    opacity: 0.9;
                    filter: blur(${Math.random() * 2 + 0.5}px);
                `;
                
                container.appendChild(particle);
                
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 100 + 50;
                const duration = Math.random() * 1 + 0.5;
                
                const animation = particle.animate([
                    { 
                        transform: 'translate(0, 0) scale(1)',
                        opacity: 0.9 
                    },
                    { 
                        transform: `translate(${Math.cos(angle) * speed}px, ${Math.sin(angle) * speed}px) scale(0)`,
                        opacity: 0 
                    }
                ], {
                    duration: duration * 1000,
                    easing: 'cubic-bezier(0.23, 1, 0.32, 1)'
                });
                
                animation.onfinish = () => particle.remove();
            }, i * 10);
        }
    }
    
    // ---------- PROFILE REVEAL ANIMATION ----------
    function animateProfileReveal() {
        const elements = [
            '.zodiac-reveal',
            '.insight-card:nth-child(1)',
            '.insight-card:nth-child(2)', 
            '.insight-card:nth-child(3)',
            '.insight-card:nth-child(4)',
            '.mystic-card:nth-child(1)',
            '.mystic-card:nth-child(2)',
            '.mystic-card:nth-child(3)',
            '.chinese-zodiac'
        ];
        
        elements.forEach((selector, index) => {
            const element = document.querySelector(selector);
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px) scale(0.95)';
                
                setTimeout(() => {
                    element.style.transition = 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0) scale(1)';
                }, index * 150);
            }
        });
    }
    
    // ---------- SPARKLE EFFECT ----------
    function createSparkleEffect(element) {
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: absolute;
                    width: 6px;
                    height: 6px;
                    background: white;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 100;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    opacity: 0;
                    filter: blur(1px);
                `;
                
                element.appendChild(sparkle);
                
                sparkle.animate([
                    { opacity: 0, transform: 'scale(0) rotate(0deg)' },
                    { opacity: 1, transform: 'scale(1) rotate(180deg)' },
                    { opacity: 0, transform: 'scale(0) rotate(360deg)' }
                ], {
                    duration: 800 + Math.random() * 400,
                    easing: 'ease-out'
                }).onfinish = () => sparkle.remove();
            }, i * 100);
        }
    }
    
    // ---------- MOON GLOW EFFECT ----------
    function createMoonGlow(element) {
        const moonGlow = document.createElement('div');
        moonGlow.style.cssText = `
            position: absolute;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%);
            border-radius: inherit;
            pointer-events: none;
            z-index: 1;
            opacity: 0;
        `;
        
        element.appendChild(moonGlow);
        
        moonGlow.animate([
            { opacity: 0 },
            { opacity: 0.6 },
            { opacity: 0 }
        ], {
            duration: 2000,
            easing: 'ease-in-out'
        }).onfinish = () => moonGlow.remove();
    }
    
    // ==================== ALERT SYSTEM ====================
    
    function showMysticalAlert(message, type = 'info') {
        const existingAlert = document.querySelector('.mystic-alert');
        if (existingAlert) existingAlert.remove();
        
        const alert = document.createElement('div');
        alert.className = `mystic-alert mystic-alert-${type}`;
        
        const icons = {
            error: 'fas fa-exclamation-triangle',
            warning: 'fas fa-moon',
            info: 'fas fa-star',
            success: 'fas fa-crystal-ball'
        };
        
        alert.innerHTML = `
            <i class="${icons[type] || icons.info}"></i>
            <span>${message}</span>
            <i class="fas fa-times close-alert"></i>
        `;
        
        // Style the alert
        Object.assign(alert.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: 'rgba(26, 16, 48, 0.95)',
            border: `1px solid ${type === 'error' ? '#ff6b6b' : type === 'warning' ? '#feca57' : 'var(--crystal-border)'}`,
            borderRadius: '12px',
            padding: '18px 25px',
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            zIndex: '10000',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            transform: 'translateX(120%)',
            transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
            maxWidth: '400px',
            color: '#f0e6ff'
        });
        
        document.body.appendChild(alert);
        
        // Animate in
        setTimeout(() => {
            alert.style.transform = 'translateX(0)';
        }, 10);
        
        // Close button
        const closeBtn = alert.querySelector('.close-alert');
        closeBtn.addEventListener('click', () => {
            alert.style.transform = 'translateX(120%)';
            setTimeout(() => alert.remove(), 500);
        });
        
        // Auto-remove
        setTimeout(() => {
            if (alert.parentNode) {
                alert.style.transform = 'translateX(120%)';
                setTimeout(() => alert.remove(), 500);
            }
        }, 5000);
    }
    
    // ==================== SHARE, DOWNLOAD & QR CODE ====================
    
    function shareManifest() {
        playButtonSound();
        
        const zodiacName = document.getElementById('zodiac-name').textContent;
        const zodiacIcon = document.getElementById('zodiac-icon').textContent;
        const traits = document.getElementById('traits').textContent;
        
        const shareText = currentLanguage === 'es' ?
            `🌟 Mi Manifiesto Cósmico de Arcana Celestia 🌟\n\n${zodiacIcon} ${zodiacName}\n✨ ${traits}\n\nDescubre tu destino cósmico en: ${window.location.href}` :
            `🌟 My Cosmic Manifest from Arcana Celestia 🌟\n\n${zodiacIcon} ${zodiacName}\n✨ ${traits}\n\nDiscover your cosmic destiny at: ${window.location.href}`;
        
        if (navigator.share) {
            navigator.share({
                title: currentLanguage === 'es' ? 'Mi Manifiesto Cósmico - Arcana Celestia' : 'My Cosmic Manifest - Arcana Celestia',
                text: shareText,
                url: window.location.href
            }).then(() => {
                showMysticalAlert(
                    currentLanguage === 'es' ? 
                    '¡Manifiesto cósmico compartido a través de las estrellas!' :
                    'Cosmic manifest shared across the stars!',
                    'success'
                );
            }).catch(err => {
                console.log('Error sharing:', err);
                copyToClipboard(shareText);
            });
        } else {
            copyToClipboard(shareText);
        }
    }
    
    function downloadReading() {
        playButtonSound();
        
        const results = collectReadingData();
        const text = formatReadingForDownload(results);
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        a.href = url;
        a.download = `Arcana-Celestia-Reading-${dateStr}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showMysticalAlert(
            currentLanguage === 'es' ?
            '¡Lectura cósmica descargada a tu dispositivo!' :
            'Cosmic reading downloaded to your device!',
            'success'
        );
    }
    
    function collectReadingData() {
        return {
            zodiacName: document.getElementById('zodiac-name').textContent,
            zodiacIcon: document.getElementById('zodiac-icon').textContent,
            zodiacDates: document.getElementById('zodiac-dates').textContent,
            zodiacDescription: document.getElementById('zodiac-description').textContent,
            traits: document.getElementById('traits').textContent,
            element: document.getElementById('element').textContent,
            compatibility: document.getElementById('compatibility').textContent,
            tarotCard: document.getElementById('tarot-card').textContent,
            crystal: document.getElementById('crystal').textContent,
            dailyInsight: document.getElementById('daily-insight').textContent,
            chineseZodiac: document.getElementById('chinese-zodiac').textContent,
            chineseDescription: document.getElementById('chinese-description').textContent,
            yearSignificance: document.getElementById('year-significance').textContent,
            generatedAt: new Date().toLocaleString(),
            language: currentLanguage
        };
    }
    
    function formatReadingForDownload(data) {
        const titles = {
            en: {
                title: "ARCANA CELESTIA - COSMIC READING",
                generated: "GENERATED",
                essential: "ESSENTIAL NATURE",
                elements: "COSMIC ELEMENTS",
                resonance: "SOUL RESONANCE",
                temporal: "TEMPORAL SIGNATURE",
                tarot: "ASSOCIATED TAROT",
                crystal: "RESONANT CRYSTAL",
                guidance: "CELESTIAL GUIDANCE",
                eastern: "EASTERN ECHO",
                footer: "Arcana Celestia - Where Stars Whisper Secrets"
            },
            es: {
                title: "ARCANA CELESTIA - LECTURA CÓSMICA",
                generated: "GENERADO",
                essential: "NATURALEZA ESENCIAL",
                elements: "ELEMENTOS CÓSMICOS",
                resonance: "RESONANCIA DEL ALMA",
                temporal: "FIRMA TEMPORAL",
                tarot: "TAROT ASOCIADO",
                crystal: "CRISTAL RESONANTE",
                guidance: "GUÍA CELESTIAL",
                eastern: "ECO ORIENTAL",
                footer: "Arcana Celestia - Donde las Estrellas Susurran Secretos"
            }
        };
        
        const t = titles[data.language] || titles.en;
        
        return `╔═══════════════════════════════════════╗
║    ${t.title}     ║
╚═══════════════════════════════════════╝

🌌 ${t.generated}: ${data.generatedAt}

${data.zodiacIcon} ${data.zodiacName} 
${data.zodiacDates}
"${data.zodiacDescription}"

🌟 ${t.essential}:
${data.traits}

⚡ ${t.elements}:
${data.element}

💖 ${t.resonance}:
${data.compatibility}

🔮 ${t.temporal}:
${data.yearSignificance}

✨ ${t.tarot}:
${data.tarotCard}

💎 ${t.crystal}:
${data.crystal}

🌙 ${t.guidance}:
${data.dailyInsight}

🐉 ${t.eastern}: ${data.chineseZodiac}
${data.chineseDescription}

─・─・─・─・─・─・─・─・─・─・─

📜 ${t.footer}
🔗 ${window.location.href}
`;
    }
    
    function showQRCode() {
        playButtonSound();
        
        const zodiacData = collectReadingData();
        const qrContent = `ARCANA CELESTIA - COSMIC READING

${zodiacData.zodiacIcon} ${zodiacData.zodiacName}
${zodiacData.zodiacDates}
"${zodiacData.zodiacDescription}"

Generated: ${zodiacData.generatedAt}
Language: ${currentLanguage}

View at: ${window.location.href}`;

        const qrModal = createQRModal();
        document.body.appendChild(qrModal);
        
        const qrContainer = document.getElementById('qrcode-canvas');
        qrContainer.innerHTML = '';
        
        const canvas = document.createElement('canvas');
        qrContainer.appendChild(canvas);
        
        try {
            QRCode.toCanvas(canvas, qrContent, {
                width: 200,
                margin: 1,
                color: {
                    dark: '#0a0414',
                    light: '#FFFFFF'
                },
                errorCorrectionLevel: 'H'
            }, function(error) {
                if (error) {
                    console.error('QR Code generation failed:', error);
                    generateSimpleQR(qrContainer, window.location.href);
                }
            });
        } catch (error) {
            console.error('QR Code error:', error);
            generateSimpleQR(qrContainer, window.location.href);
        }
        
        setTimeout(() => {
            qrModal.style.display = 'block';
            setTimeout(() => {
                qrModal.style.opacity = '1';
                qrModal.querySelector('.qr-modal-content').style.transform = 'translate(-50%, -50%) scale(1)';
            }, 10);
        }, 100);
    }
    
    function createQRModal() {
        const modal = document.createElement('div');
        modal.className = 'qr-modal';
        modal.style.cssText = `display: none; opacity: 0; transition: opacity 0.3s ease;`;
        
        const qrTitle = currentLanguage === 'es' ? 'PORTAL QR CÓSMICO' : 'COSMIC QR PORTAL';
        const qrDesc = currentLanguage === 'es' ? 
            'Escanea para guardar tu lectura celestial entre dimensiones' : 
            'Scan to save your celestial reading across dimensions';
        
        modal.innerHTML = `
            <div class="qr-modal-content tarot-card">
                <div class="qr-modal-header">
                    <h3><i class="fas fa-qrcode"></i> ${qrTitle}</h3>
                    <button class="close-qr-modal"><i class="fas fa-times"></i></button>
                </div>
                <div class="qr-modal-body">
                    <p class="qr-description">${qrDesc}</p>
                    
                    <div class="qr-code-display">
                        <div id="qrcode-canvas" class="qr-code-wrapper"></div>
                        <div class="qr-overlay">
                            <div class="center-logo">
                                <i class="fas fa-crystal-ball"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="qr-info">
                        <p><i class="fas fa-info-circle"></i> ${currentLanguage === 'es' ? 'Contiene tu perfil cósmico completo' : 'Contains your complete cosmic profile'}</p>
                        <p><i class="fas fa-mobile-alt"></i> ${currentLanguage === 'es' ? 'Escanea con cualquier aplicación lectora QR' : 'Scan with any QR reader app'}</p>
                    </div>
                    
                    <div class="qr-footer">
                        <button class="crystal-btn qr-action-btn" id="download-qr">
                            <i class="fas fa-download"></i> ${currentLanguage === 'es' ? 'DESCARGAR QR' : 'DOWNLOAD QR'}
                        </button>
                        <button class="crystal-btn qr-action-btn" id="copy-qr-link">
                            <i class="fas fa-copy"></i> ${currentLanguage === 'es' ? 'COPIAR ENLACE' : 'COPY LINK'}
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        modal.querySelector('.close-qr-modal').addEventListener('click', () => closeQRModal(modal));
        modal.addEventListener('click', (e) => { if (e.target === modal) closeQRModal(modal); });
        modal.querySelector('#download-qr').addEventListener('click', () => { playButtonSound(); downloadQRCode(); });
        modal.querySelector('#copy-qr-link').addEventListener('click', () => { playButtonSound(); copyToClipboard(window.location.href); });
        
        return modal;
    }
    
    function generateSimpleQR(container, text) {
        container.innerHTML = '';
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        container.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#0a0414';
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#c084fc';
        const size = 8;
        const data = text;
        for (let i = 0; i < data.length; i++) {
            const charCode = data.charCodeAt(i);
            const x = (i % 16) * size * 2 + size;
            const y = Math.floor(i / 16) * size * 2 + size;
            if (charCode % 2 === 0) {
                ctx.fillRect(x, y, size, size);
                ctx.fillRect(x + size * 16, y, size, size);
                ctx.fillRect(x, y + size * 16, size, size);
            }
        }
        ctx.fillStyle = '#8a2be2';
        ctx.fillRect(size, size, size * 7, size * 7);
        ctx.fillRect(size * 17, size, size * 7, size * 7);
        ctx.fillRect(size, size * 17, size * 7, size * 7);
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(128, 128, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#6a2ba0';
        ctx.beginPath();
        ctx.arc(128, 128, 10, 0, Math.PI * 2);
        ctx.fill();
    }
    
    function downloadQRCode() {
        const canvas = document.querySelector('.qr-modal canvas');
        if (canvas) {
            const link = document.createElement('a');
            const now = new Date();
            const zodiacName = document.getElementById('zodiac-name').textContent.replace(/\s+/g, '-');
            link.download = `Arcana-Celestia-${zodiacName}-QR.png`;
            const highQualityCanvas = document.createElement('canvas');
            highQualityCanvas.width = 400;
            highQualityCanvas.height = 400;
            const ctx = highQualityCanvas.getContext('2d');
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, 400, 400);
            ctx.drawImage(canvas, 100, 100, 200, 200);
            ctx.fillStyle = '#6a2ba0';
            ctx.beginPath();
            ctx.arc(200, 200, 30, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#c084fc';
            ctx.beginPath();
            ctx.arc(200, 200, 20, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 24px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('✦', 200, 210);
            ctx.fillStyle = '#0a0414';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Arcana Celestia', 200, 350);
            link.href = highQualityCanvas.toDataURL('image/png');
            link.click();
            showMysticalAlert(
                currentLanguage === 'es' ? 
                '¡Código QR cósmico descargado!' : 
                'Cosmic QR Code downloaded!',
                'success'
            );
        }
    }
    
    function closeQRModal(modal) {
        modal.style.opacity = '0';
        modal.querySelector('.qr-modal-content').style.transform = 'translate(-50%, -50%) scale(0.8)';
        setTimeout(() => modal.remove(), 300);
    }
    
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showMysticalAlert(
                currentLanguage === 'es' ?
                '¡Copiado al portapapeles! Compártelo con el cosmos.' :
                'Copied to clipboard! Share it with the cosmos.',
                'success'
            );
        }).catch(err => {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showMysticalAlert(
                currentLanguage === 'es' ?
                '¡Copiado al portapapeles! Compártelo con el cosmos.' :
                'Copied to clipboard! Share it with the cosmos.',
                'success'
            );
        });
    }
    
    // Initialize button events
    function initActionButtons() {
        document.querySelectorAll('.action-btn').forEach((btn, index) => {
            btn.addEventListener('click', function() {
                playButtonSound();
                switch(index) {
                    case 0: shareManifest(); break;
                    case 1: downloadReading(); break;
                    case 2: showQRCode(); break;
                }
            });
        });
    }
    
    // ==================== INITIALIZATION ====================
    
    // Initialize language system
    initLanguage();
    
    // Welcome message
    setTimeout(() => {
        showMysticalAlert(
            currentLanguage === 'es' ?
            'Bienvenido a Arcana Celestia. Las estrellas esperan tu consulta.' :
            'Welcome to Arcana Celestia. The stars await your query.',
            'info'
        );
    }, 1500);
    
    // Initialize action buttons
    initActionButtons();
    
    console.log('✨ Cosmic portal with complete multi-language support initialized! ✨');
});

// ==============================================
// END OF ARCANA CELESTIA SCRIPT
// ==============================================