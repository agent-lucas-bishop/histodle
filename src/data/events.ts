export interface HistoricalEvent {
  id: number;
  name: string;
  year: number;
  century: string;
  continent: string;
  category: 'war' | 'science' | 'politics' | 'culture' | 'exploration' | 'disaster' | 'revolution';
  scale: 'individual' | 'group' | 'mass';
  significance: string;
  clues: string[];
  funFact: string;
  wikiUrl: string;
}

const events: HistoricalEvent[] = [
  {
    id: 1, name: "Fall of the Berlin Wall", year: 1989, century: "20th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "Symbolic end of the Cold War and reunification of Germany",
    clues: ["A barrier that divided a nation crumbled", "Crowds gathered with hammers and chisels", "Television broadcasts showed celebrations lasting days", "This event in a divided capital changed the map of Europe"],
    funFact: "The wall fell partly due to a bureaucratic error — a spokesman mistakenly announced border crossings were open 'immediately'.",
    wikiUrl: "https://en.wikipedia.org/wiki/Fall_of_the_Berlin_Wall"
  },
  {
    id: 2, name: "Moon Landing", year: 1969, century: "20th", continent: "North America",
    category: "science", scale: "group",
    significance: "First humans to walk on the Moon",
    clues: ["A giant leap witnessed by millions on television", "The crew traveled further than any human before", "A famous footprint was left in dust that has no wind", "Two men walked while one orbited above"],
    funFact: "Buzz Aldrin took communion on the lunar surface, making it the first religious ceremony on the Moon.",
    wikiUrl: "https://en.wikipedia.org/wiki/Apollo_11"
  },
  {
    id: 3, name: "Signing of the Magna Carta", year: 1215, century: "13th", continent: "Europe",
    category: "politics", scale: "group",
    significance: "Foundation of constitutional law and individual rights",
    clues: ["A king was forced to limit his own power", "Barons gathered in a meadow to witness history", "This document influenced constitutions centuries later", "Signed at Runnymede by a reluctant English monarch"],
    funFact: "King John likely didn't actually sign it — he sealed it with his royal seal, as was the custom.",
    wikiUrl: "https://en.wikipedia.org/wiki/Magna_Carta"
  },
  {
    id: 4, name: "Eruption of Mount Vesuvius", year: 79, century: "1st", continent: "Europe",
    category: "disaster", scale: "mass",
    significance: "Destroyed Pompeii and Herculaneum, preserving Roman life in ash",
    clues: ["An ancient city was frozen in time by nature's fury", "Pliny the Younger wrote an eyewitness account", "Thousands of plaster casts reveal the final moments of victims", "A mountain near Naples buried two Roman cities"],
    funFact: "The eruption released 100,000 times the thermal energy of the Hiroshima bombing.",
    wikiUrl: "https://en.wikipedia.org/wiki/Eruption_of_Mount_Vesuvius_in_79_AD"
  },
  {
    id: 5, name: "French Revolution", year: 1789, century: "18th", continent: "Europe",
    category: "revolution", scale: "mass",
    significance: "Overthrew the monarchy and established republican ideals",
    clues: ["Bread shortages fueled rage against the ruling class", "A famous prison was stormed by an angry mob", "The guillotine became a symbol of radical change", "Liberty, equality, and fraternity became a national motto"],
    funFact: "Marie Antoinette never actually said 'Let them eat cake' — the phrase predates her by decades.",
    wikiUrl: "https://en.wikipedia.org/wiki/French_Revolution"
  },
  {
    id: 6, name: "Discovery of Penicillin", year: 1928, century: "20th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "First antibiotic, saving millions of lives",
    clues: ["A scientist returned from vacation to find something unexpected", "Mold on a petri dish changed medicine forever", "This accidental discovery would save millions in World War II", "Alexander Fleming noticed bacteria dying around a fungus"],
    funFact: "Fleming was so messy in his lab that colleagues called it chaotic — but that messiness led to one of history's greatest discoveries.",
    wikiUrl: "https://en.wikipedia.org/wiki/Penicillin"
  },
  {
    id: 7, name: "Construction of the Great Wall of China", year: -221, century: "3rd BC", continent: "Asia",
    category: "politics", scale: "mass",
    significance: "Massive defensive fortification spanning thousands of miles",
    clues: ["Millions of laborers worked on this project over centuries", "It was built to keep nomadic invaders out", "Visible from high altitude, it stretches across mountains and deserts", "The first emperor of a unified dynasty ordered its construction"],
    funFact: "Contrary to popular belief, the Great Wall is not visible from space with the naked eye.",
    wikiUrl: "https://en.wikipedia.org/wiki/Great_Wall_of_China"
  },
  {
    id: 8, name: "Assassination of Julius Caesar", year: -44, century: "1st BC", continent: "Europe",
    category: "politics", scale: "group",
    significance: "Triggered the end of the Roman Republic",
    clues: ["A leader was betrayed by those closest to him", "It happened on a date that became synonymous with betrayal", "Shakespeare immortalized the famous last words", "Senators used daggers on the Ides of March"],
    funFact: "Caesar was stabbed 23 times, but a physician later determined only one wound was fatal.",
    wikiUrl: "https://en.wikipedia.org/wiki/Assassination_of_Julius_Caesar"
  },
  {
    id: 9, name: "Invention of the Printing Press", year: 1440, century: "15th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Revolutionized information spread and enabled the Renaissance",
    clues: ["Knowledge became accessible to the masses for the first time", "A goldsmith in Mainz changed communication forever", "The first major book produced was a religious text", "Movable type made books affordable and widespread"],
    funFact: "Gutenberg went bankrupt and lost his printing press to his investor Johann Fust before seeing its success.",
    wikiUrl: "https://en.wikipedia.org/wiki/Printing_press"
  },
  {
    id: 10, name: "Sinking of the Titanic", year: 1912, century: "20th", continent: "North America",
    category: "disaster", scale: "mass",
    significance: "Maritime disaster that changed safety regulations forever",
    clues: ["It was called unsinkable before its maiden voyage", "An iceberg in the North Atlantic sealed its fate", "Over 1,500 people perished in freezing waters", "The 'ship of dreams' broke in two before sinking"],
    funFact: "The ship's band famously continued playing music as the ship sank to keep passengers calm.",
    wikiUrl: "https://en.wikipedia.org/wiki/Sinking_of_the_Titanic"
  },
  {
    id: 11, name: "Declaration of Independence", year: 1776, century: "18th", continent: "North America",
    category: "politics", scale: "group",
    significance: "Established the United States as an independent nation",
    clues: ["A document declared that all men are created equal", "It was drafted primarily by a future president", "Philadelphia was the birthplace of a new nation", "Fifty-six delegates signed it, risking execution for treason"],
    funFact: "John Adams believed Independence Day should be celebrated on July 2nd, the day Congress voted for independence.",
    wikiUrl: "https://en.wikipedia.org/wiki/United_States_Declaration_of_Independence"
  },
  {
    id: 12, name: "Black Death Reaches Europe", year: 1347, century: "14th", continent: "Europe",
    category: "disaster", scale: "mass",
    significance: "Killed 30-60% of Europe's population",
    clues: ["Rats and fleas spread terror across an entire continent", "Doctors wore bird-like masks filled with herbs", "Entire villages were wiped out in weeks", "This plague killed up to 200 million people worldwide"],
    funFact: "The nursery rhyme 'Ring Around the Rosie' is popularly (though debatedly) linked to plague symptoms.",
    wikiUrl: "https://en.wikipedia.org/wiki/Black_Death"
  },
  {
    id: 13, name: "First Flight by the Wright Brothers", year: 1903, century: "20th", continent: "North America",
    category: "science", scale: "group",
    significance: "First powered, controlled airplane flight",
    clues: ["Two brothers from Ohio achieved the impossible", "The flight lasted only 12 seconds", "Kitty Hawk, North Carolina became aviation's birthplace", "A bicycle shop provided the skills to build wings"],
    funFact: "Only five people witnessed the first flight — it was barely covered by newspapers at the time.",
    wikiUrl: "https://en.wikipedia.org/wiki/Wright_brothers"
  },
  {
    id: 14, name: "Discovery of the Americas by Columbus", year: 1492, century: "15th", continent: "North America",
    category: "exploration", scale: "group",
    significance: "Initiated European colonization of the Americas",
    clues: ["A navigator sailed west hoping to reach the East", "Three ships crossed the Atlantic on a royal commission", "The Bahamas were the first landfall of an epic voyage", "He died believing he'd reached Asia"],
    funFact: "Columbus made four voyages to the Americas but never set foot on mainland North America.",
    wikiUrl: "https://en.wikipedia.org/wiki/Voyages_of_Christopher_Columbus"
  },
  {
    id: 15, name: "Abolition of Slavery in the British Empire", year: 1833, century: "19th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "Freed 800,000 enslaved people across the British Empire",
    clues: ["Parliament voted to end a centuries-old institution", "Abolitionists campaigned for decades to achieve this", "Sugar plantations in the Caribbean were most affected", "William Wilberforce saw his life's work completed just days before his death"],
    funFact: "The British government paid £20 million (40% of its budget) to compensate slave owners — the loan wasn't fully repaid until 2015.",
    wikiUrl: "https://en.wikipedia.org/wiki/Slavery_Abolition_Act_1833"
  },
  {
    id: 16, name: "Battle of Thermopylae", year: -480, century: "5th BC", continent: "Europe",
    category: "war", scale: "group",
    significance: "300 Spartans' last stand against the Persian Empire",
    clues: ["A small force held a narrow pass against overwhelming odds", "A traitor revealed a mountain path to the enemy", "Warriors were told the enemy's arrows would block out the sun", "King Leonidas led 300 elite soldiers to their death"],
    funFact: "The famous '300' were actually accompanied by about 7,000 other Greek soldiers initially.",
    wikiUrl: "https://en.wikipedia.org/wiki/Battle_of_Thermopylae"
  },
  {
    id: 17, name: "Russian Revolution", year: 1917, century: "20th", continent: "Europe",
    category: "revolution", scale: "mass",
    significance: "Overthrew the Tsar and established the Soviet Union",
    clues: ["Workers and soldiers united against an autocratic ruler", "A royal family was imprisoned and later executed", "The October uprising brought communism to power", "Lenin arrived in a sealed train to lead the uprising"],
    funFact: "The October Revolution actually took place in November by the Western calendar — Russia was still using the Julian calendar.",
    wikiUrl: "https://en.wikipedia.org/wiki/Russian_Revolution"
  },
  {
    id: 18, name: "Construction of the Panama Canal", year: 1914, century: "20th", continent: "South America",
    category: "science", scale: "mass",
    significance: "Connected the Atlantic and Pacific Oceans",
    clues: ["A waterway was carved through a narrow strip of land", "Thousands of workers died from disease during construction", "France tried and failed before another nation succeeded", "Ships no longer needed to sail around South America"],
    funFact: "Due to the S-shape of the isthmus, the Atlantic entrance is actually west of the Pacific entrance.",
    wikiUrl: "https://en.wikipedia.org/wiki/Panama_Canal"
  },
  {
    id: 19, name: "Discovery of DNA Structure", year: 1953, century: "20th", continent: "Europe",
    category: "science", scale: "group",
    significance: "Revealed the double helix structure of DNA",
    clues: ["Two scientists in Cambridge solved the secret of life", "A crucial X-ray photograph provided the key evidence", "The structure resembled a twisted ladder", "Watson and Crick announced they'd found 'the secret of life' in a pub"],
    funFact: "Rosalind Franklin's X-ray crystallography was crucial but she received no Nobel Prize — she died before it was awarded.",
    wikiUrl: "https://en.wikipedia.org/wiki/Molecular_structure_of_nucleic_acids"
  },
  {
    id: 20, name: "Atomic Bombing of Hiroshima", year: 1945, century: "20th", continent: "Asia",
    category: "war", scale: "mass",
    significance: "First use of nuclear weapons in warfare",
    clues: ["A single bomb destroyed an entire city in seconds", "A mushroom cloud rose 40,000 feet into the sky", "Shadows of people were burned into walls and sidewalks", "The Enola Gay dropped 'Little Boy' on a Japanese city"],
    funFact: "A man named Tsutomu Yamaguchi survived both atomic bombings — he was in Hiroshima for work and returned home to Nagasaki.",
    wikiUrl: "https://en.wikipedia.org/wiki/Atomic_bombings_of_Hiroshima_and_Nagasaki"
  },
  {
    id: 21, name: "Coronation of Charlemagne", year: 800, century: "9th", continent: "Europe",
    category: "politics", scale: "individual",
    significance: "Founded the Holy Roman Empire",
    clues: ["A warrior king was crowned by the Pope on Christmas Day", "He united much of Western Europe under one rule", "His empire laid the foundation for modern France and Germany", "He was called the 'Father of Europe'"],
    funFact: "Charlemagne could read but reportedly struggled to write, despite promoting literacy across his empire.",
    wikiUrl: "https://en.wikipedia.org/wiki/Charlemagne"
  },
  {
    id: 22, name: "Fall of Constantinople", year: 1453, century: "15th", continent: "Europe",
    category: "war", scale: "mass",
    significance: "End of the Byzantine Empire and the Middle Ages",
    clues: ["Massive cannons breached walls that had stood for a thousand years", "The last Roman emperor died fighting on the walls", "A city at the crossroads of two continents changed hands", "Ottoman Sultan Mehmed II captured the jewel of Christendom"],
    funFact: "The Ottomans transported 70 ships overland on greased logs to bypass the chain blocking the harbor.",
    wikiUrl: "https://en.wikipedia.org/wiki/Fall_of_Constantinople"
  },
  {
    id: 23, name: "Invention of the Telephone", year: 1876, century: "19th", continent: "North America",
    category: "science", scale: "individual",
    significance: "Revolutionized long-distance communication",
    clues: ["A device transmitted the human voice through wires for the first time", "The first words spoken were a call for help to an assistant", "'Mr. Watson, come here — I want to see you'", "Alexander Graham Bell filed his patent just hours before a rival"],
    funFact: "Elisha Gray filed his telephone patent caveat on the same day as Bell — just a few hours later.",
    wikiUrl: "https://en.wikipedia.org/wiki/Telephone"
  },
  {
    id: 24, name: "Rwandan Genocide", year: 1994, century: "20th", continent: "Africa",
    category: "war", scale: "mass",
    significance: "800,000 people killed in 100 days",
    clues: ["Ethnic tensions erupted into mass violence in Central Africa", "Radio broadcasts incited neighbor to turn against neighbor", "The international community largely failed to intervene", "Approximately 800,000 people were killed in just 100 days"],
    funFact: "Canadian General Roméo Dallaire, the UN force commander, begged for reinforcements but was denied — his experience haunted him for life.",
    wikiUrl: "https://en.wikipedia.org/wiki/Rwandan_genocide"
  },
  {
    id: 25, name: "Invention of the World Wide Web", year: 1989, century: "20th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Created the information system that transformed modern life",
    clues: ["A scientist at a physics lab proposed a new way to share information", "Hyperlinks connected documents across the globe", "It was invented at CERN, not by the military", "Tim Berners-Lee gave his invention away for free"],
    funFact: "The first website ever created is still online at info.cern.ch.",
    wikiUrl: "https://en.wikipedia.org/wiki/World_Wide_Web"
  },
  {
    id: 26, name: "Haitian Revolution", year: 1791, century: "18th", continent: "North America",
    category: "revolution", scale: "mass",
    significance: "Only successful slave revolt leading to an independent nation",
    clues: ["Enslaved people rose up against their colonial masters", "Voodoo ceremonies helped spark the initial uprising", "A Caribbean island became the first free Black republic", "Toussaint Louverture led the fight for freedom"],
    funFact: "Haiti's independence in 1804 made it the first nation founded by formerly enslaved people.",
    wikiUrl: "https://en.wikipedia.org/wiki/Haitian_Revolution"
  },
  {
    id: 27, name: "Building of the Pyramids of Giza", year: -2560, century: "26th BC", continent: "Africa",
    category: "culture", scale: "mass",
    significance: "One of the Seven Wonders of the Ancient World",
    clues: ["Massive stone structures rose from the desert sands", "Workers moved 2.3 million blocks, each weighing tons", "They were tombs for rulers who believed in the afterlife", "These monuments near Cairo are the oldest of the ancient wonders"],
    funFact: "The pyramids were originally covered in white limestone that gleamed in the sun — they would have been visible from miles away.",
    wikiUrl: "https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza"
  },
  {
    id: 28, name: "Galileo's Trial by the Inquisition", year: 1633, century: "17th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Clash between science and religious authority",
    clues: ["A scientist was forced to deny what he knew to be true", "His telescope revealed truths the Church couldn't accept", "He was placed under house arrest for the rest of his life", "He allegedly whispered 'And yet it moves' after his recantation"],
    funFact: "The Catholic Church didn't formally acknowledge Galileo was right until 1992 — 359 years later.",
    wikiUrl: "https://en.wikipedia.org/wiki/Galileo_affair"
  },
  {
    id: 29, name: "Nelson Mandela Released from Prison", year: 1990, century: "20th", continent: "Africa",
    category: "politics", scale: "individual",
    significance: "Marked the beginning of the end of apartheid",
    clues: ["A political prisoner walked free after 27 years", "His release was broadcast live to a watching world", "He would go on to become his country's first Black president", "Robben Island could not contain this leader's spirit"],
    funFact: "Mandela's prison number (46664) became the name of his AIDS awareness campaign and concert series.",
    wikiUrl: "https://en.wikipedia.org/wiki/Nelson_Mandela"
  },
  {
    id: 30, name: "Mongol Conquest of Baghdad", year: 1258, century: "13th", continent: "Asia",
    category: "war", scale: "mass",
    significance: "Destroyed the Abbasid Caliphate and the House of Wisdom",
    clues: ["A great center of learning was reduced to ruins", "The Tigris River supposedly ran black with ink from destroyed books", "Hulagu Khan's army massacred hundreds of thousands", "The jewel of the Islamic Golden Age fell to horsemen from the steppes"],
    funFact: "The Mongols reportedly used the Caliph's treasures to build a bridge and made him watch his city burn.",
    wikiUrl: "https://en.wikipedia.org/wiki/Siege_of_Baghdad_(1258)"
  },
  {
    id: 31, name: "First Circumnavigation of the Globe", year: 1522, century: "16th", continent: "Europe",
    category: "exploration", scale: "group",
    significance: "Proved the Earth was round and vast",
    clues: ["A fleet set out to find a western route to the Spice Islands", "The expedition's leader was killed in the Philippines", "Only 18 of the original 270 crew members survived", "Magellan's crew completed the journey he started"],
    funFact: "Magellan's slave Enrique, who was from Southeast Asia, may have been the first person to truly circumnavigate the globe.",
    wikiUrl: "https://en.wikipedia.org/wiki/Magellan_expedition"
  },
  {
    id: 32, name: "Women's Suffrage in New Zealand", year: 1893, century: "19th", continent: "Oceania",
    category: "politics", scale: "mass",
    significance: "First country to grant women the right to vote",
    clues: ["A petition with nearly 32,000 signatures helped change the law", "Kate Sheppard led the campaign for equality", "A Pacific island nation led the world in democratic rights", "Women voted for the first time in a national election in this country"],
    funFact: "The petition was so long it was rolled out dramatically on the floor of Parliament to impress lawmakers.",
    wikiUrl: "https://en.wikipedia.org/wiki/Women%27s_suffrage_in_New_Zealand"
  },
  {
    id: 33, name: "Boston Tea Party", year: 1773, century: "18th", continent: "North America",
    category: "revolution", scale: "group",
    significance: "Key act of defiance leading to the American Revolution",
    clues: ["Colonists disguised themselves as Native Americans", "342 chests of goods were dumped into a harbor", "The protest was against taxation without representation", "A beverage became the symbol of American rebellion"],
    funFact: "The term 'Boston Tea Party' wasn't used until 1834 — participants simply called it 'the destruction of the tea.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Boston_Tea_Party"
  },
  {
    id: 34, name: "Treaty of Westphalia", year: 1648, century: "17th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "Established the modern concept of national sovereignty",
    clues: ["A series of treaties ended decades of religious warfare", "The modern nation-state system was born from these agreements", "Catholic and Protestant powers finally made peace", "Thirty years of devastating conflict in Central Europe came to an end"],
    funFact: "The negotiations took five years and involved 109 delegations — it was the largest diplomatic congress in European history at that time.",
    wikiUrl: "https://en.wikipedia.org/wiki/Peace_of_Westphalia"
  },
  {
    id: 35, name: "Chernobyl Nuclear Disaster", year: 1986, century: "20th", continent: "Europe",
    category: "disaster", scale: "mass",
    significance: "Worst nuclear power plant accident in history",
    clues: ["A safety test went catastrophically wrong", "An invisible cloud spread across Europe", "A city of 50,000 was evacuated and never repopulated", "Reactor Number 4 exploded in Soviet Ukraine"],
    funFact: "The 'Elephant's Foot' — a mass of molten radioactive material in the basement — was so lethal that 5 minutes of exposure was fatal.",
    wikiUrl: "https://en.wikipedia.org/wiki/Chernobyl_disaster"
  },
  {
    id: 36, name: "Rosetta Stone Discovery", year: 1799, century: "18th", continent: "Africa",
    category: "science", scale: "individual",
    significance: "Key to deciphering Egyptian hieroglyphics",
    clues: ["A soldier found a carved slab while digging fortifications", "The same text appeared in three different scripts", "It unlocked a language that had been dead for centuries", "Napoleon's campaign in Egypt yielded this archaeological treasure"],
    funFact: "The stone was found by a French soldier but ended up in British hands after Napoleon's defeat — it's been in the British Museum since 1802.",
    wikiUrl: "https://en.wikipedia.org/wiki/Rosetta_Stone"
  },
  {
    id: 37, name: "Indian Independence", year: 1947, century: "20th", continent: "Asia",
    category: "politics", scale: "mass",
    significance: "End of British colonial rule in India",
    clues: ["Nonviolent resistance wore down a colonial empire", "The stroke of midnight marked a new nation's birth", "Partition created two countries and massive displacement", "Gandhi's philosophy of civil disobedience triumphed"],
    funFact: "The border between India and Pakistan was drawn by a British lawyer who had never been to Asia and had only 5 weeks to do it.",
    wikiUrl: "https://en.wikipedia.org/wiki/Indian_independence_movement"
  },
  {
    id: 38, name: "Execution of Socrates", year: -399, century: "4th BC", continent: "Europe",
    category: "culture", scale: "individual",
    significance: "Foundational moment in Western philosophy",
    clues: ["A philosopher chose death over exile", "He was accused of corrupting the youth of Athens", "He drank poison hemlock while surrounded by his students", "His student Plato immortalized his final hours"],
    funFact: "Socrates never wrote anything down — everything we know about him comes from his students, primarily Plato.",
    wikiUrl: "https://en.wikipedia.org/wiki/Trial_of_Socrates"
  },
  {
    id: 39, name: "Opening of the Suez Canal", year: 1869, century: "19th", continent: "Africa",
    category: "science", scale: "mass",
    significance: "Connected the Mediterranean and Red Seas",
    clues: ["A waterway eliminated the need to sail around an entire continent", "French engineers led the decade-long construction", "Verdi was commissioned to write an opera for the celebration", "It connected two seas and shortened the route to Asia dramatically"],
    funFact: "Verdi's opera Aida, often associated with the canal's opening, was actually performed two years later.",
    wikiUrl: "https://en.wikipedia.org/wiki/Suez_Canal"
  },
  {
    id: 40, name: "Viking Discovery of North America", year: 1000, century: "11th", continent: "North America",
    category: "exploration", scale: "group",
    significance: "Europeans reached America 500 years before Columbus",
    clues: ["Norse sagas told of a land of wild grapes", "Archaeological evidence was found in Newfoundland", "A son followed his father's path across the Atlantic", "Leif Erikson established a settlement called Vinland"],
    funFact: "The L'Anse aux Meadows site in Newfoundland is the only confirmed Norse settlement in North America.",
    wikiUrl: "https://en.wikipedia.org/wiki/Norse_colonization_of_North_America"
  },
  {
    id: 41, name: "Publication of Darwin's Origin of Species", year: 1859, century: "19th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Introduced the theory of evolution by natural selection",
    clues: ["A naturalist's voyage on a ship led to a revolutionary idea", "Finches on remote islands provided crucial evidence", "The book sold out on its first day of publication", "It proposed that species change over time through natural selection"],
    funFact: "Darwin sat on his theory for 20 years, only publishing when Alfred Russel Wallace independently came up with the same idea.",
    wikiUrl: "https://en.wikipedia.org/wiki/On_the_Origin_of_Species"
  },
  {
    id: 42, name: "Great Fire of London", year: 1666, century: "17th", continent: "Europe",
    category: "disaster", scale: "mass",
    significance: "Destroyed medieval London and led to modern fire safety",
    clues: ["A bakery on Pudding Lane started a conflagration", "The fire burned for four days and destroyed 13,000 houses", "Only six deaths were officially recorded despite the devastation", "Christopher Wren redesigned the city's most famous cathedral afterward"],
    funFact: "Samuel Pepys buried his wine and Parmesan cheese in his garden to save them from the fire.",
    wikiUrl: "https://en.wikipedia.org/wiki/Great_Fire_of_London"
  },
  {
    id: 43, name: "Meiji Restoration", year: 1868, century: "19th", continent: "Asia",
    category: "revolution", scale: "mass",
    significance: "Transformed Japan from feudal to modern industrial power",
    clues: ["A feudal island nation rapidly modernized", "Samurai gave way to a conscript army", "Western technology and institutions were adopted wholesale", "Imperial rule was restored after centuries of military government in Japan"],
    funFact: "Japan went from feudalism to a major world power in just 40 years — an unprecedented transformation.",
    wikiUrl: "https://en.wikipedia.org/wiki/Meiji_Restoration"
  },
  {
    id: 44, name: "Trial of Galileo", year: 1633, century: "17th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Landmark conflict between science and religion",
    clues: ["A scientist was put on trial for supporting a controversial model of the cosmos", "The heliocentric model was declared heretical", "He spent his remaining years under house arrest", "His telescope had revealed moons orbiting Jupiter"],
    funFact: "Pope John Paul II officially declared in 1992 that the Church was wrong to condemn Galileo.",
    wikiUrl: "https://en.wikipedia.org/wiki/Galileo_affair"
  },
  {
    id: 45, name: "Scramble for Africa", year: 1884, century: "19th", continent: "Africa",
    category: "politics", scale: "mass",
    significance: "European powers divided and colonized Africa",
    clues: ["European powers drew borders on a map of a continent they barely knew", "A conference in Berlin decided the fate of millions", "Only two African nations remained independent", "King Leopold II's personal colony became synonymous with brutality"],
    funFact: "No African leaders were invited to the Berlin Conference that divided their continent.",
    wikiUrl: "https://en.wikipedia.org/wiki/Scramble_for_Africa"
  },
  {
    id: 46, name: "September 11 Attacks", year: 2001, century: "21st", continent: "North America",
    category: "war", scale: "mass",
    significance: "Deadliest terrorist attack in history, reshaped global security",
    clues: ["The world watched in horror as landmarks were destroyed on live television", "Nearly 3,000 people died in a coordinated attack", "First responders became heroes in the rubble", "Two towers fell in New York City on a clear September morning"],
    funFact: "The Statue of Liberty was closed to visitors for security reasons and didn't fully reopen until 2009.",
    wikiUrl: "https://en.wikipedia.org/wiki/September_11_attacks"
  },
  {
    id: 47, name: "Gutenberg Bible Printed", year: 1455, century: "15th", continent: "Europe",
    category: "culture", scale: "individual",
    significance: "First major book printed with movable type",
    clues: ["The first mass-produced book was a sacred text", "Only about 180 copies were made, and 49 survive today", "Each page was decorated by hand after printing", "A goldsmith in Mainz produced the Western world's first printed book"],
    funFact: "A complete Gutenberg Bible sold at auction in 1987 for $5.4 million — making it one of the most valuable books ever sold.",
    wikiUrl: "https://en.wikipedia.org/wiki/Gutenberg_Bible"
  },
  {
    id: 48, name: "Boxer Rebellion", year: 1900, century: "20th", continent: "Asia",
    category: "revolution", scale: "mass",
    significance: "Anti-foreign uprising in China crushed by international forces",
    clues: ["Martial artists believed they were immune to bullets", "Foreign legations were besieged for 55 days", "Eight nations sent troops to suppress the uprising", "The Empress Dowager secretly supported the rebels against foreign powers in China"],
    funFact: "The 'Boxers' got their Western name from their martial arts training — their Chinese name meant 'Righteous and Harmonious Fists.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Boxer_Rebellion"
  },
  {
    id: 49, name: "Spanish Flu Pandemic", year: 1918, century: "20th", continent: "North America",
    category: "disaster", scale: "mass",
    significance: "Killed 50-100 million people worldwide",
    clues: ["More people died from this than from the war that preceded it", "Healthy young adults were strangely the most vulnerable", "Wartime censorship hid the outbreak's true scale", "It infected a third of the world's population in 1918-1919"],
    funFact: "It's called 'Spanish' flu not because it originated in Spain, but because Spain (neutral in WWI) freely reported on it while other nations censored coverage.",
    wikiUrl: "https://en.wikipedia.org/wiki/Spanish_flu"
  },
  {
    id: 50, name: "Storming of the Bastille", year: 1789, century: "18th", continent: "Europe",
    category: "revolution", scale: "mass",
    significance: "Symbolic start of the French Revolution",
    clues: ["A mob attacked a fortress-prison seeking weapons", "Only seven prisoners were freed, but the symbolism was enormous", "The fortress was completely demolished within months", "July 14th became a national holiday in France"],
    funFact: "The seven prisoners freed included four forgers, two mentally ill men, and a nobleman imprisoned at his family's request.",
    wikiUrl: "https://en.wikipedia.org/wiki/Storming_of_the_Bastille"
  },
  {
    id: 51, name: "Completion of the Transcontinental Railroad", year: 1869, century: "19th", continent: "North America",
    category: "science", scale: "mass",
    significance: "Connected the east and west coasts of the United States by rail",
    clues: ["A golden spike was driven to mark the meeting of two lines", "Chinese and Irish immigrants provided most of the labor", "The journey from coast to coast was reduced from months to days", "Two railroad companies met at Promontory Summit, Utah"],
    funFact: "The golden spike was too soft to actually be hammered — it was placed by hand after the ceremonial tap.",
    wikiUrl: "https://en.wikipedia.org/wiki/Transcontinental_railroad"
  },
  {
    id: 52, name: "Zulu Victory at Isandlwana", year: 1879, century: "19th", continent: "Africa",
    category: "war", scale: "mass",
    significance: "Worst British military defeat against an indigenous force",
    clues: ["An African army defeated a European colonial force against all odds", "Spears and shields overcame rifles and artillery", "The British camp was overrun in just a few hours", "20,000 Zulu warriors overwhelmed 1,800 British soldiers in South Africa"],
    funFact: "A solar eclipse occurred during the battle, which the Zulu interpreted as a sign of victory.",
    wikiUrl: "https://en.wikipedia.org/wiki/Battle_of_Isandlwana"
  },
  {
    id: 53, name: "Einstein Publishes Theory of Relativity", year: 1905, century: "20th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Revolutionized understanding of space, time, and energy",
    clues: ["A patent clerk published four groundbreaking papers in one year", "E=mc² became the world's most famous equation", "Time itself was shown to be relative, not absolute", "His 'miracle year' papers changed physics forever"],
    funFact: "Einstein was working as a patent clerk because no university would hire him — his professors considered him lazy.",
    wikiUrl: "https://en.wikipedia.org/wiki/Annus_Mirabilis_papers"
  },
  {
    id: 54, name: "Partition of India", year: 1947, century: "20th", continent: "Asia",
    category: "politics", scale: "mass",
    significance: "Created India and Pakistan, causing massive displacement",
    clues: ["A subcontinent was divided along religious lines", "Up to 2 million people died in the resulting violence", "15 million people were displaced in one of history's largest migrations", "The Radcliffe Line split communities, families, and a nation in two"],
    funFact: "Cyril Radcliffe, who drew the border, had never been to India before and completed the task in just 5 weeks.",
    wikiUrl: "https://en.wikipedia.org/wiki/Partition_of_India"
  },
  {
    id: 55, name: "Invention of the Steam Engine", year: 1769, century: "18th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Powered the Industrial Revolution",
    clues: ["A machine harnessed the power of boiling water", "Mines were the first to benefit from this invention", "James Watt improved an earlier design to make it practical", "This invention powered factories, trains, and ships"],
    funFact: "The unit of power 'watt' is named after James Watt, and 'horsepower' was a term he coined to market his engines.",
    wikiUrl: "https://en.wikipedia.org/wiki/Steam_engine"
  },
  {
    id: 56, name: "Signing of the Treaty of Versailles", year: 1919, century: "20th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "Ended World War I but planted seeds for World War II",
    clues: ["A peace treaty imposed harsh terms on the losers", "The ceremony took place in a famous hall of mirrors", "Reparations crippled a nation's economy", "This treaty ending the Great War was signed in a French palace"],
    funFact: "The treaty was signed in the same Hall of Mirrors where the German Empire had been proclaimed in 1871 — deliberate French revenge.",
    wikiUrl: "https://en.wikipedia.org/wiki/Treaty_of_Versailles"
  },
  {
    id: 57, name: "Cleopatra's Death", year: -30, century: "1st BC", continent: "Africa",
    category: "politics", scale: "individual",
    significance: "End of the Ptolemaic Kingdom and ancient Egypt",
    clues: ["A queen chose death over becoming a trophy for Rome", "Legend says a poisonous snake was smuggled in a basket of figs", "Her death ended a dynasty that had ruled for nearly 300 years", "The last pharaoh of Egypt died rather than submit to Octavian"],
    funFact: "Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid.",
    wikiUrl: "https://en.wikipedia.org/wiki/Cleopatra"
  },
  {
    id: 58, name: "Lewis and Clark Expedition", year: 1804, century: "19th", continent: "North America",
    category: "exploration", scale: "group",
    significance: "First American overland expedition to the Pacific coast",
    clues: ["Two captains led a 'Corps of Discovery' into uncharted territory", "A Shoshone woman was their essential guide and interpreter", "They followed rivers and crossed mountains for over two years", "President Jefferson commissioned this journey to explore the Louisiana Purchase"],
    funFact: "Only one member of the expedition died — Sergeant Charles Floyd, likely from a ruptured appendix.",
    wikiUrl: "https://en.wikipedia.org/wiki/Lewis_and_Clark_Expedition"
  },
  {
    id: 59, name: "Founding of the United Nations", year: 1945, century: "20th", continent: "North America",
    category: "politics", scale: "mass",
    significance: "International organization for peace and cooperation",
    clues: ["Representatives from 50 nations gathered in San Francisco", "The organization replaced a failed predecessor from after WWI", "Its charter declared faith in fundamental human rights", "Created to prevent another world war, it's headquartered in New York"],
    funFact: "John D. Rockefeller Jr. donated the land in Manhattan where the UN headquarters stands.",
    wikiUrl: "https://en.wikipedia.org/wiki/United_Nations"
  },
  {
    id: 60, name: "Krakatoa Eruption", year: 1883, century: "19th", continent: "Asia",
    category: "disaster", scale: "mass",
    significance: "One of the most powerful volcanic eruptions in recorded history",
    clues: ["The explosion was heard 3,000 miles away", "Tsunamis killed over 36,000 people", "Global temperatures dropped and sunsets turned red worldwide", "An island in Indonesia literally blew itself apart"],
    funFact: "The sound of the eruption is considered the loudest sound in modern history — it circled the globe four times.",
    wikiUrl: "https://en.wikipedia.org/wiki/1883_eruption_of_Krakatoa"
  },
  {
    id: 61, name: "Martin Luther's 95 Theses", year: 1517, century: "16th", continent: "Europe",
    category: "culture", scale: "individual",
    significance: "Sparked the Protestant Reformation",
    clues: ["A monk challenged the Church's practice of selling forgiveness", "He nailed a document to a church door in Wittenberg", "His writings spread rapidly thanks to the printing press", "His protest split Christianity and changed European politics forever"],
    funFact: "Luther reportedly composed some of his best theological insights while sitting on the toilet.",
    wikiUrl: "https://en.wikipedia.org/wiki/Ninety-five_Theses"
  },
  {
    id: 62, name: "D-Day Normandy Invasion", year: 1944, century: "20th", continent: "Europe",
    category: "war", scale: "mass",
    significance: "Largest amphibious invasion in history, turning point of WWII",
    clues: ["Over 150,000 troops crossed the English Channel in one day", "Five beaches were given code names: Utah, Omaha, Gold, Juno, Sword", "Elaborate deception operations fooled the enemy about the landing site", "June 6th, 1944 began the liberation of Western Europe"],
    funFact: "The invasion was delayed by one day due to bad weather — Eisenhower had a letter ready accepting blame if it failed.",
    wikiUrl: "https://en.wikipedia.org/wiki/Normandy_landings"
  },
  {
    id: 63, name: "Abolition of Slavery in the United States", year: 1865, century: "19th", continent: "North America",
    category: "politics", scale: "mass",
    significance: "13th Amendment ended slavery in the United States",
    clues: ["A constitutional amendment ended an institution that divided a nation", "It followed a devastating civil war that cost 600,000 lives", "The Emancipation Proclamation had been a wartime measure", "The 13th Amendment permanently freed 4 million enslaved Americans"],
    funFact: "Mississippi didn't officially ratify the 13th Amendment until 2013 — 148 years late.",
    wikiUrl: "https://en.wikipedia.org/wiki/Thirteenth_Amendment_to_the_United_States_Constitution"
  },
  {
    id: 64, name: "Marco Polo Reaches China", year: 1275, century: "13th", continent: "Asia",
    category: "exploration", scale: "individual",
    significance: "Connected European knowledge with the Far East",
    clues: ["A Venetian merchant traveled the Silk Road to the court of the Great Khan", "His descriptions of paper money and coal amazed Europeans", "He spent 17 years in the service of Kublai Khan", "His book 'The Travels' was called 'The Million' for its unbelievable claims"],
    funFact: "On his deathbed, when asked to recant his 'exaggerations,' Marco Polo reportedly said 'I did not tell half of what I saw.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Marco_Polo"
  },
  {
    id: 65, name: "Invention of Vaccination", year: 1796, century: "18th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "First successful vaccine, against smallpox",
    clues: ["A country doctor noticed milkmaids never got a deadly disease", "He deliberately infected a boy with material from a cowpox sore", "His discovery would eventually eradicate one of history's worst killers", "Edward Jenner's experiment created the field of immunology"],
    funFact: "The word 'vaccine' comes from 'vacca,' the Latin word for cow — because of the cowpox connection.",
    wikiUrl: "https://en.wikipedia.org/wiki/Smallpox_vaccine"
  },
  {
    id: 66, name: "Assassination of Archduke Franz Ferdinand", year: 1914, century: "20th", continent: "Europe",
    category: "war", scale: "individual",
    significance: "Triggered World War I",
    clues: ["A wrong turn by a driver led to a world-changing encounter", "A 19-year-old assassin succeeded where others had failed earlier that day", "This single act triggered a chain of alliances that engulfed the world", "A shot in Sarajevo started the Great War"],
    funFact: "The assassin, Gavrilo Princip, only got his chance because the Archduke's driver took a wrong turn and stalled the car.",
    wikiUrl: "https://en.wikipedia.org/wiki/Assassination_of_Archduke_Franz_Ferdinand"
  },
  {
    id: 67, name: "Mansa Musa's Pilgrimage to Mecca", year: 1324, century: "14th", continent: "Africa",
    category: "culture", scale: "group",
    significance: "Displayed the wealth of the Mali Empire to the world",
    clues: ["A king's journey crashed the gold market in every city he visited", "He traveled with 60,000 attendants and 12,000 slaves carrying gold", "His generosity caused inflation that lasted for a decade in Egypt", "The richest person in history made a pilgrimage from West Africa"],
    funFact: "Mansa Musa's net worth has been estimated at $400 billion in today's dollars — making him likely the richest person ever.",
    wikiUrl: "https://en.wikipedia.org/wiki/Mansa_Musa"
  },
  {
    id: 68, name: "Cuban Missile Crisis", year: 1962, century: "20th", continent: "North America",
    category: "war", scale: "group",
    significance: "Closest the world came to nuclear war",
    clues: ["The world held its breath for 13 days", "Spy planes photographed evidence of a deadly threat", "Secret negotiations between two superpowers prevented catastrophe", "Soviet missiles in Cuba brought the world to the brink of nuclear war"],
    funFact: "A Soviet submarine officer named Vasili Arkhipov single-handedly prevented a nuclear torpedo launch — potentially saving the world.",
    wikiUrl: "https://en.wikipedia.org/wiki/Cuban_Missile_Crisis"
  },
  {
    id: 69, name: "Completion of the Colosseum", year: 80, century: "1st", continent: "Europe",
    category: "culture", scale: "mass",
    significance: "Largest amphitheater ever built, icon of Roman engineering",
    clues: ["An emperor inaugurated this arena with 100 days of games", "It could seat 50,000 spectators and had a retractable awning", "Gladiators, animals, and even naval battles entertained the masses", "This iconic oval structure still stands in the heart of Rome"],
    funFact: "The opening games lasted 100 days and reportedly involved the killing of over 9,000 animals.",
    wikiUrl: "https://en.wikipedia.org/wiki/Colosseum"
  },
  {
    id: 70, name: "Taiping Rebellion", year: 1850, century: "19th", continent: "Asia",
    category: "war", scale: "mass",
    significance: "Deadliest civil war in history with 20-30 million deaths",
    clues: ["A man who believed he was Jesus's brother started a war", "This conflict killed more people than World War I", "The Heavenly Kingdom challenged the Qing Dynasty", "20-30 million people died in China's bloodiest civil war"],
    funFact: "The Taiping leader Hong Xiuquan claimed to be the younger brother of Jesus Christ and established a theocratic state.",
    wikiUrl: "https://en.wikipedia.org/wiki/Taiping_Rebellion"
  },
  {
    id: 71, name: "First Heart Transplant", year: 1967, century: "20th", continent: "Africa",
    category: "science", scale: "individual",
    significance: "First successful human-to-human heart transplant",
    clues: ["A surgeon did what was thought impossible — replaced the human heart", "The patient survived for 18 days before dying of pneumonia", "It happened in Cape Town, South Africa", "Dr. Christiaan Barnard became the most famous surgeon in the world overnight"],
    funFact: "The donor's heart was kept beating by machine until Barnard's team was ready — the ethical questions were unprecedented.",
    wikiUrl: "https://en.wikipedia.org/wiki/Christiaan_Barnard"
  },
  {
    id: 72, name: "Eruption of Mount Tambora", year: 1815, century: "19th", continent: "Asia",
    category: "disaster", scale: "mass",
    significance: "Largest volcanic eruption in recorded history, caused 'Year Without a Summer'",
    clues: ["This eruption was ten times more powerful than Krakatoa", "The following year had no summer — snow fell in June in New England", "Crop failures caused famine across the Northern Hemisphere", "An Indonesian volcano's eruption in 1815 changed global weather"],
    funFact: "The gloomy weather inspired Mary Shelley to write Frankenstein during a rainy summer vacation in 1816.",
    wikiUrl: "https://en.wikipedia.org/wiki/1815_eruption_of_Mount_Tambora"
  },
  {
    id: 73, name: "Emancipation of the Serfs in Russia", year: 1861, century: "19th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "Freed 23 million serfs in the Russian Empire",
    clues: ["A Tsar freed millions who were bound to the land", "The reform came from above to prevent revolution from below", "Freed people received land but had to pay for it over 49 years", "Alexander II's edict freed 23 million people in Russia"],
    funFact: "The emancipation happened two years before Lincoln's Emancipation Proclamation — making it one of the largest freedom acts in history.",
    wikiUrl: "https://en.wikipedia.org/wiki/Emancipation_reform_of_1861"
  },
  {
    id: 74, name: "Construction of Machu Picchu", year: 1450, century: "15th", continent: "South America",
    category: "culture", scale: "mass",
    significance: "Inca citadel and masterpiece of engineering",
    clues: ["A city was built in the clouds, hidden from conquistadors", "Its stones fit together so precisely that no mortar was needed", "Hiram Bingham brought it to Western attention in 1911", "This Inca citadel sits 7,970 feet above sea level in the Andes"],
    funFact: "Machu Picchu was never 'lost' — local farmers knew about it all along. Bingham was simply the first outsider to publicize it.",
    wikiUrl: "https://en.wikipedia.org/wiki/Machu_Picchu"
  },
  {
    id: 75, name: "Seneca Falls Convention", year: 1848, century: "19th", continent: "North America",
    category: "politics", scale: "group",
    significance: "Birth of the American women's rights movement",
    clues: ["A convention in upstate New York demanded rights for half the population", "The Declaration of Sentiments modeled after the Declaration of Independence", "Elizabeth Cady Stanton and Lucretia Mott organized the gathering", "About 300 people attended the first women's rights convention in America"],
    funFact: "Only one attendee, Charlotte Woodward, lived long enough to see women gain the right to vote in 1920.",
    wikiUrl: "https://en.wikipedia.org/wiki/Seneca_Falls_Convention"
  },
  {
    id: 76, name: "Birth of Muhammad", year: 570, century: "6th", continent: "Asia",
    category: "culture", scale: "individual",
    significance: "Founder of Islam, one of the world's major religions",
    clues: ["A merchant in a desert city received divine revelations", "He was orphaned young and raised by his uncle", "His teachings united Arabian tribes under one faith", "Born in Mecca, he founded a religion followed by nearly 2 billion people"],
    funFact: "Muhammad was illiterate according to Islamic tradition, which Muslims view as evidence that the Quran's eloquence is miraculous.",
    wikiUrl: "https://en.wikipedia.org/wiki/Muhammad"
  },
  {
    id: 77, name: "Irish Potato Famine", year: 1845, century: "19th", continent: "Europe",
    category: "disaster", scale: "mass",
    significance: "Killed one million and caused mass emigration from Ireland",
    clues: ["A blight destroyed the staple crop of an entire nation", "One million died and another million emigrated", "British policies exacerbated the suffering", "Ireland's population still hasn't recovered to pre-famine levels"],
    funFact: "The Ottoman Sultan wanted to send £10,000 in aid but was asked to reduce it to £1,000 so as not to embarrass Queen Victoria, who had only sent £2,000.",
    wikiUrl: "https://en.wikipedia.org/wiki/Great_Famine_(Ireland)"
  },
  {
    id: 78, name: "Battle of Gettysburg", year: 1863, century: "19th", continent: "North America",
    category: "war", scale: "mass",
    significance: "Turning point of the American Civil War",
    clues: ["The bloodiest battle ever fought on American soil", "Pickett's Charge became a symbol of futile bravery", "Over 50,000 casualties in just three days", "A Pennsylvania town became the site of the Civil War's turning point"],
    funFact: "Lincoln's Gettysburg Address was only 272 words long and lasted about two minutes — the other speaker that day talked for two hours.",
    wikiUrl: "https://en.wikipedia.org/wiki/Battle_of_Gettysburg"
  },
  {
    id: 79, name: "Vasco da Gama Reaches India", year: 1498, century: "15th", continent: "Asia",
    category: "exploration", scale: "group",
    significance: "First European to reach India by sea",
    clues: ["A fleet sailed around Africa to reach the riches of the East", "The voyage opened a new trade route bypassing the Silk Road", "Spices were the prize that drove this dangerous journey", "A Portuguese explorer reached Calicut after sailing around the Cape of Good Hope"],
    funFact: "When da Gama offered gifts to the local ruler, the court laughed — his trinkets were worthless compared to what Arab traders brought.",
    wikiUrl: "https://en.wikipedia.org/wiki/Vasco_da_Gama"
  },
  {
    id: 80, name: "Signing of the Emancipation Proclamation", year: 1863, century: "19th", continent: "North America",
    category: "politics", scale: "mass",
    significance: "Declared slaves in Confederate states to be free",
    clues: ["A presidential order changed the purpose of a war", "It freed enslaved people in rebel states but not border states", "Frederick Douglass called it 'the first step on the part of the nation'", "Lincoln signed this document on January 1st, 1863"],
    funFact: "Lincoln's hand was tired from shaking hands all morning at a New Year's reception — he worried his signature would look shaky.",
    wikiUrl: "https://en.wikipedia.org/wiki/Emancipation_Proclamation"
  },
  {
    id: 81, name: "Voyage of the Kon-Tiki", year: 1947, century: "20th", continent: "South America",
    category: "exploration", scale: "group",
    significance: "Proved ancient peoples could have crossed the Pacific by raft",
    clues: ["Six men sailed 4,300 miles across the Pacific on a balsa wood raft", "The expedition aimed to prove an archaeological theory", "They landed in Polynesia after 101 days at sea", "Thor Heyerdahl built a raft to prove ancient South Americans could have settled Pacific islands"],
    funFact: "A parrot was brought along as the expedition's mascot but was washed overboard during a storm.",
    wikiUrl: "https://en.wikipedia.org/wiki/Kon-Tiki_expedition"
  },
  {
    id: 82, name: "Founding of Rome", year: -753, century: "8th BC", continent: "Europe",
    category: "culture", scale: "group",
    significance: "Beginning of one of history's greatest civilizations",
    clues: ["Twin brothers raised by a she-wolf founded a city", "One brother killed the other over a wall", "The city was built on seven hills beside a river", "Romulus gave his name to the Eternal City"],
    funFact: "Archaeological evidence suggests Rome was actually founded gradually through the merger of several hilltop settlements.",
    wikiUrl: "https://en.wikipedia.org/wiki/Founding_of_Rome"
  },
  {
    id: 83, name: "Galileo Observes Jupiter's Moons", year: 1610, century: "17th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Provided evidence for the heliocentric model",
    clues: ["A telescope revealed celestial bodies orbiting something other than Earth", "Four tiny dots changed our understanding of the solar system", "These observations challenged the Church's geocentric worldview", "An Italian astronomer saw moons circling the largest planet"],
    funFact: "The four moons Galileo discovered — Io, Europa, Ganymede, and Callisto — are still called the 'Galilean moons.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Galilean_moons"
  },
  {
    id: 84, name: "Battle of Hastings", year: 1066, century: "11th", continent: "Europe",
    category: "war", scale: "mass",
    significance: "Norman conquest of England",
    clues: ["An arrow to the eye allegedly killed a king", "A tapestry commemorates this famous battle", "A duke from across the Channel claimed a throne", "William the Conqueror defeated Harold II and changed England forever"],
    funFact: "The Bayeux Tapestry depicting the battle is actually an embroidery, not a tapestry — and it's 230 feet long.",
    wikiUrl: "https://en.wikipedia.org/wiki/Battle_of_Hastings"
  },
  {
    id: 85, name: "Tiananmen Square Protests", year: 1989, century: "20th", continent: "Asia",
    category: "politics", scale: "mass",
    significance: "Pro-democracy protests crushed by military force in Beijing",
    clues: ["Students built a statue resembling the Statue of Liberty", "A lone man stood before a column of tanks", "The government declared martial law and sent in the army", "Pro-democracy protesters occupied a famous square in Beijing"],
    funFact: "The identity of 'Tank Man' remains unknown — he is one of the most iconic and mysterious figures of the 20th century.",
    wikiUrl: "https://en.wikipedia.org/wiki/1989_Tiananmen_Square_protests"
  },
  {
    id: 86, name: "Invention of Dynamite", year: 1867, century: "19th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Revolutionized construction, mining, and warfare",
    clues: ["A Swedish chemist found a way to make an explosive safe to handle", "His invention made him incredibly wealthy and deeply troubled", "He was horrified when a newspaper called him a 'merchant of death'", "Alfred Nobel's most famous invention led him to create the world's most prestigious prize"],
    funFact: "Nobel created the Nobel Prize partly because a French newspaper prematurely published his obituary calling him 'the merchant of death.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Dynamite"
  },
  {
    id: 87, name: "Angkor Wat Construction", year: 1150, century: "12th", continent: "Asia",
    category: "culture", scale: "mass",
    significance: "Largest religious monument in the world",
    clues: ["A massive temple complex was built in the jungles of Southeast Asia", "It was originally Hindu before becoming Buddhist", "More stone was used than in all the Egyptian pyramids combined", "This Khmer temple in Cambodia is the largest religious monument ever built"],
    funFact: "Angkor Wat appears on the Cambodian flag — it's the only building to appear on a national flag.",
    wikiUrl: "https://en.wikipedia.org/wiki/Angkor_Wat"
  },
  {
    id: 88, name: "Treaty of Tordesillas", year: 1494, century: "15th", continent: "Europe",
    category: "politics", scale: "group",
    significance: "Divided the New World between Spain and Portugal",
    clues: ["Two nations drew a line down the middle of the Atlantic", "The Pope helped broker this deal dividing the world", "One nation got most of the Americas while the other got Brazil", "Spain and Portugal split the newly discovered world between them"],
    funFact: "The line was drawn before either country knew how big the Americas actually were — Portugal got Brazil almost by accident.",
    wikiUrl: "https://en.wikipedia.org/wiki/Treaty_of_Tordesillas"
  },
  {
    id: 89, name: "Apartheid Begins in South Africa", year: 1948, century: "20th", continent: "Africa",
    category: "politics", scale: "mass",
    significance: "Institutionalized racial segregation in South Africa",
    clues: ["A system of racial classification determined every aspect of life", "Pass laws restricted where non-white people could live and work", "The minority ruled over the majority through law and force", "The National Party implemented systematic racial segregation in South Africa"],
    funFact: "Under apartheid, Japanese people were classified as 'honorary whites' for trade purposes, while Chinese people were not.",
    wikiUrl: "https://en.wikipedia.org/wiki/Apartheid"
  },
  {
    id: 90, name: "Eruption of Mount St. Helens", year: 1980, century: "20th", continent: "North America",
    category: "disaster", scale: "mass",
    significance: "Most significant volcanic eruption in US history",
    clues: ["A mountain lost 1,300 feet of its summit in minutes", "One stubborn old man refused to evacuate and perished", "The lateral blast traveled at 300 mph", "A volcano in Washington state erupted with the force of 500 atomic bombs"],
    funFact: "Harry Truman (no relation to the president) refused to leave his lodge and was buried under 150 feet of debris.",
    wikiUrl: "https://en.wikipedia.org/wiki/1980_eruption_of_Mount_St._Helens"
  },
  {
    id: 91, name: "Opium Wars", year: 1839, century: "19th", continent: "Asia",
    category: "war", scale: "mass",
    significance: "British forced China to open to trade and ceded Hong Kong",
    clues: ["A drug trade led to war between an empire and an ancient civilization", "The losing side was forced to cede a port city for 99 years", "Silver flowed east while addiction spread through a population", "Britain went to war with China over the right to sell narcotics"],
    funFact: "China's destruction of British opium stocks — worth millions — was the direct trigger for the war.",
    wikiUrl: "https://en.wikipedia.org/wiki/First_Opium_War"
  },
  {
    id: 92, name: "Florence Nightingale in Crimea", year: 1854, century: "19th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Founded modern nursing",
    clues: ["A woman with a lamp walked the wards of a military hospital", "She used statistics to prove that sanitation saved lives", "More soldiers were dying of disease than of battle wounds", "The 'Lady with the Lamp' revolutionized healthcare during the Crimean War"],
    funFact: "Nightingale was a pioneer of data visualization — she invented a type of pie chart to convince politicians that sanitation mattered.",
    wikiUrl: "https://en.wikipedia.org/wiki/Florence_Nightingale"
  },
  {
    id: 93, name: "Assassination of Abraham Lincoln", year: 1865, century: "19th", continent: "North America",
    category: "politics", scale: "individual",
    significance: "First US presidential assassination",
    clues: ["A president was shot while watching a play", "The assassin was an actor who jumped to the stage shouting in Latin", "It happened just days after the Civil War ended", "John Wilkes Booth killed Lincoln at Ford's Theatre"],
    funFact: "Lincoln's bodyguard left his post to get a drink at the saloon next door — leaving the president unprotected.",
    wikiUrl: "https://en.wikipedia.org/wiki/Assassination_of_Abraham_Lincoln"
  },
  {
    id: 94, name: "End of the Aztec Empire", year: 1521, century: "16th", continent: "North America",
    category: "war", scale: "mass",
    significance: "Spanish conquest destroyed the Aztec civilization",
    clues: ["A small group of conquistadors toppled a mighty empire", "Smallpox killed more defenders than Spanish swords", "The capital city was built on an island in a lake", "Hernán Cortés captured Tenochtitlan and ended an empire"],
    funFact: "Tenochtitlan was one of the largest cities in the world at the time, with a population of over 200,000.",
    wikiUrl: "https://en.wikipedia.org/wiki/Fall_of_Tenochtitlan"
  },
  {
    id: 95, name: "Invention of the Light Bulb", year: 1879, century: "19th", continent: "North America",
    category: "science", scale: "individual",
    significance: "Made electric lighting practical for everyday use",
    clues: ["A tireless inventor tested thousands of materials to find the right one", "A filament glowed for over 13 hours in a glass vacuum", "Menlo Park, New Jersey became known as the 'invention factory'", "Thomas Edison's most famous invention illuminated the world"],
    funFact: "Edison tested over 3,000 materials for the filament before finding that carbonized bamboo worked best.",
    wikiUrl: "https://en.wikipedia.org/wiki/Incandescent_light_bulb"
  },
  {
    id: 96, name: "Birth of Buddha", year: -563, century: "6th BC", continent: "Asia",
    category: "culture", scale: "individual",
    significance: "Founder of Buddhism",
    clues: ["A prince left his palace to seek the meaning of suffering", "He meditated under a tree until he achieved enlightenment", "His teachings spread from India across all of Asia", "Siddhartha Gautama became the 'awakened one' in Lumbini"],
    funFact: "According to tradition, Siddhartha was raised in luxury and never saw old age, sickness, or death until he was 29.",
    wikiUrl: "https://en.wikipedia.org/wiki/Gautama_Buddha"
  },
  {
    id: 97, name: "Panama Canal Handover", year: 1999, century: "20th", continent: "South America",
    category: "politics", scale: "mass",
    significance: "US returned control of the Canal Zone to Panama",
    clues: ["A strategic waterway was returned to the nation through which it passes", "The handover fulfilled a treaty signed 22 years earlier", "Jimmy Carter's controversial agreement was finally completed", "The United States transferred control of a vital shipping route to Panama"],
    funFact: "The canal generates about $3 billion in annual revenue for Panama — more than it ever earned under US control.",
    wikiUrl: "https://en.wikipedia.org/wiki/Torrijos%E2%80%93Carter_Treaties"
  },
  {
    id: 98, name: "First Crusade", year: 1096, century: "11th", continent: "Asia",
    category: "war", scale: "mass",
    significance: "Christian military expedition to recapture the Holy Land",
    clues: ["The Pope called for a holy war to reclaim sacred lands", "Knights from across Europe marched thousands of miles east", "Jerusalem was captured after a brutal siege", "Christian armies from Europe fought to take the Holy Land from Muslim rule"],
    funFact: "The People's Crusade, which preceded the main army, was mostly peasants — few survived to reach the Holy Land.",
    wikiUrl: "https://en.wikipedia.org/wiki/First_Crusade"
  },
  {
    id: 99, name: "Discovery of Tutankhamun's Tomb", year: 1922, century: "20th", continent: "Africa",
    category: "science", scale: "group",
    significance: "Most intact pharaoh's tomb ever found",
    clues: ["After years of searching, an archaeologist found steps in the sand", "The discovery sparked a global fascination with ancient Egypt", "A golden death mask became one of the most famous artifacts in the world", "Howard Carter opened the tomb of a boy king in the Valley of the Kings"],
    funFact: "The 'curse of the pharaohs' legend began when Lord Carnarvon died months after the tomb's opening — likely from an infected mosquito bite.",
    wikiUrl: "https://en.wikipedia.org/wiki/Tutankhamun"
  },
  {
    id: 100, name: "Collapse of the Soviet Union", year: 1991, century: "20th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "End of the Cold War and the world's largest communist state",
    clues: ["A superpower dissolved into 15 independent nations", "The hammer and sickle flag was lowered for the last time", "Gorbachev's reforms inadvertently hastened the end", "On Christmas Day 1991, the red flag came down over the Kremlin"],
    funFact: "The last leader of the Soviet Union, Mikhail Gorbachev, later starred in a Pizza Hut commercial.",
    wikiUrl: "https://en.wikipedia.org/wiki/Dissolution_of_the_Soviet_Union"
  },
  {
    id: 101, name: "Salem Witch Trials", year: 1692, century: "17th", continent: "North America",
    category: "culture", scale: "group",
    significance: "Mass hysteria led to execution of 20 people",
    clues: ["Young girls' strange behavior was blamed on supernatural forces", "Spectral evidence was accepted in court", "Twenty people were executed before the madness ended", "A Massachusetts colony was gripped by accusations of witchcraft"],
    funFact: "One accused man, Giles Corey, was pressed to death with heavy stones — his last words were reportedly 'More weight.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Salem_witch_trials"
  },
  {
    id: 102, name: "Alexander the Great Conquers Persia", year: -331, century: "4th BC", continent: "Asia",
    category: "war", scale: "mass",
    significance: "Created one of the largest empires in ancient history",
    clues: ["A young king from Macedonia defeated the mighty Persian Empire", "He never lost a single battle in his military career", "His empire stretched from Greece to India", "He defeated Darius III at the Battle of Gaugamela"],
    funFact: "Alexander named over 70 cities after himself — and one after his horse, Bucephalus.",
    wikiUrl: "https://en.wikipedia.org/wiki/Alexander_the_Great"
  },
  {
    id: 103, name: "Great Wall of Zimbabwe Built", year: 1100, century: "12th", continent: "Africa",
    category: "culture", scale: "mass",
    significance: "Largest ancient structure in sub-Saharan Africa",
    clues: ["Massive stone walls were built without mortar in southern Africa", "European colonizers refused to believe Africans built it", "The modern nation that contains these ruins took its name from them", "This medieval city's ruins gave Zimbabwe its name"],
    funFact: "Colonial-era Europeans attributed the ruins to Phoenicians or other non-African civilizations — it took until the 1900s for their African origin to be accepted.",
    wikiUrl: "https://en.wikipedia.org/wiki/Great_Zimbabwe"
  },
  {
    id: 104, name: "First Olympic Games", year: -776, century: "8th BC", continent: "Europe",
    category: "culture", scale: "mass",
    significance: "Birth of the Olympic tradition",
    clues: ["Athletic competitions were held to honor the gods", "Wars were paused so athletes could travel safely to compete", "The only event was a 192-meter foot race", "Ancient Greeks gathered at Olympia for the first recorded athletic competition"],
    funFact: "Athletes competed completely nude — the word 'gymnasium' comes from the Greek word for 'naked.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Ancient_Olympic_Games"
  },
  {
    id: 105, name: "Hindenburg Disaster", year: 1937, century: "20th", continent: "North America",
    category: "disaster", scale: "group",
    significance: "Ended the era of passenger airships",
    clues: ["A giant aircraft burst into flames while landing", "Radio broadcaster Herbert Morrison's reaction became iconic: 'Oh, the humanity!'", "The disaster was caught on film and shocked the world", "A German airship exploded at Lakehurst, New Jersey"],
    funFact: "Despite the dramatic footage, 62 of the 97 people on board actually survived.",
    wikiUrl: "https://en.wikipedia.org/wiki/Hindenburg_disaster"
  },
  {
    id: 106, name: "Copernicus Publishes Heliocentric Theory", year: 1543, century: "16th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Proposed the Sun, not Earth, is the center of the solar system",
    clues: ["A Polish astronomer challenged 1,400 years of accepted science", "His book was published as he lay on his deathbed", "He placed the Sun at the center of the universe", "De Revolutionibus changed humanity's place in the cosmos"],
    funFact: "Copernicus reportedly received a copy of his published book on his deathbed — and died the same day.",
    wikiUrl: "https://en.wikipedia.org/wiki/Copernican_heliocentrism"
  },
  {
    id: 107, name: "Assassination of Martin Luther King Jr.", year: 1968, century: "20th", continent: "North America",
    category: "politics", scale: "individual",
    significance: "Galvanized the civil rights movement",
    clues: ["A leader of nonviolent resistance was killed by a sniper", "Riots erupted in over 100 American cities", "He had given his 'I've Been to the Mountaintop' speech the night before", "The civil rights leader was shot on a motel balcony in Memphis"],
    funFact: "King was only 39 when he was assassinated — he had accomplished all his civil rights work in just 13 years.",
    wikiUrl: "https://en.wikipedia.org/wiki/Assassination_of_Martin_Luther_King_Jr."
  },
  {
    id: 108, name: "Construction of the Taj Mahal", year: 1643, century: "17th", continent: "Asia",
    category: "culture", scale: "mass",
    significance: "One of the world's most beautiful buildings, a monument to love",
    clues: ["An emperor built a monument to his beloved wife who died in childbirth", "20,000 workers and 1,000 elephants helped build it", "White marble changes color with the light throughout the day", "Shah Jahan's tribute to Mumtaz Mahal stands in Agra, India"],
    funFact: "Legend says Shah Jahan planned a matching black marble mausoleum for himself across the river, but it was never built.",
    wikiUrl: "https://en.wikipedia.org/wiki/Taj_Mahal"
  },
  {
    id: 109, name: "Kristallnacht", year: 1938, century: "20th", continent: "Europe",
    category: "war", scale: "mass",
    significance: "Major escalation of Nazi persecution of Jews",
    clues: ["Synagogues burned and shops were smashed across a nation", "Broken glass covered the streets in a night of organized violence", "30,000 Jewish men were arrested and sent to concentration camps", "The 'Night of Broken Glass' marked a turning point in Nazi Germany's persecution"],
    funFact: "The Nazis forced the Jewish community to pay for the damage — a fine of one billion Reichsmarks.",
    wikiUrl: "https://en.wikipedia.org/wiki/Kristallnacht"
  },
  {
    id: 110, name: "Zheng He's Voyages", year: 1405, century: "15th", continent: "Asia",
    category: "exploration", scale: "mass",
    significance: "Largest naval expeditions in history before modern era",
    clues: ["A eunuch admiral commanded the world's largest fleet", "Ships four times larger than Columbus's crossed the Indian Ocean", "The fleet visited Africa, Arabia, and Southeast Asia", "A Chinese Muslim admiral led seven epic voyages during the Ming Dynasty"],
    funFact: "Zheng He's flagship was about 400 feet long — Columbus's Santa Maria was only 62 feet.",
    wikiUrl: "https://en.wikipedia.org/wiki/Zheng_He"
  },
  {
    id: 111, name: "Wright Amendment and Deregulation of Airlines", year: 1978, century: "20th", continent: "North America",
    category: "politics", scale: "mass",
    significance: "Transformed air travel from luxury to mass transportation",
    clues: ["Government rules that controlled airline routes and prices were eliminated", "Ticket prices dropped dramatically making flying accessible to ordinary people", "New airlines could now fly wherever they wanted", "President Carter signed the Airline Deregulation Act"],
    funFact: "Before deregulation, flying from New York to Los Angeles cost the equivalent of $1,500 in today's money.",
    wikiUrl: "https://en.wikipedia.org/wiki/Airline_Deregulation_Act"
  },
  {
    id: 112, name: "Lisbon Earthquake", year: 1755, century: "18th", continent: "Europe",
    category: "disaster", scale: "mass",
    significance: "Destroyed Lisbon and challenged Enlightenment optimism",
    clues: ["A major European capital was nearly destroyed on All Saints' Day", "An earthquake, tsunami, and fire combined to kill 60,000 people", "Voltaire wrote about this disaster, questioning divine goodness", "Portugal's capital was devastated, leading to modern seismology"],
    funFact: "The earthquake struck while most of the city was in church for All Saints' Day, causing massive casualties in collapsing cathedrals.",
    wikiUrl: "https://en.wikipedia.org/wiki/1755_Lisbon_earthquake"
  },
  {
    id: 113, name: "Voyager 1 Leaves the Solar System", year: 2012, century: "21st", continent: "North America",
    category: "science", scale: "group",
    significance: "First human-made object to enter interstellar space",
    clues: ["A spacecraft launched in 1977 reached a historic milestone", "It carries a golden record with sounds and images from Earth", "It's the most distant human-made object from Earth", "NASA confirmed this probe crossed into interstellar space"],
    funFact: "Voyager 1 is so far away that signals take over 22 hours to reach Earth — traveling at the speed of light.",
    wikiUrl: "https://en.wikipedia.org/wiki/Voyager_1"
  },
  {
    id: 114, name: "Unification of Italy", year: 1861, century: "19th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "Created the modern nation of Italy",
    clues: ["A patchwork of kingdoms and city-states became one nation", "Garibaldi's Redshirts conquered the south", "Cavour's diplomacy united the north under Piedmont-Sardinia", "The Risorgimento created a unified Italian kingdom"],
    funFact: "When Italy was unified, only about 2.5% of the population actually spoke standard Italian — most spoke regional dialects.",
    wikiUrl: "https://en.wikipedia.org/wiki/Italian_unification"
  },
  {
    id: 115, name: "Burning of the Library of Alexandria", year: -48, century: "1st BC", continent: "Africa",
    category: "culture", scale: "mass",
    significance: "Loss of ancient world's greatest collection of knowledge",
    clues: ["The ancient world's greatest repository of knowledge was destroyed", "Scholars traveled from across the Mediterranean to study here", "Julius Caesar's military campaign may have started the fire", "This Egyptian library's destruction is one of history's greatest intellectual losses"],
    funFact: "The library may not have been destroyed in a single event — it likely declined over centuries through multiple incidents.",
    wikiUrl: "https://en.wikipedia.org/wiki/Library_of_Alexandria"
  },
  {
    id: 116, name: "Coronation of Queen Victoria", year: 1838, century: "19th", continent: "Europe",
    category: "politics", scale: "individual",
    significance: "Beginning of the Victorian era",
    clues: ["An 18-year-old became queen and would reign for 63 years", "Her era saw the British Empire reach its greatest extent", "She became 'Grandmother of Europe' through her children's marriages", "This young queen's reign defined an entire age of British history"],
    funFact: "Victoria proposed to Albert, not the other way around — as queen, she was the only one who could propose.",
    wikiUrl: "https://en.wikipedia.org/wiki/Queen_Victoria"
  },
  {
    id: 117, name: "Completion of the Human Genome Project", year: 2003, century: "21st", continent: "North America",
    category: "science", scale: "group",
    significance: "Mapped all human genes",
    clues: ["Scientists spent 13 years reading the book of human life", "3 billion chemical base pairs were sequenced", "A public consortium raced against a private company to finish first", "The complete map of human DNA was announced in 2003"],
    funFact: "Humans share about 60% of their DNA with bananas.",
    wikiUrl: "https://en.wikipedia.org/wiki/Human_Genome_Project"
  },
  {
    id: 118, name: "Reign of Akbar the Great", year: 1556, century: "16th", continent: "Asia",
    category: "politics", scale: "individual",
    significance: "Greatest Mughal emperor, promoted religious tolerance",
    clues: ["A teenage emperor expanded his realm to cover most of a subcontinent", "He was illiterate but had books read to him constantly", "He created a new religion combining elements of all faiths", "This Mughal emperor promoted tolerance in 16th century India"],
    funFact: "Despite being one of history's greatest rulers, Akbar never learned to read or write — he relied entirely on his extraordinary memory.",
    wikiUrl: "https://en.wikipedia.org/wiki/Akbar"
  },
  {
    id: 119, name: "Bolshevik Revolution", year: 1917, century: "20th", continent: "Europe",
    category: "revolution", scale: "mass",
    significance: "Established the world's first communist state",
    clues: ["Workers, soldiers, and sailors seized control of a capital", "A provisional government was overthrown almost without bloodshed", "The Winter Palace was stormed by revolutionaries", "Lenin's Bolsheviks took power in Petrograd in October 1917"],
    funFact: "The 'storming' of the Winter Palace was actually quite peaceful — the Hollywood version is far more dramatic than reality.",
    wikiUrl: "https://en.wikipedia.org/wiki/October_Revolution"
  },
  {
    id: 120, name: "Easter Island Statues", year: 1250, century: "13th", continent: "Oceania",
    category: "culture", scale: "mass",
    significance: "Mysterious monolithic statues on a remote Pacific island",
    clues: ["Giant stone heads gaze out over a remote Pacific island", "Nearly 900 statues were carved from volcanic rock", "The civilization that built them collapsed before European contact", "The Moai of Rapa Nui remain one of archaeology's great mysteries"],
    funFact: "The statues actually have full bodies — most are buried up to their shoulders, which is why we think of them as just 'heads.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Moai"
  },
  {
    id: 121, name: "Reunification of Germany", year: 1990, century: "20th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "East and West Germany became one nation again",
    clues: ["A divided nation was made whole after 45 years", "Midnight on October 3rd marked the official moment", "The larger western part absorbed the smaller eastern part", "Two Germanys became one again after the Cold War ended"],
    funFact: "East Germans received 'welcome money' of 100 Deutsche Marks — many immediately spent it on bananas, which had been rare in the East.",
    wikiUrl: "https://en.wikipedia.org/wiki/German_reunification"
  },
  {
    id: 122, name: "Hannibal Crosses the Alps", year: -218, century: "3rd BC", continent: "Europe",
    category: "war", scale: "mass",
    significance: "One of the greatest military feats in history",
    clues: ["An army from North Africa invaded Europe by an impossible route", "War elephants crossed snow-covered mountain passes", "Rome's greatest enemy attacked from an unexpected direction", "A Carthaginian general crossed the Alps with elephants to invade Italy"],
    funFact: "Of the 37 elephants that started the crossing, most died from the cold — but Hannibal's own elephant, Surus, survived.",
    wikiUrl: "https://en.wikipedia.org/wiki/Hannibal%27s_crossing_of_the_Alps"
  },
  {
    id: 123, name: "Gutenberg Prints First Book", year: 1455, century: "15th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Birth of mass printing in the Western world",
    clues: ["A craftsman in Mainz revolutionized how knowledge spread", "Individual metal letters could be rearranged and reused", "The first major printed work was a religious text of 1,282 pages", "Johannes Gutenberg's movable type changed civilization"],
    funFact: "Gutenberg went bankrupt before seeing the success of his invention — his financier Johann Fust took over the printing business.",
    wikiUrl: "https://en.wikipedia.org/wiki/Gutenberg_Bible"
  },
  {
    id: 124, name: "Magna Carta Reissued", year: 1225, century: "13th", continent: "Europe",
    category: "politics", scale: "group",
    significance: "Definitive version of the charter of liberties",
    clues: ["A document limiting royal power was reissued by a young king", "This version became the one entered into English law", "It guaranteed rights that would influence democracies worldwide", "Henry III's version of the great charter became the definitive text"],
    funFact: "The 1225 version, not the 1215 original, is the one that actually became English law — it was issued voluntarily, not under duress.",
    wikiUrl: "https://en.wikipedia.org/wiki/Magna_Carta"
  },
  {
    id: 125, name: "First Telephone Call", year: 1876, century: "19th", continent: "North America",
    category: "science", scale: "individual",
    significance: "First intelligible telephonic communication",
    clues: ["The first words transmitted electrically were a request for help", "An inventor and his assistant were in adjacent rooms", "'Mr. Watson, come here' are among the most famous words in technology history", "Alexander Graham Bell made the first telephone call in Boston"],
    funFact: "Bell considered the telephone an intrusion on his real work and refused to have one in his study.",
    wikiUrl: "https://en.wikipedia.org/wiki/Invention_of_the_telephone"
  },
  {
    id: 126, name: "First Powered Flight", year: 1903, century: "20th", continent: "North America",
    category: "science", scale: "group",
    significance: "Birth of aviation",
    clues: ["A heavier-than-air machine flew under its own power for the first time", "The flight covered less distance than a modern jumbo jet's wingspan", "Two brothers from Dayton succeeded where others had failed", "12 seconds at Kitty Hawk launched the age of flight"],
    funFact: "The Wright Flyer's first flight covered only 120 feet — less than the wingspan of a Boeing 747.",
    wikiUrl: "https://en.wikipedia.org/wiki/Wright_Flyer"
  },
  {
    id: 127, name: "Great Zimbabwe Flourishes", year: 1300, century: "14th", continent: "Africa",
    category: "culture", scale: "mass",
    significance: "Major medieval African city and trading center",
    clues: ["A stone city in southern Africa was home to 18,000 people", "Its walls were built without mortar, using precisely cut granite blocks", "Gold and ivory trade made it wealthy", "This Shona kingdom's ruins gave a modern African nation its name"],
    funFact: "Great Zimbabwe traded with merchants as far away as China — Chinese pottery has been found in the ruins.",
    wikiUrl: "https://en.wikipedia.org/wiki/Great_Zimbabwe"
  },
  {
    id: 128, name: "Newton Publishes Principia", year: 1687, century: "17th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Laid the foundation of classical mechanics",
    clues: ["An apple supposedly inspired a universal law", "Three laws of motion were published in a single work", "This book described gravity as a universal force", "Isaac Newton's masterwork explained how the universe works"],
    funFact: "Edmund Halley paid for the publication out of his own pocket because the Royal Society had spent its budget on a book about fish.",
    wikiUrl: "https://en.wikipedia.org/wiki/Principia_Mathematica_(Newton)"
  },
  {
    id: 129, name: "Assassination of Mahatma Gandhi", year: 1948, century: "20th", continent: "Asia",
    category: "politics", scale: "individual",
    significance: "Death of India's independence leader",
    clues: ["The father of a nation was killed by one of his own countrymen", "He was shot while walking to a prayer meeting", "His assassin was a Hindu nationalist opposed to Muslim-Hindu unity", "The champion of nonviolence was killed just months after independence"],
    funFact: "Gandhi's last words were 'He Ram' (Oh God) — his memorial in Delhi is inscribed with these words.",
    wikiUrl: "https://en.wikipedia.org/wiki/Assassination_of_Mahatma_Gandhi"
  },
  {
    id: 130, name: "Inca Empire Falls to Pizarro", year: 1533, century: "16th", continent: "South America",
    category: "war", scale: "mass",
    significance: "Spanish conquest of the Inca Empire",
    clues: ["A small band of conquistadors overthrew the largest empire in the Americas", "The emperor was captured during a surprise attack", "A ransom room filled with gold couldn't save the ruler", "Francisco Pizarro captured and executed Atahualpa in Peru"],
    funFact: "Pizarro captured Atahualpa with only 168 men against an army of 80,000 — using horses, steel, and surprise.",
    wikiUrl: "https://en.wikipedia.org/wiki/Spanish_conquest_of_the_Inca_Empire"
  },
  {
    id: 131, name: "Discovery of X-Rays", year: 1895, century: "19th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Revolutionized medical diagnosis",
    clues: ["A physicist noticed a strange glow from a cathode ray tube", "The first X-ray image was of the discoverer's wife's hand", "He called them 'X' rays because their nature was unknown", "Wilhelm Röntgen's discovery allowed doctors to see inside the human body"],
    funFact: "When Röntgen's wife saw the X-ray of her hand, she reportedly said 'I have seen my death!' — seeing her skeleton was deeply unsettling.",
    wikiUrl: "https://en.wikipedia.org/wiki/X-ray"
  },
  {
    id: 132, name: "Edict of Nantes", year: 1598, century: "16th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "Granted religious tolerance to Protestants in France",
    clues: ["A king who changed his religion issued an edict of tolerance", "Protestants were granted rights in a Catholic kingdom", "It ended decades of religious civil wars in France", "Henry IV declared 'Paris is worth a mass' and brought peace to France"],
    funFact: "Henry IV converted from Protestantism to Catholicism to become king, famously saying 'Paris is worth a Mass.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Edict_of_Nantes"
  },
  {
    id: 133, name: "Battle of Waterloo", year: 1815, century: "19th", continent: "Europe",
    category: "war", scale: "mass",
    significance: "Final defeat of Napoleon Bonaparte",
    clues: ["A military genius met his final defeat in Belgium", "Rain the night before turned the battlefield to mud, delaying the attack", "Prussian reinforcements arrived just in time to turn the tide", "Wellington and Blücher ended Napoleon's Hundred Days at this battle"],
    funFact: "Napoleon delayed his attack because of muddy conditions — those few hours allowed the Prussians to arrive and seal his fate.",
    wikiUrl: "https://en.wikipedia.org/wiki/Battle_of_Waterloo"
  },
  {
    id: 134, name: "Rosetta Stone Deciphered", year: 1822, century: "19th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Unlocked the ability to read Egyptian hieroglyphics",
    clues: ["A linguist cracked a code that had been lost for over a thousand years", "Greek text on a stone provided the key to an ancient script", "Champollion shouted 'I've got it!' before fainting from excitement", "Jean-François Champollion decoded Egyptian hieroglyphics"],
    funFact: "Champollion was so excited when he cracked the code that he ran to his brother's office, shouted 'I've got it!' and collapsed unconscious for five days.",
    wikiUrl: "https://en.wikipedia.org/wiki/Jean-Fran%C3%A7ois_Champollion"
  },
  {
    id: 135, name: "Birth of Jesus Christ", year: 4, century: "1st", continent: "Asia",
    category: "culture", scale: "individual",
    significance: "Central figure of Christianity, world's largest religion",
    clues: ["A birth in a humble setting changed the course of history", "Wise men followed a star to find a newborn king", "His teachings would become the foundation of Western civilization", "Born in Bethlehem, he became the central figure of the world's largest religion"],
    funFact: "Most historians believe Jesus was actually born between 6 and 4 BC — the calendar we use was calculated incorrectly by a 6th-century monk.",
    wikiUrl: "https://en.wikipedia.org/wiki/Jesus"
  },
  {
    id: 136, name: "Tokugawa Shogunate Established", year: 1603, century: "17th", continent: "Asia",
    category: "politics", scale: "individual",
    significance: "Unified Japan and began 250 years of peace",
    clues: ["A military ruler unified a war-torn island nation", "The country was closed to almost all foreign contact for over 200 years", "Samurai became bureaucrats during this long peace", "Tokugawa Ieyasu established a shogunate that ruled Japan for 250 years"],
    funFact: "During the Tokugawa period, Japan was so peaceful that samurai increasingly became civil servants, scholars, and artists rather than warriors.",
    wikiUrl: "https://en.wikipedia.org/wiki/Tokugawa_shogunate"
  },
  {
    id: 137, name: "Trail of Tears", year: 1838, century: "19th", continent: "North America",
    category: "politics", scale: "mass",
    significance: "Forced relocation of Native Americans",
    clues: ["Thousands of Native Americans were forced from their ancestral lands", "The Supreme Court ruled in their favor, but the president ignored it", "About 4,000 Cherokee died during the forced march", "Andrew Jackson's Indian Removal Act led to this tragic journey westward"],
    funFact: "President Jackson reportedly said of the Supreme Court ruling: 'John Marshall has made his decision; now let him enforce it.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Trail_of_Tears"
  },
  {
    id: 138, name: "Siege of Vienna", year: 1683, century: "17th", continent: "Europe",
    category: "war", scale: "mass",
    significance: "Halted Ottoman expansion into Central Europe",
    clues: ["A massive army besieged a European capital for two months", "A Polish king led the largest cavalry charge in history to break the siege", "Coffee beans left behind by the retreating army popularized a new drink", "The Ottoman Empire's advance into Europe was stopped at Austria's capital"],
    funFact: "Legend says the Viennese discovered coffee from the sacks left behind by the retreating Ottomans — leading to Vienna's famous café culture.",
    wikiUrl: "https://en.wikipedia.org/wiki/Battle_of_Vienna"
  },
  {
    id: 139, name: "Hubble Space Telescope Launched", year: 1990, century: "20th", continent: "North America",
    category: "science", scale: "group",
    significance: "Revolutionized astronomy with unprecedented deep space images",
    clues: ["A telescope was placed in orbit to avoid Earth's atmospheric distortion", "Its mirror was initially flawed, requiring a dramatic spacewalk repair", "It has captured images of galaxies billions of light-years away", "This NASA space telescope transformed our understanding of the universe"],
    funFact: "The mirror was ground to the wrong shape — off by 1/50th the width of a human hair — costing $1.5 billion to fix with corrective optics.",
    wikiUrl: "https://en.wikipedia.org/wiki/Hubble_Space_Telescope"
  },
  {
    id: 140, name: "Founding of Jamestown", year: 1607, century: "17th", continent: "North America",
    category: "exploration", scale: "group",
    significance: "First permanent English settlement in the Americas",
    clues: ["English settlers established a colony in Virginia", "Starvation nearly wiped out the colony in its first years", "Captain John Smith imposed martial law to survive", "The first permanent English settlement in North America nearly failed"],
    funFact: "During the 'Starving Time' winter of 1609-10, colonists resorted to eating horses, rats, and even their own dead.",
    wikiUrl: "https://en.wikipedia.org/wiki/Jamestown,_Virginia"
  },
  {
    id: 141, name: "Invention of Radio", year: 1895, century: "19th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Enabled wireless communication",
    clues: ["A young Italian inventor sent signals without wires", "His first transmission traveled just over a mile", "This technology would transform news, entertainment, and warfare", "Guglielmo Marconi demonstrated wireless telegraphy"],
    funFact: "Marconi shared the Nobel Prize but Nikola Tesla had actually filed radio patents before him — the US Supreme Court ruled in Tesla's favor in 1943.",
    wikiUrl: "https://en.wikipedia.org/wiki/Guglielmo_Marconi"
  },
  {
    id: 142, name: "Kingdom of Aksum Converts to Christianity", year: 330, century: "4th", continent: "Africa",
    category: "culture", scale: "mass",
    significance: "One of the first states to adopt Christianity",
    clues: ["An African kingdom was among the first to embrace Christianity", "Two Syrian boys shipwrecked on the coast converted the king", "This kingdom minted coins with the cross before Rome did", "King Ezana of Aksum made Christianity the state religion in Ethiopia"],
    funFact: "Aksum was one of the first states to put the cross on its coins — even before the Roman Empire did.",
    wikiUrl: "https://en.wikipedia.org/wiki/Kingdom_of_Aksum"
  },
  {
    id: 143, name: "Gettysburg Address", year: 1863, century: "19th", continent: "North America",
    category: "politics", scale: "individual",
    significance: "Redefined the purpose of the Civil War",
    clues: ["A president gave a two-minute speech that became immortal", "The main speaker that day talked for two hours and is forgotten", "It began with 'Four score and seven years ago'", "Lincoln's brief speech at a battlefield cemetery redefined American democracy"],
    funFact: "Lincoln wrote the speech partly on the train to Gettysburg — and the main orator, Edward Everett, spoke for two hours before him.",
    wikiUrl: "https://en.wikipedia.org/wiki/Gettysburg_Address"
  },
  {
    id: 144, name: "Polynesian Settlement of Hawaii", year: 1000, century: "11th", continent: "Oceania",
    category: "exploration", scale: "group",
    significance: "One of humanity's greatest feats of navigation",
    clues: ["Ancient navigators crossed thousands of miles of open ocean using only the stars", "Double-hulled canoes carried families, plants, and animals to new islands", "They settled the most remote inhabited islands on Earth", "Polynesian voyagers reached the Hawaiian Islands using celestial navigation"],
    funFact: "Polynesian navigators could detect islands beyond the horizon by reading wave patterns, cloud formations, and bird flight paths.",
    wikiUrl: "https://en.wikipedia.org/wiki/Polynesian_navigation"
  },
  {
    id: 145, name: "Invention of the Telegraph", year: 1837, century: "19th", continent: "North America",
    category: "science", scale: "individual",
    significance: "First electrical telecommunication system",
    clues: ["Messages could travel faster than any horse or ship for the first time", "Dots and dashes replaced written letters", "The first message asked 'What hath God wrought?'", "Samuel Morse's invention sent electrical signals through wires"],
    funFact: "The famous first message 'What hath God wrought?' was chosen by the daughter of the Commissioner of Patents, not by Morse.",
    wikiUrl: "https://en.wikipedia.org/wiki/Electrical_telegraph"
  },
  {
    id: 146, name: "Genghis Khan Unites the Mongols", year: 1206, century: "13th", continent: "Asia",
    category: "war", scale: "mass",
    significance: "Created the largest contiguous land empire in history",
    clues: ["A boy who was once a slave became the ruler of the largest land empire ever", "His cavalry conquered from China to Eastern Europe", "He established a code of laws and a postal system across his realm", "Temüjin was proclaimed universal ruler of the Mongol tribes"],
    funFact: "About 0.5% of the world's male population — roughly 16 million men — are descended from Genghis Khan.",
    wikiUrl: "https://en.wikipedia.org/wiki/Genghis_Khan"
  },
  {
    id: 147, name: "Discovery of the Tomb of Tutankhamun", year: 1922, century: "20th", continent: "Africa",
    category: "exploration", scale: "group",
    significance: "Most intact royal tomb ever found in Egypt",
    clues: ["An archaeologist found a sealed door after years of searching", "Golden treasures filled four chambers", "'Wonderful things' were the first words spoken upon looking inside", "Howard Carter discovered a boy pharaoh's untouched burial chamber"],
    funFact: "Carter's canary was eaten by a cobra on the day of the discovery — Egyptians saw it as the pharaoh's curse protecting the tomb.",
    wikiUrl: "https://en.wikipedia.org/wiki/KV62"
  },
  {
    id: 148, name: "Haymarket Affair", year: 1886, century: "19th", continent: "North America",
    category: "revolution", scale: "group",
    significance: "Key event in the labor movement, origin of May Day",
    clues: ["Workers demanding an 8-hour workday clashed with police", "A bomb was thrown, leading to chaos and gunfire", "Eight anarchists were tried, though the bomber was never identified", "This Chicago labor protest led to May Day becoming International Workers' Day"],
    funFact: "May Day (May 1st) is celebrated as International Workers' Day worldwide because of this event — except in the US, which chose a different date.",
    wikiUrl: "https://en.wikipedia.org/wiki/Haymarket_affair"
  },
  {
    id: 149, name: "Teotihuacan at Its Peak", year: 450, century: "5th", continent: "North America",
    category: "culture", scale: "mass",
    significance: "Largest city in the pre-Columbian Americas",
    clues: ["A city of 125,000 people thrived in central Mexico", "The Pyramid of the Sun was the third-largest pyramid in the world", "The Avenue of the Dead stretched for miles through the city", "This ancient Mexican metropolis was already a ruin when the Aztecs found it"],
    funFact: "The Aztecs named it Teotihuacan ('the place where the gods were created') because even they didn't know who built it.",
    wikiUrl: "https://en.wikipedia.org/wiki/Teotihuacan"
  },
  {
    id: 150, name: "Galileo's Dialogue Published", year: 1632, century: "17th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "Argued for the Copernican heliocentric model",
    clues: ["A scientist published a dialogue comparing two models of the universe", "The character defending the old view was named 'Simplicio'", "The Pope felt personally mocked and ordered the author arrested", "Galileo's book arguing for a Sun-centered universe led to his trial"],
    funFact: "The Pope was furious because Galileo put some of the Pope's own arguments into the mouth of 'Simplicio' (the simpleton).",
    wikiUrl: "https://en.wikipedia.org/wiki/Dialogue_Concerning_the_Two_Chief_World_Systems"
  },
  {
    id: 151, name: "Treaty of Waitangi", year: 1840, century: "19th", continent: "Oceania",
    category: "politics", scale: "mass",
    significance: "Founding document of New Zealand",
    clues: ["A treaty between indigenous people and colonizers is still debated today", "Different language versions said different things, leading to conflict", "Māori chiefs signed an agreement with the British Crown", "This treaty is considered the founding document of New Zealand"],
    funFact: "The Māori and English versions of the treaty said significantly different things — a source of conflict that continues to this day.",
    wikiUrl: "https://en.wikipedia.org/wiki/Treaty_of_Waitangi"
  },
  {
    id: 152, name: "Assassination of JFK", year: 1963, century: "20th", continent: "North America",
    category: "politics", scale: "individual",
    significance: "Shocked the world and spawned decades of conspiracy theories",
    clues: ["A young president was killed in a motorcade", "The event was captured on amateur film", "The Warren Commission concluded a lone gunman was responsible", "President Kennedy was assassinated in Dallas, Texas"],
    funFact: "The Zapruder film of the assassination was purchased by Life magazine for $150,000 — equivalent to about $1.5 million today.",
    wikiUrl: "https://en.wikipedia.org/wiki/Assassination_of_John_F._Kennedy"
  },
  {
    id: 153, name: "Battle of Midway", year: 1942, century: "20th", continent: "Oceania",
    category: "war", scale: "mass",
    significance: "Turning point of the Pacific War in WWII",
    clues: ["Codebreakers gave the US Navy a crucial advantage", "Four Japanese aircraft carriers were sunk in a single day", "This naval battle turned the tide of war in the Pacific", "American dive bombers caught the Japanese fleet at a vulnerable moment near a Pacific atoll"],
    funFact: "The battle was won partly because American codebreakers tricked Japan into confirming their target by sending a fake message about a water shortage.",
    wikiUrl: "https://en.wikipedia.org/wiki/Battle_of_Midway"
  },
  {
    id: 154, name: "End of the Ottoman Empire", year: 1922, century: "20th", continent: "Asia",
    category: "politics", scale: "mass",
    significance: "End of a 600-year empire spanning three continents",
    clues: ["A 600-year-old empire was abolished and replaced by a republic", "The last sultan was smuggled out of his capital in an ambulance", "Mustafa Kemal transformed the new nation with radical reforms", "The Ottoman Caliphate ended and modern Turkey was born"],
    funFact: "The last Ottoman Sultan, Mehmed VI, was so afraid for his life that he was smuggled out of Istanbul in a British ambulance.",
    wikiUrl: "https://en.wikipedia.org/wiki/Dissolution_of_the_Ottoman_Empire"
  },
  {
    id: 155, name: "Deepwater Horizon Oil Spill", year: 2010, century: "21st", continent: "North America",
    category: "disaster", scale: "mass",
    significance: "Largest marine oil spill in history",
    clues: ["An offshore drilling rig exploded, killing 11 workers", "Oil gushed into the ocean for 87 days before being sealed", "4.9 million barrels of oil contaminated the Gulf of Mexico", "BP's drilling disaster in the Gulf of Mexico was the worst oil spill in US history"],
    funFact: "The well was finally sealed by pumping mud and cement — a procedure called 'top kill' that had never been attempted at such depth.",
    wikiUrl: "https://en.wikipedia.org/wiki/Deepwater_Horizon_oil_spill"
  },
  {
    id: 156, name: "Invention of Paper in China", year: 105, century: "2nd", continent: "Asia",
    category: "science", scale: "individual",
    significance: "Revolutionized record-keeping and communication",
    clues: ["A court official improved a process using bark, hemp, and water", "Before this invention, bamboo strips and silk were used for writing", "This invention took over a thousand years to reach Europe", "Cai Lun refined the process of making a writing material from plant fibers"],
    funFact: "Paper didn't reach Europe until the 12th century — over 1,000 years after its invention in China.",
    wikiUrl: "https://en.wikipedia.org/wiki/History_of_paper"
  },
  {
    id: 157, name: "Watergate Scandal", year: 1972, century: "20th", continent: "North America",
    category: "politics", scale: "group",
    significance: "Led to the only resignation of a US president",
    clues: ["A break-in at a political office led to a constitutional crisis", "Secret recordings proved the president was involved in a cover-up", "'Follow the money' became the most famous advice in journalism", "Nixon resigned rather than face impeachment over a Washington DC break-in"],
    funFact: "The burglars were caught partly because a security guard noticed tape on a door lock — placed there to keep it from latching.",
    wikiUrl: "https://en.wikipedia.org/wiki/Watergate_scandal"
  },
  {
    id: 158, name: "Unification of Germany", year: 1871, century: "19th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "Created the German Empire",
    clues: ["A 'blood and iron' chancellor united dozens of states into one nation", "Victory in war against France provided the final push", "The new empire was proclaimed in the enemy's palace", "Bismarck created a unified German Empire at Versailles"],
    funFact: "The German Empire was deliberately proclaimed in the Hall of Mirrors at Versailles — a humiliation France would repay in 1919.",
    wikiUrl: "https://en.wikipedia.org/wiki/Unification_of_Germany"
  },
  {
    id: 159, name: "Launch of Sputnik", year: 1957, century: "20th", continent: "Europe",
    category: "science", scale: "group",
    significance: "First artificial satellite, began the Space Race",
    clues: ["A beeping metal sphere orbited the Earth", "The space age began with a basketball-sized satellite", "Americans were shocked when they heard the signal from above", "The Soviet Union launched the first artificial satellite into orbit"],
    funFact: "Sputnik's famous 'beep-beep' signal could be picked up by amateur radio operators worldwide — terrifying Americans.",
    wikiUrl: "https://en.wikipedia.org/wiki/Sputnik_1"
  },
  {
    id: 160, name: "Hernán Cortés Meets Montezuma", year: 1519, century: "16th", continent: "North America",
    category: "exploration", scale: "group",
    significance: "First meeting between Spanish and Aztec leaders",
    clues: ["A conquistador entered a city on a lake and was received as a guest", "The Aztec ruler may have believed the visitor was a returning god", "Gold and chocolate were exchanged between two civilizations", "A Spanish explorer was welcomed into the Aztec capital of Tenochtitlan"],
    funFact: "Montezuma reportedly served Cortés chocolate — the first European encounter with what would become the world's favorite treat.",
    wikiUrl: "https://en.wikipedia.org/wiki/Spanish_conquest_of_the_Aztec_Empire"
  },
  {
    id: 161, name: "First Female Spacewalk", year: 1984, century: "20th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "First woman to walk in space",
    clues: ["A cosmonaut became the first woman to perform an EVA", "She spent 3 hours and 35 minutes outside the spacecraft", "This happened 21 years after the first woman in space", "Svetlana Savitskaya stepped outside the Salyut 7 space station"],
    funFact: "Before her spacewalk, her male colleagues jokingly presented her with an apron — she later said she was not amused.",
    wikiUrl: "https://en.wikipedia.org/wiki/Svetlana_Savitskaya"
  },
  {
    id: 162, name: "Siege of Masada", year: 73, century: "1st", continent: "Asia",
    category: "war", scale: "group",
    significance: "Last stand of Jewish rebels against Rome",
    clues: ["960 Jewish rebels held out atop a desert fortress", "The Romans built a massive ramp to breach the walls", "Rather than surrender, the defenders chose mass suicide", "Jewish zealots made their last stand against Rome at a Dead Sea fortress"],
    funFact: "Israeli soldiers used to take their oath of allegiance at Masada with the phrase 'Masada shall not fall again.'",
    wikiUrl: "https://en.wikipedia.org/wiki/Siege_of_Masada"
  },
  {
    id: 163, name: "Great Schism of Christianity", year: 1054, century: "11th", continent: "Europe",
    category: "culture", scale: "mass",
    significance: "Split Christianity into Catholic and Orthodox churches",
    clues: ["A religious disagreement split a faith in two", "East and West excommunicated each other", "The Pope and the Patriarch could not agree on authority", "Christianity divided into Roman Catholic and Eastern Orthodox churches"],
    funFact: "The mutual excommunications of 1054 were not officially lifted until 1965 — over 900 years later.",
    wikiUrl: "https://en.wikipedia.org/wiki/East%E2%80%93West_Schism"
  },
  {
    id: 164, name: "Discovery of the Higgs Boson", year: 2012, century: "21st", continent: "Europe",
    category: "science", scale: "group",
    significance: "Confirmed the mechanism that gives particles mass",
    clues: ["A particle predicted 50 years earlier was finally detected", "The world's largest machine was built to find it", "It was nicknamed 'the God particle' (to the physicist's annoyance)", "CERN's Large Hadron Collider confirmed the existence of this fundamental particle"],
    funFact: "Peter Higgs was so camera-shy that when CERN announced the discovery, he snuck away to have lunch alone.",
    wikiUrl: "https://en.wikipedia.org/wiki/Higgs_boson"
  },
  {
    id: 165, name: "Haiti Earthquake", year: 2010, century: "21st", continent: "North America",
    category: "disaster", scale: "mass",
    significance: "Devastating earthquake killing over 200,000 people",
    clues: ["A magnitude 7.0 earthquake struck the poorest country in the Western Hemisphere", "Over 200,000 people died and 1.5 million were displaced", "The presidential palace collapsed along with most government buildings", "Port-au-Prince was nearly destroyed in January 2010"],
    funFact: "Haiti had not experienced a major earthquake in over 200 years — buildings were not built to withstand seismic activity.",
    wikiUrl: "https://en.wikipedia.org/wiki/2010_Haiti_earthquake"
  },
  {
    id: 166, name: "Russo-Japanese War", year: 1905, century: "20th", continent: "Asia",
    category: "war", scale: "mass",
    significance: "First modern victory of an Asian power over a European one",
    clues: ["An Asian navy destroyed a European fleet that had sailed halfway around the world", "This was the first war to use modern battleships, mines, and machine guns extensively", "The victory shocked the world and inspired anti-colonial movements", "Japan defeated Russia at the Battle of Tsushima"],
    funFact: "Russia's Baltic Fleet sailed 18,000 miles over seven months to reach the battle — only to be destroyed in just two days.",
    wikiUrl: "https://en.wikipedia.org/wiki/Russo-Japanese_War"
  },
  {
    id: 167, name: "Berlin Airlift", year: 1948, century: "20th", continent: "Europe",
    category: "politics", scale: "mass",
    significance: "Western allies supplied West Berlin by air during Soviet blockade",
    clues: ["Planes landed every few minutes to supply a besieged city", "A pilot became known as the 'Candy Bomber' for dropping sweets to children", "Over 200,000 flights delivered food and fuel in 11 months", "Western allies flew supplies into West Berlin when the Soviets blocked all ground access"],
    funFact: "Pilot Gail Halvorsen started dropping candy bars with tiny parachutes to children — inspiring other pilots to join in.",
    wikiUrl: "https://en.wikipedia.org/wiki/Berlin_Blockade"
  },
  {
    id: 168, name: "Captain Cook Reaches Australia", year: 1770, century: "18th", continent: "Oceania",
    category: "exploration", scale: "group",
    significance: "European discovery of Australia's east coast",
    clues: ["A British naval expedition claimed a vast southern land for the Crown", "Indigenous peoples who had lived there for 65,000 years watched ships arrive", "The naturalist Joseph Banks collected thousands of plant specimens", "Captain James Cook charted the east coast of Australia"],
    funFact: "Cook originally named it 'New South Wales' — Botany Bay was named for the extraordinary number of plants Banks collected there.",
    wikiUrl: "https://en.wikipedia.org/wiki/James_Cook"
  },
  {
    id: 169, name: "Invention of Photography", year: 1839, century: "19th", continent: "Europe",
    category: "science", scale: "individual",
    significance: "First practical photographic process",
    clues: ["Light was captured and fixed permanently on a surface for the first time", "The exposure time for the first images was about 8 hours", "A Frenchman announced his process to the French Academy of Sciences", "Daguerre's invention froze moments in time forever"],
    funFact: "The oldest surviving photograph, taken by Niépce in 1826, required an 8-hour exposure — the sun moved across the sky during the shot.",
    wikiUrl: "https://en.wikipedia.org/wiki/Daguerreotype"
  },
  {
    id: 170, name: "Transatlantic Slave Trade Begins", year: 1526, century: "16th", continent: "Africa",
    category: "politics", scale: "mass",
    significance: "Beginning of the largest forced migration in history",
    clues: ["Millions of people were forcibly transported across an ocean", "Ships packed hundreds of captives below deck in horrific conditions", "This trade lasted over 300 years and involved 12.5 million people", "The Middle Passage brought enslaved Africans to the Americas"],
    funFact: "An estimated 1.8 million Africans died during the Middle Passage — roughly 15% of those who were forced onto ships.",
    wikiUrl: "https://en.wikipedia.org/wiki/Atlantic_slave_trade"
  },
];

export default events;