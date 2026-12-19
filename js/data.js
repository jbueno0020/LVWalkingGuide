/**
 * Las Vegas Strip Walking Guide - Data Layer
 *
 * All hotels are ordered north to south along the Strip.
 * Position values represent approximate relative position (0 = north end, 100 = south end).
 * Side: "west" = left/west side of Las Vegas Blvd, "east" = right/east side.
 */

const STRIP_DATA = {
  hotels: [
    // === NORTH STRIP ===
    { id: "strat", name: "The STRAT", side: "west", zone: "north", position: 2, gaming: true,
      lat: 36.1465, lng: -115.1558,
      description: "Northern anchor of the Strip. Known for its observation tower and thrill rides." },
    { id: "sahara", name: "Sahara Las Vegas", side: "east", zone: "north", position: 6, gaming: true,
      lat: 36.1437, lng: -115.1569,
      description: "Home to a Monorail station. Recently renovated with modern rooms and restaurants." },
    { id: "fontainebleau", name: "Fontainebleau Las Vegas", side: "east", zone: "north", position: 9, gaming: true,
      lat: 36.1382, lng: -115.1578,
      description: "Luxury megaresort with 3,700+ rooms. Opened in 2023." },
    { id: "circus-circus", name: "Circus Circus", side: "west", zone: "north", position: 10, gaming: true,
      lat: 36.1367, lng: -115.1630,
      description: "Family-friendly classic with the Adventuredome theme park." },
    { id: "resorts-world", name: "Resorts World", side: "west", zone: "north", position: 14, gaming: true,
      lat: 36.1333, lng: -115.1665,
      description: "Massive resort complex featuring Hilton, Conrad, and Crockfords brands." },
    { id: "encore", name: "Encore at Wynn", side: "east", zone: "north", position: 18, gaming: true,
      lat: 36.1286, lng: -115.1652,
      description: "Luxury sister property to Wynn with its own pool deck and nightlife." },
    { id: "wynn", name: "Wynn Las Vegas", side: "east", zone: "north", position: 20, gaming: true,
      lat: 36.1265, lng: -115.1657,
      description: "Five-star luxury resort known for impeccable service and a championship golf course." },
    { id: "fashion-show", name: "Fashion Show Mall", side: "west", zone: "north", position: 21, gaming: false,
      lat: 36.1268, lng: -115.1715,
      description: "Major shopping destination with runway shows. Not a hotel but a key landmark." },

    // === MID STRIP ===
    { id: "treasure-island", name: "Treasure Island (TI)", side: "west", zone: "mid", position: 24, gaming: true,
      lat: 36.1245, lng: -115.1723,
      description: "Independently owned resort on the west side with a prime mid-Strip location." },
    { id: "venetian", name: "The Venetian", side: "east", zone: "mid", position: 25, gaming: true,
      lat: 36.1211, lng: -115.1693,
      description: "Italian-themed all-suite resort. Connected to The Palazzo via Grand Canal Shoppes." },
    { id: "palazzo", name: "The Palazzo", side: "east", zone: "mid", position: 27, gaming: true,
      lat: 36.1230, lng: -115.1682,
      description: "Luxury all-suite tower connected to The Venetian." },
    { id: "mirage", closed: true, name: "The Mirage (Hard Rock - under renovation)", side: "west", zone: "mid", position: 28, gaming: false,
      lat: 36.1215, lng: -115.1745,
      description: "Currently closed for conversion to Hard Rock Hotel & Casino. Expected to reopen as a guitar-shaped tower." },
    { id: "harrahs", name: "Harrah's Las Vegas", side: "east", zone: "mid", position: 31, gaming: true,
      lat: 36.1191, lng: -115.1701,
      description: "Classic Caesars Entertainment property in the heart of the mid-Strip." },
    { id: "linq", name: "The LINQ Hotel + Experience", side: "east", zone: "mid", position: 33, gaming: true,
      lat: 36.1178, lng: -115.1702,
      description: "Home to the High Roller observation wheel and the LINQ Promenade." },
    { id: "flamingo", name: "Flamingo Las Vegas", side: "east", zone: "mid", position: 35, gaming: true,
      lat: 36.1161, lng: -115.1706,
      description: "Historic Bugsy Siegel property. Famous for its wildlife habitat with Chilean flamingos." },
    { id: "cromwell", name: "The Cromwell", side: "east", zone: "mid", position: 36, gaming: true,
      lat: 36.1155, lng: -115.1716,
      description: "Boutique hotel at the corner of Flamingo Rd and Las Vegas Blvd. Home to Drai's." },
    { id: "caesars", name: "Caesars Palace", side: "west", zone: "mid", position: 35, gaming: true,
      lat: 36.1162, lng: -115.1745,
      description: "Iconic Roman-themed mega-resort. Home to The Forum Shops and the Colosseum." },
    { id: "bellagio", name: "Bellagio", side: "west", zone: "mid", position: 39, gaming: true,
      lat: 36.1126, lng: -115.1767,
      description: "Famous for its fountain show, conservatory, and fine art gallery." },
    { id: "paris", name: "Paris Las Vegas", side: "east", zone: "mid", position: 39, gaming: true,
      lat: 36.1126, lng: -115.1712,
      description: "French-themed resort with a half-scale Eiffel Tower replica." },
    { id: "horseshoe", name: "Horseshoe Las Vegas", side: "east", zone: "mid", position: 40, gaming: true,
      lat: 36.1135, lng: -115.1705,
      description: "Formerly Bally's. Home of the World Series of Poker." },
    { id: "cosmopolitan", name: "The Cosmopolitan", side: "west", zone: "mid", position: 42, gaming: true,
      lat: 36.1098, lng: -115.1741,
      description: "Trendy luxury resort known for its speakeasies, art, and Marquee nightclub." },
    { id: "planet-hollywood", name: "Planet Hollywood", side: "east", zone: "mid", position: 43, gaming: true,
      lat: 36.1097, lng: -115.1712,
      description: "Entertainment-themed resort featuring the Miracle Mile Shops." },

    // === SOUTH STRIP ===
    { id: "waldorf", name: "Waldorf Astoria", side: "west", zone: "south", position: 47, gaming: false,
      lat: 36.1077, lng: -115.1765,
      description: "Non-gaming luxury high-rise. Part of the CityCenter complex." },
    { id: "aria", name: "Aria Resort & Casino", side: "west", zone: "south", position: 49, gaming: true,
      lat: 36.1070, lng: -115.1778,
      description: "Modern luxury resort in CityCenter. Connected to free Aria Express tram." },
    { id: "vdara", name: "Vdara Hotel & Spa", side: "west", zone: "south", position: 48, gaming: false,
      lat: 36.1083, lng: -115.1782,
      description: "Non-gaming, non-smoking luxury hotel in CityCenter." },
    { id: "crystals", name: "The Shops at Crystals", side: "west", zone: "south", position: 47, gaming: false,
      lat: 36.1080, lng: -115.1760,
      description: "High-end shopping center in CityCenter. Tram stop for Aria Express." },
    { id: "park-mgm", name: "Park MGM", side: "west", zone: "south", position: 53, gaming: true,
      lat: 36.1053, lng: -115.1757,
      description: "Only fully smoke-free casino on the Strip. Near T-Mobile Arena." },
    { id: "ny-ny", name: "New York-New York", side: "west", zone: "south", position: 56, gaming: true,
      lat: 36.1023, lng: -115.1745,
      description: "NYC-themed resort with a roller coaster and Brooklyn Bridge replica." },
    { id: "mgm-grand", name: "MGM Grand", side: "east", zone: "south", position: 57, gaming: true,
      lat: 36.1026, lng: -115.1703,
      description: "One of the world's largest hotels. Home to a Monorail station and major shows." },
    { id: "excalibur", name: "Excalibur", side: "west", zone: "south", position: 63, gaming: true,
      lat: 36.0988, lng: -115.1752,
      description: "Medieval castle-themed resort. Connected via walkway and tram to Luxor and Mandalay Bay." },
    { id: "tropicana-site", closed: true, name: "Tropicana Site (A's Stadium)", side: "east", zone: "south", position: 63, gaming: false,
      lat: 36.1003, lng: -115.1702,
      description: "Former Tropicana hotel, now demolished. Future site of the Oakland A's baseball stadium (opening ~2028)." },
    { id: "luxor", name: "Luxor", side: "west", zone: "south", position: 68, gaming: true,
      lat: 36.0955, lng: -115.1762,
      description: "Iconic pyramid-shaped hotel with a sky beam visible for miles." },
    { id: "delano", name: "W Las Vegas", side: "west", zone: "south", position: 72, gaming: false,
      lat: 36.0930, lng: -115.1775,
      description: "All-suite luxury hotel connected to Mandalay Bay." },
    { id: "mandalay-bay", name: "Mandalay Bay", side: "west", zone: "south", position: 75, gaming: true,
      lat: 36.0920, lng: -115.1766,
      description: "Southern anchor of the Strip. Features a beach wave pool, aquarium, and convention center." },
  ],

  /**
   * Connections between hotels/locations.
   * type: "indoor_walkway" | "pedestrian_bridge" | "free_tram" | "monorail" | "sidewalk"
   * walkMinutes: approximate walking time in minutes
   * cost: "free" | dollar amount
   * directions: step-by-step turn-by-turn navigation instructions
   */
  connections: [
    // === INDOOR WALKWAYS (climate-controlled, no crossing streets) ===
    { from: "wynn", to: "encore", type: "indoor_walkway", walkMinutes: 3,
      reverseHint: "From Encore, head south through the boutiques toward Wynn.",
      description: "Climate-controlled corridor through the Wynn resort interior.",
      directions: [
        "From the Wynn lobby, head north past the floral atrium and the lake of dreams waterfall feature.",
        "Continue straight through the casino floor, keeping the high-limit slots area on your left.",
        "Follow overhead signs marked 'Encore' through the connecting corridor lined with luxury boutiques.",
        "The corridor opens into the Encore lobby near the concierge desk."
      ] },
    { from: "venetian", to: "palazzo", type: "indoor_walkway", walkMinutes: 5,
      reverseHint: "Go up to the Grand Canal Shoppes and look for Venetian signs near the indoor canal.",
      description: "Connected via the Grand Canal Shoppes on Level 2. Indoor canals and Italian shops line the route.",
      directions: [
        "From the Venetian lobby, take the escalator or elevator up to Level 2 (Grand Canal Shoppes).",
        "Enter the Grand Canal Shoppes and walk north along the indoor canal. Gondola rides operate on the canal beside you.",
        "Keep the canal on your left as you pass Italian-themed restaurants and luxury shops. Follow signs for 'The Palazzo'.",
        "Continue past St. Mark's Square (the open atrium area) and through the arched corridor.",
        "The walkway transitions into The Palazzo's shopping level. Take the escalator down to reach the Palazzo lobby and casino floor."
      ] },
    { from: "paris", to: "horseshoe", type: "indoor_walkway", walkMinutes: 4,
      reverseHint: "From Horseshoe’s casino, look for the Le Boulevard shops leading to Paris.",
      description: "Internally connected through Le Boulevard corridor. Same ownership makes this a seamless walk.",
      directions: [
        "From the Paris casino floor, look for Le Boulevard toward Horseshoe.",
        "Follow signs for 'Horseshoe' or 'Bally's' through the Le Boulevard shopping corridor connecting the two resorts.",
        "Walk through Le Boulevard past the French-themed shops and eateries.",
        "The corridor opens directly onto the Horseshoe casino floor near the poker room."
      ] },
    { from: "bellagio", to: "cosmopolitan", type: "indoor_walkway", walkMinutes: 8,
      reverseHint: "At the Chelsea Tower, take the connector toward Vdara and bear toward Bellagio at the junction.",
      description: "Use the enclosed connector near Vdara.",
      directions: ["At Bellagio, follow signs toward the Spa Tower and Vdara.", "At the walkway junction, follow The Cosmopolitan signs to the Chelsea Tower."] },
    { from: "bellagio", to: "vdara", type: "indoor_walkway", walkMinutes: 6,
      reverseHint: "From the lobby, take the Bellagio branch toward the Spa Tower.",
      description: "Use the enclosed connector near the Spa Tower.",
      directions: ["Follow signs for Vdara past Bellagio’s Spa Tower.", "At the junction, take the Vdara branch to the lobby."] },
    { from: "crystals", to: "aria", type: "indoor_walkway", walkMinutes: 3,
      reverseHint: "Follow the signs for The Shops at Crystals from ARIA’s arrival area.",
      description: "Walk through the Crystals shopping center directly into Aria's main entrance corridor.",
      directions: [
        "From inside Crystals, head south through the shopping center. Follow signs for 'Aria Resort'.",
        "Pass the Mastro's Ocean Club restaurant and the large-scale art installations.",
        "Exit through the south corridor of Crystals, which feeds directly into Aria's arrival promenade.",
        "Continue straight ahead into the Aria lobby. The front desk is to your right."
      ] },
    { from: "crystals", to: "waldorf", type: "indoor_walkway", walkMinutes: 3,
      description: "Connected through the CityCenter complex via Crystals' east corridor.",
      directions: [
        "From inside Crystals, head toward the east side of the shopping center.",
        "Follow signs for 'Waldorf Astoria' near the Tiffany & Co. store.",
        "Exit through the east corridor and cross the short enclosed walkway into the Waldorf Astoria lobby.",
        "The Waldorf reception desk will be directly ahead."
      ] },
    { from: "mandalay-bay", to: "delano", type: "indoor_walkway", walkMinutes: 3,
      description: "W Las Vegas connects directly to Mandalay Bay at the lobby level on the west side.",
      directions: [
        "From the Mandalay Bay lobby, walk west past the front desk toward the convention center side of the resort.",
        "Follow signs for 'W Las Vegas' along the corridor behind the main elevator bank.",
        "The corridor transitions seamlessly into the W Las Vegas lobby, which has a separate boutique-hotel atmosphere.",
        "W Las Vegas's front desk and lounge are straight ahead."
      ] },
    { from: "mandalay-bay", to: "luxor", type: "indoor_walkway", walkMinutes: 7,
      reverseHint: "Go up to the Shoppes at Mandalay Place and walk south through the shops.",
      description: "Indoor corridor through the Shoppes at Mandalay Place, connecting the two resorts on Level 2.",
      directions: [
        "From the Mandalay Bay casino floor, head north toward the shopping corridor. Follow signs for 'Luxor' or 'Mandalay Place'.",
        "Take the escalator up to Mandalay Place (Level 2), the shopping and dining walkway between the resorts.",
        "Walk north through Mandalay Place, passing restaurants and specialty shops. The corridor is long but fully climate-controlled.",
        "At the north end of Mandalay Place, take the escalator down into the Luxor casino floor.",
        "You will enter Luxor near the food court area inside the pyramid. The lobby is to your left."
      ] },
    { from: "luxor", to: "excalibur", type: "indoor_walkway", walkMinutes: 5,
      reverseHint: "From Excalibur follow Luxor signs to the moving walkways.",
      description: "Indoor walkway connecting Luxor's north side to Excalibur's south entrance.",
      directions: [
        "From the Luxor casino floor, head north toward the food court area. Follow signs for 'Excalibur'.",
        "Take the moving walkway through the connecting corridor between the two properties.",
        "The corridor is on the second level and has a moving sidewalk to help with the walk.",
        "You will exit into Excalibur's casino floor on the south side, near the food court and medieval-themed shops."
      ] },
    { from: "mgm-grand", to: "ny-ny", type: "pedestrian_bridge", walkMinutes: 5,
      description: "Cross Las Vegas Boulevard on the north side of Tropicana Avenue." },
    { from: "caesars", to: "cromwell", type: "pedestrian_bridge", walkMinutes: 5,
      description: "Cross Las Vegas Boulevard on the north side of Flamingo Road." },
    { from: "cromwell", to: "horseshoe", type: "pedestrian_bridge", walkMinutes: 4,
      description: "Cross Flamingo Road on the east side of Las Vegas Boulevard." },
    { from: "cosmopolitan", to: "crystals", type: "pedestrian_bridge", walkMinutes: 4,
      description: "Cross Harmon Avenue on the west side of Las Vegas Boulevard." },
    { from: "treasure-island", to: "caesars", type: "sidewalk", walkMinutes: 12,
      description: "Stay on the west sidewalk past the former Mirage site and the Forum Shops. Follow posted construction detours." },
    { from: "harrahs", to: "linq", type: "sidewalk", walkMinutes: 3,
      description: "Use the east Strip sidewalk along the casino entrances." },
    { from: "linq", to: "flamingo", type: "sidewalk", walkMinutes: 3,
      description: "Cross the mouth of the open-air LINQ Promenade along the east Strip sidewalk." },
    { from: "aria", to: "vdara", type: "sidewalk", walkMinutes: 5,
      description: "Follow the signed outdoor path between ARIA’s north valet and the Vdara entrance." },

    // === PEDESTRIAN BRIDGES (overhead, crossing Las Vegas Blvd) ===
    { from: "wynn", to: "fashion-show", type: "pedestrian_bridge", walkMinutes: 4,
      description: "Cross Las Vegas Boulevard on the north side of Spring Mountain Road." },
    { from: "venetian", to: "treasure-island", type: "pedestrian_bridge", walkMinutes: 5,
      description: "Use the Strip bridge between the Venetian complex and Treasure Island." },
    { from: "bellagio", to: "horseshoe", type: "pedestrian_bridge", walkMinutes: 4,
      description: "Cross Las Vegas Boulevard on the south side of Flamingo Road." },
    { from: "bellagio", to: "caesars", type: "pedestrian_bridge", walkMinutes: 5,
      description: "Cross Flamingo Road on the west side of Las Vegas Boulevard." },
    { from: "cosmopolitan", to: "planet-hollywood", type: "pedestrian_bridge", walkMinutes: 4,
      description: "Use the Strip bridge by Harmon Avenue and the Miracle Mile Shops." },
    { from: "excalibur", to: "ny-ny", type: "pedestrian_bridge", walkMinutes: 4,
      description: "Cross Tropicana Avenue on the west side of Las Vegas Boulevard." },

    // === SIDEWALK CONNECTIONS (same side of the street, walking along Las Vegas Blvd) ===
    { from: "strat", to: "sahara", type: "sidewalk", walkMinutes: 8,
      description: "Use the marked crossings at Sahara Avenue and Las Vegas Boulevard between The STRAT on the northwest side and Sahara on the southeast side." },
    { from: "sahara", to: "fontainebleau", type: "sidewalk", walkMinutes: 5,
      description: "Walk south along the east sidewalk. Fontainebleau's massive blue glass tower is a visible landmark ahead.",
      directions: [
        "Exit Sahara through the Las Vegas Blvd entrance.",
        "Head south on the east sidewalk, keeping the Strip on your right.",
        "The Fontainebleau's distinctive blue-glass tower will be visible ahead on your left.",
        "Continue south until you reach the Fontainebleau entrance. The main doors face Las Vegas Blvd."
      ] },
    { from: "fontainebleau", to: "encore", type: "sidewalk", walkMinutes: 8,
      description: "Walk south along the east sidewalk. Resorts World is visible across the boulevard on the west side.",
      directions: [
        "Exit Fontainebleau through the Las Vegas Blvd entrance.",
        "Head south on the east sidewalk, keeping the Strip on your right.",
        "You'll pass the Las Vegas Convention Center access road on your left. Resorts World's red-and-gold tower is visible across the street.",
        "Continue south past the Convention Center area. The walk is exposed with limited shade.",
        "Encore's curved bronze tower will appear ahead. Enter through the Las Vegas Blvd entrance."
      ] },
    { from: "circus-circus", to: "resorts-world", type: "sidewalk", walkMinutes: 6,
      description: "Walk south along the west sidewalk of Las Vegas Blvd past the Circus Circus Adventuredome.",
      directions: [
        "Exit Circus Circus through the Las Vegas Blvd entrance on the west side.",
        "Head south on the west sidewalk, keeping the Strip on your left.",
        "Pass the Circus Circus Adventuredome dome structure on your right.",
        "Continue south. Resorts World's modern tower complex will be ahead on your right.",
        "Enter Resorts World through its Las Vegas Blvd entrance."
      ] },
    { from: "resorts-world", to: "fashion-show", type: "sidewalk", walkMinutes: 8,
      description: "Walk south along the west sidewalk. Longer stretch passing the Wynn golf course area across the street.",
      directions: [
        "Exit Resorts World through the Las Vegas Blvd entrance.",
        "Head south on the west sidewalk, keeping the Strip on your left.",
        "Pass the former Riviera site (now convention expansion area) and continue south.",
        "The Wynn golf course and resort will be visible across the boulevard to your left.",
        "Continue until you see Fashion Show Mall's large metallic 'cloud' canopy structure ahead on your right.",
        "Enter Fashion Show Mall through the east-facing Las Vegas Blvd entrance."
      ] },
    { from: "fashion-show", to: "treasure-island", type: "pedestrian_bridge", walkMinutes: 4,
      description: "Cross Spring Mountain Road on the west side of Las Vegas Boulevard." },
    { from: "encore", to: "wynn", type: "sidewalk", walkMinutes: 2,
      description: "Adjacent properties sharing the same resort campus on the east side. Very short walk.",
      directions: [
        "Exit Encore through the south Las Vegas Blvd entrance.",
        "Walk south along the east sidewalk. The Wynn entrance is immediately adjacent.",
        "The two properties share a driveway and landscaping. Enter Wynn through the next entrance on your left."
      ] },
    { from: "wynn", to: "palazzo", type: "pedestrian_bridge", walkMinutes: 4,
      description: "Cross Sands Avenue on the east side of Las Vegas Boulevard." },
    { from: "venetian", to: "harrahs", type: "sidewalk", walkMinutes: 5,
      description: "Walk south along the east sidewalk from The Venetian toward Harrah’s.",
      directions: [
        "Exit The Venetian through the south Las Vegas Blvd entrance.",
        "Head south on the east sidewalk, keeping the Strip on your right.",
        "Continue south toward the white towers of Harrah’s. Harrah's will appear on your left with its white facade.",
        "Enter Harrah's through the Las Vegas Blvd main entrance."
      ] },
    { from: "palazzo", to: "venetian", type: "sidewalk", walkMinutes: 2,
      description: "Adjacent properties on the east side. Very short walk along the shared frontage.",
      directions: [
        "Exit The Palazzo through the Las Vegas Blvd entrance.",
        "Walk south along the east sidewalk. The Venetian entrance is immediately adjacent.",
        "The two properties share continuous frontage. Enter The Venetian through the next entrance."
      ] },
    { from: "flamingo", to: "cromwell", type: "sidewalk", walkMinutes: 2,
      description: "Adjacent properties at the Flamingo Rd corner. Very short walk south.",
      directions: [
        "Exit Flamingo through the south Las Vegas Blvd entrance.",
        "Walk south a few steps. The Cromwell is at the corner of Flamingo Rd and Las Vegas Blvd.",
        "Enter The Cromwell through its Las Vegas Blvd entrance. Drai's nightclub entrance is on the upper floors."
      ] },
    { from: "paris", to: "planet-hollywood", type: "sidewalk", walkMinutes: 4,
      description: "Walk south along the east sidewalk past Paris Las Vegas toward Planet Hollywood.",
      directions: [
        "Exit Paris through the south Las Vegas Blvd entrance.",
        "Head south on the east sidewalk, keeping the Strip on your right.",
        "Pass the Paris balloon sign and Le Boulevard shops entrance.",
        "Continue south. Planet Hollywood's modern facade and the Miracle Mile Shops entrance will appear on your left.",
        "Enter Planet Hollywood through the Las Vegas Blvd entrance."
      ] },
    { from: "bellagio", to: "cosmopolitan", type: "sidewalk", walkMinutes: 3,
      description: "Walk south along the west sidewalk past the Bellagio fountain lake.",
      directions: [
        "Exit Bellagio through the south Las Vegas Blvd entrance.",
        "Head south on the west sidewalk, keeping the Strip on your left.",
        "The south end of the Bellagio fountain lake will be on your right.",
        "The Cosmopolitan's modern tower and multi-story LED columns will be directly ahead.",
        "Enter The Cosmopolitan through the Las Vegas Blvd main entrance."
      ] },
    { from: "planet-hollywood", to: "mgm-grand", type: "sidewalk", walkMinutes: 10,
      description: "Long walk south along the east sidewalk. This is one of the longest stretches between major properties.",
      directions: [
        "Exit Planet Hollywood through the south Las Vegas Blvd entrance.",
        "Head south on the east sidewalk, keeping the Strip on your right.",
        "This is a longer stretch with limited shade. Pass the Harmon Ave intersection and several smaller storefronts.",
        "Continue south past the CityCenter development area across the street.",
        "Cross several crosswalks as you continue south. The MGM Grand's green-glass tower and lion statue will eventually appear on your left.",
        "Enter MGM Grand through the Las Vegas Blvd main entrance near the bronze lion statue."
      ] },
    { from: "aria", to: "park-mgm", type: "sidewalk", walkMinutes: 4,
      description: "Walk south along the west sidewalk past the Aria porte-cochere toward Park MGM.",
      directions: [
        "Exit Aria through the south entrance toward Las Vegas Blvd.",
        "Head south on the west sidewalk, keeping the Strip on your left.",
        "Park MGM's entrance will appear ahead on your right. Its modern low-rise design is distinct from the megatowers.",
        "Enter Park MGM through the Las Vegas Blvd entrance."
      ] },
    { from: "park-mgm", to: "ny-ny", type: "sidewalk", walkMinutes: 3,
      description: "Walk south along the west sidewalk past T-Mobile Arena toward New York-New York.",
      directions: [
        "Exit Park MGM through the south Las Vegas Blvd entrance.",
        "Head south on the west sidewalk, keeping the Strip on your left.",
        "T-Mobile Arena and The Park outdoor dining district will be on your right.",
        "New York-New York's Statue of Liberty replica and Brooklyn Bridge facade will be ahead.",
        "Enter New York-New York through the Las Vegas Blvd entrance near the Hershey's store."
      ] },
    { from: "excalibur", to: "luxor", type: "sidewalk", walkMinutes: 4,
      description: "Walk south along the west sidewalk. The Luxor pyramid is visible ahead.",
      directions: [
        "Exit Excalibur through the south Las Vegas Blvd entrance.",
        "Head south on the west sidewalk, keeping the Strip on your left.",
        "The Luxor's black glass pyramid and sphinx will be visible ahead.",
        "Enter Luxor through the Las Vegas Blvd entrance at the base of the sphinx."
      ] },
    { from: "luxor", to: "mandalay-bay", type: "sidewalk", walkMinutes: 5,
      description: "Walk south along the west sidewalk. Mandalay Bay is the last major resort heading south.",
      directions: [
        "Exit Luxor through the south Las Vegas Blvd entrance.",
        "Head south on the west sidewalk, keeping the Strip on your left.",
        "Pass the Luxor parking area and continue south.",
        "Mandalay Bay's gold tower will be ahead. This is the southern anchor of the Strip.",
        "Enter Mandalay Bay through the Las Vegas Blvd main entrance."
      ] },

    // === FREE TRAMS ===
    { from: "mandalay-bay", to: "excalibur", type: "free_tram", walkMinutes: 5, rideName: "Mandalay Bay Tram",
      description: "Free tram from Mandalay Bay to Excalibur, stopping at Luxor. Return trip is express (skips Luxor).",
      directions: [
        "From the Mandalay Bay casino floor, head to the north side of the property near the convention center hallway.",
        "Follow signs for 'Free Tram' or 'Tram to Luxor/Excalibur'. The tram station is on the second level.",
        "Take the escalator up to the tram platform. Trams depart every 3-5 minutes.",
        "Board the tram. First stop is Luxor (about 2 minutes). Remain on board for Excalibur.",
        "Exit at the Excalibur station. Follow signs back down to the casino floor.",
        "Note: The return tram (Excalibur to Mandalay Bay) is express and skips the Luxor stop."
      ],
      stops: ["mandalay-bay", "luxor", "excalibur"],
      hours: "Daily 7am - 12:30am, trams every 3-5 minutes" },
    { from: "mandalay-bay", to: "luxor", type: "free_tram", oneWay: true, walkMinutes: 3, rideName: "Mandalay Bay Tram",
      description: "Free tram from Mandalay Bay to Luxor (first stop). Return express service skips Luxor.",
      directions: [
        "From the Mandalay Bay casino floor, follow signs for 'Free Tram' on the north side near the convention center.",
        "Take the escalator up to the tram platform on the second level.",
        "Board the tram. Luxor is the first stop, about 2 minutes away.",
        "Exit at the Luxor tram station and follow signs down to the Luxor casino floor.",
        "Warning: If returning, the Excalibur-to-Mandalay Bay tram is express and does not stop at Luxor. Walk or use the indoor walkway instead."
      ],
      stops: ["mandalay-bay", "luxor", "excalibur"],
      hours: "Daily 7am - 12:30am, trams every 3-5 minutes" },
    { from: "bellagio", to: "aria", type: "free_tram", walkMinutes: 7, rideName: "Aria Express",
      description: "Ride the ARIA Express via The Shops at Crystals.",
      directions: ["Follow ARIA Express signs near the Bellagio Spa Tower.", "Ride past Crystals to the shared ARIA / Park MGM station. Follow signs for ARIA."],
      hours: "Check current service at the station" },
    { from: "bellagio", to: "park-mgm", type: "free_tram", walkMinutes: 7, rideName: "Aria Express",
      description: "Ride the ARIA Express via The Shops at Crystals.",
      directions: ["Follow ARIA Express signs near the Bellagio Spa Tower.", "Ride past Crystals to the shared ARIA / Park MGM station. Follow signs for Park MGM."],
      hours: "Check current service at the station" },
    { from: "aria", to: "park-mgm", type: "indoor_walkway", walkMinutes: 5,
      reverseHint: "Head toward the ARIA Express station and stay on the walkway to ARIA.",
      description: "Use the indoor connection by the ARIA Express station.",
      directions: ["Follow signs for Park MGM near the tram entrance.", "Stay on the walkway to Park MGM. Both resorts share a tram station."] },

    // === MONORAIL (paid, east side of Strip) ===
    { from: "mgm-grand", to: "horseshoe", type: "monorail", walkMinutes: 5, cost: 5,
      rideName: "Las Vegas Monorail",
      hours: "Mon 7am-12am, Tue-Thu 7am-2am, Fri-Sun 7am-3am" },
    { from: "horseshoe", to: "flamingo", type: "monorail", walkMinutes: 3, cost: 5,
      rideName: "Las Vegas Monorail",
      hours: "Mon 7am-12am, Tue-Thu 7am-2am, Fri-Sun 7am-3am" },
    { from: "flamingo", to: "harrahs", type: "monorail", walkMinutes: 3, cost: 5,
      rideName: "Las Vegas Monorail",
      hours: "Mon 7am-12am, Tue-Thu 7am-2am, Fri-Sun 7am-3am" },
    { from: "harrahs", to: "sahara", type: "monorail", walkMinutes: 8, cost: 5,
      rideName: "Las Vegas Monorail",
      hours: "Mon 7am-12am, Tue-Thu 7am-2am, Fri-Sun 7am-3am" },
    { from: "mgm-grand", to: "sahara", type: "monorail", walkMinutes: 15, cost: 5,
      rideName: "Las Vegas Monorail",
      hours: "Mon 7am-12am, Tue-Thu 7am-2am, Fri-Sun 7am-3am" },
  ],

  monorail: {
    name: "Las Vegas Monorail",
    side: "east",
    cost: "$5 single ride. Day passes available for 1-7 days. Children 5 and under ride free. Nevada residents $1/ride with valid ID.",
    hours: "Mon 7am-12am, Tue-Thu 7am-2am, Fri-Sun 7am-3am. Trains every 4-8 minutes.",
    stations: [
      { id: "mgm-grand", name: "MGM Grand Station", nearbyHotels: ["mgm-grand"],
        boarding: "Enter through the east side of MGM Grand. The station is on the back of the property, far from Las Vegas Blvd. Budget 5-10 minutes to walk through the casino to reach the platform." },
      { id: "horseshoe", name: "Horseshoe/Paris Station", nearbyHotels: ["horseshoe", "paris"],
        boarding: "Access from the east side of Horseshoe (formerly Bally's) or Paris. The station connects to both properties via a covered walkway. Walk east through either casino to reach it." },
      { id: "flamingo", name: "Flamingo/LINQ Station", nearbyHotels: ["flamingo", "linq", "cromwell"],
        boarding: "Access from the east side of the Flamingo. Walk through the casino past the wildlife habitat. Also reachable from The LINQ Promenade's east end. The walk from Las Vegas Blvd takes 5-8 minutes." },
      { id: "harrahs", name: "Harrah's/The LINQ Station", nearbyHotels: ["harrahs", "linq"],
        boarding: "Access from the east side of Harrah's. Walk through the casino and follow monorail signs. Also reachable via the LINQ Promenade." },
      { id: "convention-center", name: "Las Vegas Convention Center Station", nearbyHotels: [],
        boarding: "Located at the Las Vegas Convention Center. Primarily used for convention attendees. A long walk from any Strip hotel." },
      { id: "westgate", name: "Westgate Station", nearbyHotels: ["fontainebleau"],
        boarding: "Located at the Westgate Las Vegas (off-Strip). Closest Strip property is Fontainebleau, but it's still a significant walk." },
      { id: "sahara", name: "SAHARA Station", nearbyHotels: ["sahara", "strat"],
        boarding: "Located at the east side of Sahara Las Vegas. Walk through the Sahara casino and follow monorail signs. Also a long walk north to reach The STRAT." },
    ]
  },

  freeTrams: [
    {
      name: "Mandalay Bay Tram",
      stops: ["mandalay-bay", "luxor", "excalibur"],
      hours: "Daily 7am - 12:30am, trams every 3-5 minutes",
      note: "Return trip from Excalibur to Mandalay Bay is EXPRESS (skips Luxor stop). If you need Luxor on the return, use the indoor walkway instead.",
      boarding: {
        "mandalay-bay": "The Mandalay Bay tram station is on the north side of the resort near the convention center. From the casino floor, follow signs for 'Free Tram to Luxor/Excalibur'. Take the escalator up to the second-level platform.",
        "luxor": "The Luxor tram station is on the south side of the pyramid, accessible from the casino floor. Follow signs for 'Tram'. Note: The return express service from Excalibur does not stop here.",
        "excalibur": "The Excalibur tram station is on the south side of the castle. From the casino floor, head south and follow signs for 'Free Tram to Mandalay Bay'."
      }
    },
    {
      name: "Aria Express Tram",
      stops: ["bellagio", "vdara", "crystals", "aria", "park-mgm"],
      hours: "Daily 8am - 2am, trams every 7-10 minutes",
      note: "Three stations serve Bellagio / Vdara, The Shops at Crystals and ARIA / Park MGM.",
      boarding: {
        "bellagio": "The Bellagio tram station is on the south/west side of the property, near the spa tower. From the casino floor, walk toward the south end and follow signs for 'Aria Express'. It is not near Las Vegas Blvd.",
        "vdara": "Follow signs to the shared Bellagio / Vdara station.",
        "crystals": "The Crystals tram stop is inside The Shops at Crystals on the upper level. Follow signs for 'Tram' within the shopping center.",
        "aria": "The Aria tram station is on the north side of the resort. From the casino floor, follow signs for 'Aria Express Tram'.",
        "park-mgm": "The Park MGM tram station is on the north side of the property. From the casino floor, head north and follow signs for 'Free Tram to Bellagio'."
      }
    },
    {
      name: "Mirage - Treasure Island Tram",
      stops: ["mirage", "treasure-island"],
      hours: "CURRENTLY CLOSED due to Mirage renovation",
      note: "Suspended indefinitely while The Mirage is converted to Hard Rock Hotel. Walk along the west sidewalk (4 min) or use the Spring Mountain Rd pedestrian bridge as alternatives."
    }
  ],

  pedestrianBridges: [
    {
      name: "Spring Mountain / Sands Ave Bridge",
      location: "Spring Mountain Rd / Sands Ave & Las Vegas Blvd",
      connects: ["wynn", "venetian", "treasure-island", "fashion-show"],
      type: "four-corner",
      description: "Four-corner overhead walkway with escalators and elevators at each corner. Connects the Wynn/Venetian side (east) to Fashion Show Mall and TI (west). Busier during convention season.",
      landmarks: "Look for the large pedestrian bridge signs at the intersection. The Fashion Show Mall's metallic 'cloud' canopy is a visible landmark on the west side."
    },
    {
      name: "Flamingo Road Bridge",
      location: "Flamingo Rd & Las Vegas Blvd",
      connects: ["caesars", "bellagio", "flamingo", "cromwell", "horseshoe"],
      type: "four-corner",
      description: "Four-corner overhead walkway at one of the Strip's busiest intersections. The Bellagio-side bridge offers an elevated view of the fountain show. Connects five properties across the intersection.",
      landmarks: "The Caesars Palace columns are on the northwest, Bellagio fountains on the southwest, The Cromwell on the northeast corner and Horseshoe to the southeast."
    },
    {
      name: "Harmon Ave Bridge",
      location: "Harmon Ave & Las Vegas Blvd",
      connects: ["cosmopolitan", "planet-hollywood"],
      type: "direct",
      description: "Direct pedestrian bridge from The Cosmopolitan (west side) to Planet Hollywood / Miracle Mile Shops (east side). Quick and straightforward crossing — no branching paths.",
      landmarks: "The Cosmopolitan's distinctive multi-story LED columns are on the west. The Miracle Mile Shops entrance is on the east."
    },
    {
      name: "Tropicana Ave Bridge",
      location: "Tropicana Ave & Las Vegas Blvd",
      connects: ["mgm-grand", "ny-ny", "excalibur", "tropicana-site"],
      type: "four-corner",
      description: "Four-corner overhead walkway at one of the Strip's busiest pedestrian intersections. Connects MGM Grand (east), NY-NY and Excalibur (west), and the former Tropicana site (east). Note: the Tropicana site is under construction for the A's stadium.",
      landmarks: "MGM Grand's gold lion statue is on the northeast, NY-NY's Statue of Liberty is on the northwest, and Excalibur's castle turrets are on the southwest."
    }
  ],

  tips: [
    "The Strip is 4.2 miles (6.8 km) from The STRAT at the north end to Mandalay Bay at the south end. Walking the entire length takes about 90 minutes without stopping.",
    "Use marked crossings and pedestrian bridges. Follow posted detours when construction blocks the sidewalk.",
    "Summer temperatures regularly exceed 110\u00B0F (43\u00B0C). Use indoor walkways and free trams to stay cool. Most casinos are aggressively air-conditioned and can provide relief.",
    "Stay hydrated. Carry water, especially May through September. Every hotel gift shop sells bottled water, though prices vary — drug stores on the Strip are cheaper.",
    "Wear comfortable walking shoes. Even 'short' trips involve a lot of walking through massive casino floors. A trip that looks like 5 minutes on a map can take 15 minutes door-to-door.",
    "The Monorail runs on the EAST side of the Strip. Stations are behind the hotels, not on Las Vegas Blvd itself. Budget 5-10 extra minutes to walk through each casino to reach a station.",
    "Free trams run on the WEST side of the Strip. The Mandalay Bay Tram (Mandalay Bay ↔ Excalibur) and Aria Express (Bellagio ↔ Park MGM) can save significant walking time.",
    "Casino floors are intentionally maze-like. Follow overhead signs to find exits and walkways to connected properties. When in doubt, ask a security guard for directions — they know every shortcut.",
    "The north end of the Strip (STRAT to Resorts World) has fewer connections and longer sidewalk walks between properties. Consider ride-share for this stretch.",
    "Peak pedestrian congestion is 6pm-11pm on weekends, especially around the Bellagio fountains and Flamingo Rd intersection. The Tropicana Ave bridge is another bottleneck.",
    "Distances on the Strip are deceptive. Resorts are enormous, and what looks close on a map can be a 20-minute walk when you factor in casino floor traversal, elevator waits, and bridge crossings.",
    "Pedestrian bridges have escalators and elevators on each corner. Elevators are essential for luggage, strollers, and accessibility. They can be slow during peak hours — escalators are usually faster.",
    "The best time to walk the Strip is early morning (before 10am) when temperatures are lower and crowds are minimal. Night walks are pleasant temperature-wise but very crowded.",
    "Many hotels have multiple entrances. If you're headed to a specific restaurant or show, check which entrance is closest — using the 'wrong' entrance can add 10+ minutes of walking through the casino.",
    "The Aria Express tram and Mandalay Bay tram are free and air-conditioned. They run frequently and are often faster than walking, especially in summer. Always check operating hours first.",
    "If you're staying at a hotel without direct indoor connections, consider which pedestrian bridge is closest.",
    "The LINQ Promenade (between Harrah's and Flamingo) is an open-air shopping and dining corridor with the High Roller observation wheel. It provides a shortcut between these properties without using Las Vegas Blvd.",
    "Ride-share pickup/drop-off locations vary by hotel and are often not at the main entrance. Check your hotel's ride-share zone before ordering. Most are in the parking garage or a side entrance."
  ]
};
