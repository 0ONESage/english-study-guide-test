import json

data = {
  "works": [
    {
      "id": "cask-of-amontillado",
      "title": "The Cask of Amontillado",
      "author": "Edgar Allan Poe",
      "type": "Short Story",
      "year": 1846,
      "protagonist": "Montresor \u2013 seeks perfect, unpunished revenge against Fortunato for an unnamed insult.",
      "antagonist": "Fortunato \u2013 his pride and arrogance make him the target; ironically he is also the obstacle to Montresor's peace of mind.",
      "emotionalHeight": "The moment Fortunato's drunken laughter shifts to desperate pleading ('For the love of God, Montresor!') as the final stone is set in place.",
      "simileOrMetaphor": "Metaphor: The Montresor family motto 'Nemo me impune lacessit' (No one insults me with impunity) mirrors the entire plot \u2013 the family crest of a foot crushing a serpent that bites back foreshadows the revenge.",
      "irony": "Dramatic irony throughout: the reader knows Montresor's murderous intent while Fortunato remains oblivious. Verbal irony: Montresor repeatedly pretends to care for Fortunato's health ('Your health is precious') while leading him to death. Situational irony: Fortunato's name means 'the fortunate one,' yet he is the victim.",
      "pointOfView": "First-person narrator \u2013 Montresor, an unreliable narrator recounting the murder 50 years later.",
      "allusions": "Freemasonry allusion: Fortunato's Masonic hand gesture and Montresor's trowel response \u2013 foreshadowing the literal masonry (walling him in). Allusion to the Catacombs of Paris in the underground bone-lined setting.",
      "symbolism": [
        {
          "symbol": "The carnival/Mardi Gras",
          "meaning": "Disguise, chaos, and moral disorder \u2013 the perfect cover for murder."
        },
        {
          "symbol": "Fortunato's jester costume",
          "meaning": "He is literally the fool being played."
        },
        {
          "symbol": "The Amontillado wine",
          "meaning": "False promise \u2013 used as bait to lead Fortunato to his doom."
        },
        {
          "symbol": "The catacombs",
          "meaning": "Death and the underworld \u2013 Fortunato descends into his own grave."
        },
        {
          "symbol": "The trowel",
          "meaning": "The literal murder weapon, ironic double-meaning with Freemasonry."
        }
      ],
      "characterQuote": {
        "quote": "For the love of God, Montresor!",
        "speaker": "Fortunato",
        "meaning": "The only moment Fortunato begs. Montresor's chilling echo \u2013 'Yes, for the love of God' \u2013 shows he feels nothing. The quote captures the story's horror: a man pleading in the name of a God who will not save him."
      },
      "conflict": "Person vs. Person \u2013 Montresor's obsessive need for revenge against Fortunato. Also Person vs. Self \u2013 Montresor's heart 'grew sick' at the end, suggesting unresolved guilt beneath his facade of satisfaction.",
      "imagery": "Gothic/sensory imagery of dripping catacombs, nitre on walls 'hanging like moss,' bone walls, flickering torchlight, and the jingling of Fortunato's jester bells fading into silence.",
      "setting": "Italy, during the carnival season (likely 18th century). The action moves from the festive streets into underground catacombs beneath the Montresor palazzo.",
      "themes": [
        "Revenge and its moral cost",
        "Pride and vanity as fatal flaws",
        "Deception and manipulation",
        "Impunity and guilt",
        "The gothic horror of the unseen"
      ],
      "hyperboles": [
        "The thousand injuries of Fortunato I had borne \u2013 an exaggeration of the grievances Montresor has catalogued.",
        "'I surpassed them [screams] in volume and in strength' \u2013 hyperbolic bravado about his own cruelty."
      ],
      "historicalContext": "Reflects Poe's fascination with secret societies and psychological horror in the 1840s, detached from specific political events.",
      "relationships": [
        {
          "source": "Montresor",
          "target": "Fortunato",
          "type": "enemies",
          "label": "murderer of"
        },
        {
          "source": "Fortunato",
          "target": "Montresor",
          "type": "enemies",
          "label": "unsuspecting victim of"
        }
      ]
    },
    {
      "id": "the-lottery",
      "title": "The Lottery",
      "author": "Shirley Jackson",
      "type": "Short Story",
      "year": 1948,
      "protagonist": "The Village collectively; Tessie Hutchinson emerges as protagonist when she draws the marked slip.",
      "antagonist": "Tradition itself \u2013 the nameless, mindless ritual of the lottery. Old Man Warner as its most vocal defender.",
      "emotionalHeight": "The moment Tessie's family is selected and she cries 'It isn't fair, it isn't right!' \u2013 followed immediately by the stoning.",
      "simileOrMetaphor": "Simile: 'The lottery was conducted\u2014as were the square dances, the teen club, the Halloween program\u2014by Mr. Summers, who had time and energy to devote to civic activities.' The bland listing of the lottery alongside social events is a devastating metaphor for normalized violence.",
      "irony": "Massive situational irony: the title 'lottery' implies winning a prize; the winner is killed. The cheerful, ordinary summer setting contrasts with ritual murder. Dramatic irony: the reader senses dread while the villagers act as if it's routine.",
      "pointOfView": "Third-person limited omniscient \u2013 detached, matter-of-fact narrator that mirrors the community's numbness.",
      "allusions": "Allusions to ancient scapegoat rituals and harvest sacrifice traditions across many cultures. The black box is a possible allusion to Pandora's box.",
      "symbolism": [
        {
          "symbol": "The black box",
          "meaning": "Worn-out tradition \u2013 old, broken, yet unquestioningly maintained."
        },
        {
          "symbol": "The lottery itself",
          "meaning": "Blind adherence to tradition regardless of harm."
        },
        {
          "symbol": "Stones",
          "meaning": "Communal violence \u2013 children collect them innocently, foreshadowing the murder."
        },
        {
          "symbol": "June setting/summer solstice",
          "meaning": "Ancient fertility/sacrifice rites tied to harvest seasons."
        }
      ],
      "characterQuote": {
        "quote": "It isn't fair, it isn't right.",
        "speaker": "Tessie Hutchinson",
        "meaning": "Her only protest comes after her own name is drawn \u2013 she accepted the tradition until it affected her. This exposes human moral cowardice: we challenge injustice only when it harms us personally."
      },
      "conflict": "Person vs. Society \u2013 Tessie vs. the village's unquestioned tradition. Society vs. Change \u2013 Old Man Warner's resistance to ending the ritual.",
      "imagery": "Vivid summer imagery (flowers, green grass, children playing) that starkly contrasts with the violence. The stones are described almost lovingly before being used as weapons.",
      "setting": "A small unnamed American village on a clear summer morning, June 27th. Modern enough to have a coal company but culturally frozen in ancient ritual.",
      "themes": [
        "Blind conformity and tradition",
        "Scapegoating and mob mentality",
        "The danger of unquestioned ritual",
        "Violence hidden beneath normalcy",
        "Social control"
      ],
      "hyperboles": [
        "Old Man Warner's claim 'There's always been a lottery' implies the ritual is eternal and immovable.",
        "The suggestion that abandoning the lottery would mean 'they'd want to go back to living in caves' is an absurd exaggeration by Warner."
      ],
      "historicalContext": "Written shortly after WWII, reflecting the era's shock at the Holocaust, conformity, and the dark side of small-town American life.",
      "relationships": [
        {
          "source": "Tessie Hutchinson",
          "target": "Mr. Summers",
          "type": "enemies",
          "label": "victim of"
        },
        {
          "source": "Mr. Summers",
          "target": "The Village",
          "type": "allies",
          "label": "ritual leader for"
        },
        {
          "source": "Old Man Warner",
          "target": "The Village",
          "type": "allies",
          "label": "voices tradition for"
        }
      ]
    },
    {
      "id": "a-worn-path",
      "title": "A Worn Path",
      "author": "Eudora Welty",
      "type": "Short Story",
      "year": 1941,
      "protagonist": "Phoenix Jackson \u2013 an elderly Black woman whose goal is to reach Natchez to obtain medicine for her ill grandson.",
      "antagonist": "The natural and social obstacles along the path \u2013 the wilderness, age, poverty, and racial condescension (the hunter who points a gun at her).",
      "emotionalHeight": "When Phoenix temporarily forgets why she made the journey, then suddenly remembers her grandson and the love that drives her \u2013 'I not going to forget him again, no, the whole enduring time.'",
      "simileOrMetaphor": "Simile: 'She walked slowly in the dark pine shadows, moving a little from side to side in her steps, with the balanced heaviness and lightness of a pendulum in a grandfather clock.' This captures both her age and the steady, timeless rhythm of her devotion. Simile: 'like a little puff of milkweed' when she falls in the ditch.",
      "irony": "Situational irony: Phoenix is the one described as confused and forgetful, yet her love and determination are the most reliable things in the story. The hunter who 'can't spare a dime' carries a dead bird and points a gun at an old woman. The 'charity case' label at the clinic ironically diminishes what is actually an act of profound love.",
      "pointOfView": "Third-person limited \u2013 close but external, as if observing Phoenix from nearby with great sympathy.",
      "allusions": "Phoenix's name alludes to the mythological phoenix bird that rises from ashes \u2013 symbolizing renewal and endurance. The journey echoes mythological quest narratives (like the Odyssey) and Christ-like sacrifice.",
      "symbolism": [
        {
          "symbol": "Phoenix's name",
          "meaning": "The mythological bird reborn from fire \u2013 her spirit and love cannot be destroyed by age or hardship."
        },
        {
          "symbol": "The worn path",
          "meaning": "Love repeated over and over until it carves a groove in the world; devotion made visible."
        },
        {
          "symbol": "The windmill toy",
          "meaning": "Hope and joy for the grandson \u2013 small, fragile, but worth the entire journey."
        },
        {
          "symbol": "Christmas setting",
          "meaning": "Gift-giving, sacrifice, and love; Phoenix's journey mirrors a pilgrimage."
        },
        {
          "symbol": "The scarecrow",
          "meaning": "Phoenix's momentary confusion and mortality; she dances with it and moves on."
        }
      ],
      "characterQuote": {
        "quote": "I not going to forget him again, no, the whole enduring time.",
        "speaker": "Phoenix Jackson",
        "meaning": "After a moment of memory lapse, this re-commitment captures the story's heart: Phoenix's love for her grandson is her entire reason for existing. 'The whole enduring time' resonates as a vow of eternal devotion."
      },
      "conflict": "Person vs. Nature \u2013 Phoenix fighting the physical obstacles of the wilderness. Person vs. Society \u2013 racial and age-based condescension she faces. Person vs. Self \u2013 her failing memory and aging body.",
      "imagery": "Rich sensory imagery: frozen December morning, pine shadows, mistletoe 'in a pearly cloud,' silver grass, oak trees whose shadows 'hung like curtains.' The contrast between the harsh wilderness and Phoenix's inner warmth.",
      "setting": "Rural Mississippi and the town of Natchez, in December (Christmas time), early 20th century. The journey follows a long country path through woods, fields, and swampland.",
      "themes": [
        "Unconditional love and sacrifice",
        "Endurance and dignity in old age",
        "Racial inequality in the American South",
        "The power of purpose over hardship",
        "Memory and identity"
      ],
      "hyperboles": [
        "'She was the oldest people I ever know' \u2013 Phoenix's self-description exaggerates her age comically, but also expresses genuine wonder at her own survival.",
        "The nurse's 'obstinate case' label for the grandson humorously understates what is clearly a dire chronic condition."
      ],
      "historicalContext": "Set in the rural South during the early 20th century, highlighting the enduring struggles and racism faced by African Americans post-Reconstruction.",
      "relationships": [
        {
          "source": "Phoenix Jackson",
          "target": "Grandson",
          "type": "allies",
          "label": "cares for"
        },
        {
          "source": "Phoenix Jackson",
          "target": "The Hunter",
          "type": "enemies",
          "label": "threatened by"
        }
      ]
    },
    {
      "id": "animal-farm",
      "title": "Animal Farm",
      "author": "George Orwell",
      "type": "Novella",
      "year": 1945,
      "protagonist": "The animals of Manor Farm collectively; Boxer the horse is the most sympathetic individual figure, representing the loyal working class. Old Major initiates the revolution.",
      "antagonist": "Napoleon the pig \u2013 a power-hungry leader who gradually becomes indistinguishable from the human oppressors he replaced.",
      "emotionalHeight": "When Boxer is taken away in a slaughterhouse van and the other animals realize too late where he's going. His lifelong motto 'I will work harder' and blind loyalty lead directly to his betrayal and death.",
      "simileOrMetaphor": "Metaphor: The entire farm is a sustained metaphor for the Soviet Union and Stalinist totalitarianism. Squealer 'could turn black into white' \u2013 a direct metaphor for propaganda's power to distort truth. 'Napoleon stood sternly surveying his audience' \u2013 animalistic language applied to pig-as-dictator.",
      "irony": "The central irony: the animals overthrow human oppression only to create an identical oppression under Napoleon. Situational irony: 'All Animals Are Equal' becomes 'but some animals are more equal than others.' The Seven Commandments are rewritten one by one \u2013 the reader sees this while the animals cannot.",
      "pointOfView": "Third-person omniscient \u2013 Orwell narrates as a detached observer, mirroring the fable/fairy tale tradition. The tone is deceptively simple, making the horror more effective.",
      "allusions": "Direct allegory to the Russian Revolution: Old Major = Karl Marx/Lenin, Napoleon = Stalin, Snowball = Trotsky, Mr. Jones = Tsar Nicholas II, Squealer = Soviet propaganda machine. The Battle of the Cowshed alludes to foreign interventions during the Russian Civil War.",
      "symbolism": [
        {
          "symbol": "The windmill",
          "meaning": "Industrialization and false promises of progress used to distract and exhaust workers."
        },
        {
          "symbol": "The Seven Commandments",
          "meaning": "The ideal of revolution \u2013 gradually corrupted to serve those in power."
        },
        {
          "symbol": "Boxer's 'I will work harder'",
          "meaning": "Blind loyalty to authority leading to self-destruction."
        },
        {
          "symbol": "The pigs walking on two legs",
          "meaning": "The ruling class becoming the oppressor they replaced."
        },
        {
          "symbol": "Sugarcandy Mountain",
          "meaning": "Religion as a tool to pacify workers with promises of an afterlife reward."
        }
      ],
      "characterQuote": {
        "quote": "All animals are equal, but some animals are more equal than others.",
        "speaker": "The final revised Commandment (Napoleon/pigs)",
        "meaning": "The most famous line in the novel. It encapsulates the hypocrisy of totalitarian regimes that use equality as a slogan while practicing hierarchy. The grammatical absurdity ('more equal') is Orwell's satirical masterstroke."
      },
      "conflict": "Person (Animal) vs. Society \u2013 the animals vs. human and then pig oppression. Person vs. Person \u2013 Napoleon vs. Snowball for control of the farm.",
      "imagery": "Pastoral imagery of the farm contrasting with growing dread: the green fields and harvest joy early in the novel give way to bitter cold, hunger, and executions. The blood of executed animals pooling before Napoleon's feet.",
      "setting": "Manor Farm (renamed Animal Farm), an allegorical English farm. Time is vague but mirrors 1917\u20131943 Soviet history.",
      "themes": [
        "Corruption of power",
        "Propaganda and manipulation of truth",
        "Class inequality and exploitation",
        "The failure of utopian idealism",
        "Blind obedience vs. critical thinking"
      ],
      "hyperboles": [
        "Squealer's production statistics: 'production of every class of foodstuff had increased by two hundred percent, three hundred percent, or five hundred percent' \u2013 wildly exaggerated propaganda.",
        "Old Major: 'Remove Man from the scene, and the root cause of hunger and overwork is abolished for ever' \u2013 idealistic overstatement."
      ],
      "historicalContext": "A direct allegory for the Russian Revolution of 1917 and the subsequent rise of Joseph Stalin's totalitarian regime.",
      "relationships": [
        {
          "source": "Napoleon",
          "target": "Snowball",
          "type": "enemies",
          "label": "exiles"
        },
        {
          "source": "Napoleon",
          "target": "Boxer",
          "type": "enemies",
          "label": "betrays"
        },
        {
          "source": "Old Major",
          "target": "All Animals",
          "type": "allies",
          "label": "inspires"
        },
        {
          "source": "Squealer",
          "target": "Napoleon",
          "type": "allies",
          "label": "propagandist for"
        }
      ]
    },
    {
      "id": "frankenstein",
      "title": "Frankenstein (Abridged)",
      "author": "Mary Shelley",
      "type": "Novel (Abridged)",
      "year": 1818,
      "protagonist": "Victor Frankenstein \u2013 his goal is scientific glory through creating life; later, to hunt and destroy his creation.",
      "antagonist": "The Creature \u2013 driven to revenge by Victor's abandonment. Victor himself is also an antagonist to the Creature, and to himself through his hubris.",
      "emotionalHeight": "Victor's wedding night: Elizabeth is murdered by the Creature while Victor frantically searches the wrong rooms. Victor's life is left utterly desolate \u2013 every person he loved is dead because of his creation.",
      "simileOrMetaphor": "Simile: 'My enthusiasm bore me onwards, like a hurricane' \u2013 capturing Victor's obsessive drive during creation. Metaphor: Victor calls the Creature 'the demoniacal corpse' and 'wretch' \u2013 dehumanizing his own creation and foreshadowing moral abandonment. The Creature compares himself to Adam but also to Satan: 'I ought to be thy Adam, but I am rather the fallen angel.'",
      "irony": "Situational irony: Victor creates life to benefit humanity but destroys everyone he loves. Dramatic irony: the reader understands the Creature's humanity and suffering while Victor refuses to. Irony of names: Frankenstein is often mistakenly used for the monster \u2013 it belongs to the creator, implicating him in the monster's acts.",
      "pointOfView": "Multi-layered first-person: framed through Captain Walton's letters, then Victor's narration, then the Creature's own account \u2013 creating an epistolary and nested narrative structure.",
      "allusions": "Title alludes to Prometheus (the full title is 'The Modern Prometheus'). Biblical allusion: the Creature to Adam and Satan (Paradise Lost is literally read by the Creature). Allusion to the Rime of the Ancient Mariner in Walton's Arctic voyage.",
      "symbolism": [
        {
          "symbol": "Fire",
          "meaning": "Knowledge and destruction \u2013 the Creature learns from fire, and the Promethean theft of divine fire parallels Victor's creation of life."
        },
        {
          "symbol": "The Arctic setting",
          "meaning": "Isolation, hubris taken to its extreme, the cold indifference of nature."
        },
        {
          "symbol": "The Creature's ugliness",
          "meaning": "Society's rejection of the 'other'; ugliness as a social construct rather than moral truth."
        },
        {
          "symbol": "The letters/journals",
          "meaning": "The attempt to preserve and justify one's actions; truth filtered through the teller."
        }
      ],
      "characterQuote": {
        "quote": "I, the miserable and the abandoned, am an abortion, to be spurned at, and kicked, and trampled on.",
        "speaker": "The Creature",
        "meaning": "The Creature's self-condemnation reflects not his nature but what Victor and society made him. It forces readers to question who the real monster is \u2013 the abandoned creation, or the creator who abandoned him."
      },
      "conflict": "Person vs. Self \u2013 Victor's guilt and obsession. Person vs. Person \u2013 Victor vs. the Creature in mutual pursuit. Person vs. Nature \u2013 Victor's defiance of natural limits of life and death.",
      "imagery": "Gothic imagery: stormy nights, lightning, cemeteries, decaying body parts, the blasted oak tree. Arctic wasteland as a final landscape of desolation. Sublime mountain scenery contrasts with Victor's inner turmoil.",
      "setting": "Geneva (Switzerland), Ingolstadt (Germany), Scotland, and the Arctic. Late 18th century. The story moves from domestic warmth to extreme isolation.",
      "themes": [
        "The dangers of unchecked ambition and 'playing God'",
        "Responsibility of a creator to creation",
        "Social rejection and the making of a monster",
        "Knowledge vs. wisdom",
        "Revenge and its cycle of destruction"
      ],
      "hyperboles": [
        "'Life and death appeared to me ideal bounds, which I alone should break through' \u2013 Victor's grandiose sense of destiny.",
        "'A new species would bless me as its creator and source' \u2013 extreme hyperbole of the glory Victor imagines."
      ],
      "historicalContext": "Written during the Industrial Revolution and the Romantic era, reflecting anxieties about unchecked scientific progress and godless creation.",
      "relationships": [
        {
          "source": "Victor Frankenstein",
          "target": "The Creature",
          "type": "enemies",
          "label": "creator/abandoner of"
        },
        {
          "source": "The Creature",
          "target": "Victor Frankenstein",
          "type": "enemies",
          "label": "tormentor of"
        },
        {
          "source": "Captain Walton",
          "target": "Victor Frankenstein",
          "type": "allies",
          "label": "rescues/listens to"
        }
      ]
    },
    {
      "id": "1984",
      "title": "1984",
      "author": "George Orwell",
      "type": "Novel",
      "year": 1949,
      "protagonist": "Winston Smith \u2013 a low-ranking Party member who seeks truth, freedom, and love in a totalitarian state.",
      "antagonist": "The Party (Big Brother) and O'Brien \u2013 Winston's torturer, who represents the Party's absolute power over reality and the human mind.",
      "emotionalHeight": "Room 101: Winston, broken by torture and facing his greatest fear (rats), betrays Julia by begging them to do it to her instead. The complete destruction of his humanity and resistance.",
      "simileOrMetaphor": "Metaphor: 'Big Brother is watching you' \u2013 Big Brother as omnipresent deity/parent figure. 'The telescreen' as a metaphor for state surveillance in every intimate space. 'Doublethink' itself is a metaphor for the Party's ability to hold two contradictory beliefs simultaneously.",
      "irony": "The Ministry of Truth produces lies. The Ministry of Love tortures people. The Ministry of Peace wages war. The Party slogan 'Freedom is Slavery' is a central irony. Winston's 'safe' diary-writing is monitored from the start.",
      "pointOfView": "Third-person close/limited \u2013 follows Winston exclusively, creating claustrophobic intimacy with his paranoia.",
      "allusions": "References to totalitarian regimes (Nazi Germany, Stalinist USSR). The title alludes to the year Orwell wrote it (1948) reversed. Emmanuel Goldstein alludes to Trotsky. The Party hymn and Two Minutes Hate allude to Nazi rallies.",
      "symbolism": [
        {
          "symbol": "Big Brother",
          "meaning": "The face of totalitarianism \u2013 simultaneously father, protector, and torturer."
        },
        {
          "symbol": "The paperweight",
          "meaning": "The fragile, beautiful past Winston tries to preserve; it shatters when the Thought Police arrive."
        },
        {
          "symbol": "The telescreen",
          "meaning": "Constant surveillance and the erasure of private life."
        },
        {
          "symbol": "Room 101",
          "meaning": "The ultimate psychological breaking point \u2013 everyone's deepest personal fear weaponized."
        },
        {
          "symbol": "Newspeak",
          "meaning": "The reduction of language to eliminate the capacity for rebellious thought."
        }
      ],
      "characterQuote": {
        "quote": "If you want a picture of the future, imagine a boot stamping on a human face \u2014 forever.",
        "speaker": "O'Brien",
        "meaning": "The Party's true goal is not comfort or progress but power for its own sake. O'Brien speaks with pride \u2013 this is not a warning but a celebration. It is the novel's most chilling articulation of pure totalitarianism."
      },
      "conflict": "Person vs. Society \u2013 Winston vs. the Party's total control. Person vs. Self \u2013 Winston's struggle to maintain his own sanity and humanity. Person vs. Person \u2013 Winston vs. O'Brien.",
      "imagery": "Constant imagery of decay: the bombed-out prole quarters, the Ministry buildings like 'pyramids of white concrete,' stale Victory Gin, and the grey overalls of workers. The golden country of Winston's dreams contrasts sharply with the grey real world.",
      "setting": "Airstrip One (formerly England), in the super-state Oceania. The year is roughly 1984 \u2013 a near-future dystopia. Features omnipresent telescreens, propaganda posters, and perpetual war.",
      "themes": [
        "Totalitarianism and the abuse of power",
        "Surveillance and loss of privacy",
        "The manipulation of truth and history",
        "Psychological torture and breaking the human spirit",
        "Love and resistance as acts of rebellion"
      ],
      "hyperboles": [
        "'The Party told you to reject the evidence of your eyes and ears. It was their most essential command.' \u2013 The Party's demands require impossible hyperbolic denial of reality.",
        "The claim that the Party has always been at war with the same enemy \u2013 an ongoing hyperbolic rewriting of history."
      ],
      "historicalContext": "Written in 1948, it extrapolates the horrors of World War II totalitarianism (Nazi Germany, Stalinist Russia) into a dystopian future.",
      "relationships": [
        {
          "source": "Winston Smith",
          "target": "Julia",
          "type": "allies",
          "label": "lover of"
        },
        {
          "source": "Winston Smith",
          "target": "O'Brien",
          "type": "enemies",
          "label": "tortured by"
        },
        {
          "source": "O'Brien",
          "target": "Big Brother",
          "type": "allies",
          "label": "serves"
        }
      ]
    },
    {
      "id": "brave-new-world",
      "title": "Brave New World",
      "author": "Aldous Huxley",
      "type": "Novel",
      "year": 1932,
      "protagonist": "Bernard Marx initially; John 'the Savage' becomes the true protagonist \u2013 he seeks authentic human experience, love, and meaning in a world engineered for shallow happiness.",
      "antagonist": "The World State and its conditioning system. Mustapha Mond as its most articulate defender. Soma (the drug) as a symbol of the antagonistic force numbing all resistance.",
      "emotionalHeight": "John the Savage's mother Linda dies in a soma-induced stupor surrounded by indifferent Delta children. John's grief and rage are incomprehensible to the conditioned citizens around him.",
      "simileOrMetaphor": "Metaphor: Huxley's title (from Shakespeare's The Tempest: 'O brave new world, that has such people in't') is deeply ironic \u2013 Miranda's wonder at humanity is inverted into horror. 'Everybody belongs to everybody else' is both a slogan and a metaphor for the erasure of personal identity.",
      "irony": "The 'happiness' of the World State is achieved by eliminating art, love, religion, and family \u2013 everything that makes happiness meaningful. John, raised on Shakespeare and human suffering, is the only truly feeling person \u2013 and he is deemed dangerous. The irony: a world that optimizes for happiness produces nothing worth being happy about.",
      "pointOfView": "Third-person omniscient \u2013 Huxley moves between multiple characters to expose the full width of his dystopia.",
      "allusions": "Title from Shakespeare's The Tempest (Act V). Henry Ford is worshipped as a deity \u2013 'Our Ford' \u2013 alluding to industrialization and mass production. The Bokanovsky Process alludes to assembly-line human creation. References to Freudian psychology throughout (conditioning, repression).",
      "symbolism": [
        {
          "symbol": "Soma",
          "meaning": "Instant gratification and the numbing of genuine emotion; pharmaceutical control."
        },
        {
          "symbol": "The Bokanovsky Process",
          "meaning": "Mass production of humans \u2013 the reduction of people to interchangeable parts."
        },
        {
          "symbol": "The Reservation",
          "meaning": "The 'natural' human world, flawed and suffering but authentic."
        },
        {
          "symbol": "Shakespeare's works",
          "meaning": "Art, complexity, suffering, and beauty \u2013 everything the World State has erased."
        },
        {
          "symbol": "John's self-flagellation",
          "meaning": "The only true emotion left: pain as proof of feeling in a world that has abolished suffering."
        }
      ],
      "characterQuote": {
        "quote": "But I don't want comfort. I want God, I want poetry, I want real danger, I want freedom, I want goodness. I want sin.",
        "speaker": "John the Savage",
        "meaning": "The novel's philosophical core: John demands the right to an authentic human existence, including suffering. Mustapha Mond calls it 'the right to be unhappy.' It is a profound rejection of a paradise that has removed everything that makes life meaningful."
      },
      "conflict": "Person vs. Society \u2013 John (and Bernard) vs. the World State's conditioning. Person vs. Self \u2013 John's inability to reconcile his Shakespearean ideals with the reality around him.",
      "imagery": "Sterile, bright, assembly-line imagery of the Hatchery contrasts with the mud, aging, and raw emotion of the Savage Reservation. The scent of perfume and synthetic music vs. the smell of animal and human reality.",
      "setting": "London and a Savage Reservation in New Mexico. Year 632 A.F. (After Ford \u2013 approximately 2540 CE). A gleaming, technologically perfect world state.",
      "themes": [
        "Freedom vs. happiness and stability",
        "The dehumanizing effects of technology and conditioning",
        "Consumerism and shallow pleasure",
        "Art and suffering as essential to humanity",
        "Individual identity vs. social conformity"
      ],
      "hyperboles": [
        "'History is bunk' \u2013 the Director's dismissal of the entire human past in three words.",
        "The claim that with the Bokanovsky Process 'one ovary could produce thousands of individuals' \u2013 hyperbolic industrialization of human reproduction."
      ],
      "historicalContext": "Reflects 1930s anxieties about the rise of consumerism, mass production (Henry Ford), and the potential for a soulless, technologically engineered society.",
      "relationships": [
        {
          "source": "John the Savage",
          "target": "Bernard Marx",
          "type": "allies",
          "label": "brought to society by"
        },
        {
          "source": "John the Savage",
          "target": "Mustapha Mond",
          "type": "enemies",
          "label": "debates with"
        },
        {
          "source": "Bernard Marx",
          "target": "Mustapha Mond",
          "type": "enemies",
          "label": "exiled by"
        }
      ]
    },
    {
      "id": "a-tale-of-two-cities",
      "title": "A Tale of Two Cities",
      "author": "Charles Dickens",
      "type": "Novel",
      "year": 1859,
      "protagonist": "Charles Darnay \u2013 a French aristocrat who renounces his class; Sydney Carton \u2013 a dissolute lawyer who finds redemption through sacrifice.",
      "antagonist": "Madame Defarge \u2013 driven by personal vengeance, she represents the Revolution's descent into bloodlust. The corrupt French aristocracy and the guillotine system.",
      "emotionalHeight": "Sydney Carton's execution \u2013 he takes Darnay's place on the guillotine, dying with the famous line 'It is a far, far better thing that I do, than I have ever done.'",
      "simileOrMetaphor": "The novel opens with the most famous antithesis in literature: 'It was the best of times, it was the worst of times...' \u2013 a sustained metaphor for revolutionary contradiction. The wine cask spilling in the street (foreshadowing blood) is a powerful extended metaphor.",
      "irony": "Situational irony: Darnay, who renounced his aristocratic identity, is condemned precisely because of that identity. Sydney Carton, who appeared worthless and dissolute throughout, performs the novel's most heroic act. The Revolution that promised liberty delivers the Reign of Terror.",
      "pointOfView": "Third-person omniscient \u2013 Dickens moves across London and Paris, providing panoramic historical scope.",
      "allusions": "Direct historical allusion to the French Revolution (1789). The Bastille storming, Reign of Terror, and guillotine are historical facts woven into fiction. Allusion to the resurrection theme from Christian tradition ('I am the Resurrection and the Life' \u2013 Carton's final meditation).",
      "symbolism": [
        {
          "symbol": "The guillotine",
          "meaning": "Revolutionary justice corrupted into mass murder; the mechanization of death."
        },
        {
          "symbol": "The wine cask",
          "meaning": "Foreshadows the blood that will flow in the streets during the Revolution."
        },
        {
          "symbol": "Madame Defarge's knitting",
          "meaning": "The recording of names for execution \u2013 fate literally being woven into cloth."
        },
        {
          "symbol": "Resurrection",
          "meaning": "Central motif: Manette recalled to life, Carton's death giving Darnay new life, spiritual rebirth."
        },
        {
          "symbol": "The two cities (London/Paris)",
          "meaning": "Order vs. chaos, safety vs. danger, the contrast between two worlds at the same historical moment."
        }
      ],
      "characterQuote": {
        "quote": "It is a far, far better thing that I do, than I have ever done; it is a far, far better rest that I go to than I have ever known.",
        "speaker": "Sydney Carton (final words)",
        "meaning": "The novel's emotional climax. Carton, previously self-described as wasted and worthless, dies with profound peace. The quote redeems his entire character arc and frames sacrifice as the highest possible act of love."
      },
      "conflict": "Person vs. Society \u2013 Darnay vs. both English and French court systems. Person vs. Self \u2013 Carton's alcoholism and self-loathing vs. his capacity for love and heroism. Person vs. Person \u2013 the Defarges vs. the Darnay/Manette family.",
      "imagery": "Dickens uses dark, oppressive imagery for Paris during the Terror (blood-red skies, shadowy prisons, the relentless guillotine) and contrasts it with the relative calm of London. The footsteps echoing in the street as a motif for approaching doom.",
      "setting": "London and Paris, 1775\u20131793, during the years leading up to and through the French Revolution. The contrast between the two cities is central to the novel's structure.",
      "themes": [
        "Sacrifice and redemption",
        "Revolutionary justice vs. mob violence",
        "Resurrection and second chances",
        "Class inequality and social injustice",
        "Love as a transforming force"
      ],
      "hyperboles": [
        "The opening paragraph's series of antitheses ('It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness...') escalates to hyperbolic extremes.",
        "Madame Defarge's vengeance extending to all Evr\u00e9monde descendants \u2013 a hyperbolic and all-consuming hatred."
      ],
      "historicalContext": "Set against the backdrop of the French Revolution (1789), capturing the extreme social un-rest, the Reign of Terror, and the brutality of the guillotine.",
      "relationships": [
        {
          "source": "Sydney Carton",
          "target": "Charles Darnay",
          "type": "allies",
          "label": "dies for"
        },
        {
          "source": "Charles Darnay",
          "target": "Lucie Manette",
          "type": "allies",
          "label": "married to"
        },
        {
          "source": "Madame Defarge",
          "target": "Charles Darnay",
          "type": "enemies",
          "label": "seeks death of"
        }
      ]
    },
    {
      "id": "hamlet",
      "title": "Hamlet",
      "author": "William Shakespeare",
      "type": "Play (Tragedy)",
      "year": 1603,
      "protagonist": "Prince Hamlet \u2013 seeks to avenge his father's murder by his uncle Claudius while grappling with doubt, morality, and his own inaction.",
      "antagonist": "King Claudius \u2013 murdered Hamlet's father, usurped the throne, and married Gertrude. Hamlet's own indecision is an internal antagonist.",
      "emotionalHeight": "Ophelia's descent into madness and drowning, followed immediately by the graveyard scene \u2013 Hamlet realizing he loved her only after her death. Or: the final scene where virtually every main character dies.",
      "simileOrMetaphor": "Metaphor: 'To be, or not to be, that is the question' \u2013 existence itself framed as a binary choice. 'Denmark is a prison' \u2013 the kingdom as a place of confinement and corruption. Polonius's advice 'Neither a borrower nor a lender be' uses extended metaphor of financial dealings for human relationships.",
      "irony": "Dramatic irony: the audience knows Claudius is guilty long before Hamlet acts on it. Situational irony: Hamlet's plan to test Claudius with the play-within-a-play backfires into revealing himself. Hamlet kills Polonius thinking it is Claudius \u2013 unintended irony with devastating consequences.",
      "pointOfView": "Dramatic (no narrator) \u2013 Shakespeare presents multiple perspectives through soliloquy, giving direct access to Hamlet's interior monologue.",
      "allusions": "Classical allusion: Hamlet compares his father to Hyperion and Claudius to a satyr. The Ghost alludes to purgatory (Catholic doctrine). The Mousetrap play alludes to the idea of art as a mirror for truth. The gravedigger's scene alludes to memento mori tradition.",
      "symbolism": [
        {
          "symbol": "Yorick's skull",
          "meaning": "Mortality and the equalizing nature of death \u2013 even the most beloved are reduced to bone."
        },
        {
          "symbol": "The Ghost",
          "meaning": "The past's claim on the present; unresolved justice demanding action."
        },
        {
          "symbol": "Ophelia's flowers",
          "meaning": "Each flower she gives carries a traditional meaning (rosemary = remembrance, rue = regret) as she loses her sanity."
        },
        {
          "symbol": "The mousetrap play",
          "meaning": "Art as a vehicle for revealing truth; the play-within-a-play."
        },
        {
          "symbol": "Poison",
          "meaning": "Corruption that spreads invisibly \u2013 Claudius literally poisons the king through his ear, mirroring how he poisons the state."
        }
      ],
      "characterQuote": {
        "quote": "To be, or not to be, that is the question.",
        "speaker": "Hamlet",
        "meaning": "The most famous line in Western literature. Hamlet contemplates whether it is nobler to endure suffering passively or to act against it \u2013 but the question extends to existence itself: is life worth living? It captures Hamlet's paralysis between thought and action."
      },
      "conflict": "Person vs. Person \u2013 Hamlet vs. Claudius. Person vs. Self \u2013 Hamlet's intellectual paralysis and moral doubt. Person vs. Society \u2013 the corrupt Danish court that demands silence.",
      "imagery": "Pervasive imagery of rot and disease: 'Something is rotten in the state of Denmark.' Darkness and ghosts. Theatrical imagery (all the world as a stage). The imagery of ears and hearing (the poison through the ear; Polonius eavesdropping).",
      "setting": "Elsinore Castle, Denmark. Ambiguously medieval/Renaissance period. A claustrophobic court world of spying, performance, and political intrigue.",
      "themes": [
        "Revenge vs. moral conscience",
        "Appearance vs. reality / performance and deception",
        "Death and mortality",
        "Corruption and political power",
        "Indecision and the cost of inaction"
      ],
      "hyperboles": [
        "'I could be bounded in a nutshell and count myself a king of infinite space' \u2013 Hamlet's hyperbolic sense of his own boundless mind.",
        "Hamlet to Ophelia: 'I loved Ophelia: forty thousand brothers / Could not, with all their quantity of love, / Make up my sum.' \u2013 hyperbolic declaration of love after her death."
      ],
      "historicalContext": "Written during the transition from the Middle Ages to the Renaissance; reflects the period's tension between medieval blood-revenge and humanist intellectual doubt.",
      "relationships": [
        {
          "source": "Hamlet",
          "target": "Claudius",
          "type": "enemies",
          "label": "seeks revenge on"
        },
        {
          "source": "Claudius",
          "target": "Hamlet",
          "type": "enemies",
          "label": "plots to kill"
        },
        {
          "source": "Hamlet",
          "target": "Ghost",
          "type": "allies",
          "label": "avenges"
        },
        {
          "source": "Hamlet",
          "target": "Ophelia",
          "type": "allies",
          "label": "formerly loved by"
        }
      ]
    },
    {
      "id": "lord-of-the-flies",
      "title": "Lord of the Flies",
      "author": "William Golding",
      "type": "Novel",
      "year": 1954,
      "protagonist": "Ralph \u2013 represents civilization, order, and productive leadership.",
      "antagonist": "Jack \u2013 represents savagery, violence, and the desire for absolute power. The 'Beast' (human nature) is the overarching antagonist.",
      "emotionalHeight": "When Piggy is killed by the boulder released by Roger, and the conch is shattered, severing the last tie to the civilized world.",
      "simileOrMetaphor": "Metaphor: The island is a microcosm of human society, showing how quickly it deteriorates without laws. Metaphor: The 'Lord of the Flies' (pig's head) translates to Beelzebub, making it a metaphor for pure evil.",
      "irony": "Situational irony: The boys are rescued by a naval officer who scolds them for not acting like 'proper British boys,' ignoring the fact that his own adult world is engaged in a catastrophic war. Dramatic irony: The boys think there is a physical beast on the island, but the reader (and Simon) knows the true beast is within themselves.",
      "pointOfView": "Third-person omniscient, though mostly aligned with Ralph and later Simon.",
      "allusions": "Biblical allusions: The island resembles the Garden of Eden before the fall. Simon functions as a Christ figure. Lord of the Flies alludes to Beelzebub.",
      "symbolism": [
        {
          "symbol": "The Conch",
          "meaning": "Order, democracy, and rational discourse."
        },
        {
          "symbol": "Piggy's Glasses",
          "meaning": "Intellect, science, and clarity of vision."
        },
        {
          "symbol": "The Signal Fire",
          "meaning": "Hope of rescue and connection to civilization."
        },
        {
          "symbol": "The Lord of the Flies",
          "meaning": "The physical manifestation of the physical beast, a symbol of inherent human evil and savagery."
        },
        {
          "symbol": "Face Paint",
          "meaning": "The shedding of individual identity and morality, allowing the boys to act as savages without consequence."
        }
      ],
      "characterQuote": {
        "quote": "What are we? Humans? Or animals? Or savages?",
        "speaker": "Piggy",
        "meaning": "Piggy's desperate plea highlights the central conflict between civilization and savagery, attempting to use logic to reason with a mob that has abandoned it."
      },
      "conflict": "Person vs. Person \u2013 Ralph vs. Jack for leadership. Person vs. Self \u2013 The internal struggle between civilized conditioning and primal impulses. Person vs. Nature \u2013 Survival on an untamed island.",
      "imagery": "Vivid, sensory descriptions of the oppressive jungle heat, the brilliant colors of the island, and the gruesome, fly-covered pig's head on a stick.",
      "setting": "An uninhabited tropical island in the Pacific Ocean during a fictional wartime evacuation.",
      "themes": [
        "The inherent evil of human nature",
        "The fragility of civilization",
        "The loss of innocence",
        "Mob mentality vs. individuality",
        "The dark side of power"
      ],
      "hyperboles": [
        "Ralph weeping for 'the end of innocence, the darkness of man\u2019s heart' encompasses the tragedy of the entire human condition.",
        "The boys' chanting 'Kill the beast! Cut his throat! Spill his blood!' becomes a frenzy of total, primal hyperbole."
      ],
      "historicalContext": "Published post-WWII (1954), it reflects the Cold War anxiety about nuclear annihilation and Golding's belief in the inherent evil of humanity after witnessing war atrocities.",
      "relationships": [
        {
          "source": "Ralph",
          "target": "Jack",
          "type": "enemies",
          "label": "rivals"
        },
        {
          "source": "Jack",
          "target": "Piggy",
          "type": "enemies",
          "label": "bullies/causes death of"
        },
        {
          "source": "Ralph",
          "target": "Piggy",
          "type": "allies",
          "label": "protected by/advises"
        },
        {
          "source": "Simon",
          "target": "The Beast",
          "type": "enemies",
          "label": "discovers truth of"
        }
      ]
    }
  ]
}

with open("literary_data.json", "w") as f:
    json.dump(data, f, indent=2)

print(f"Generated data for {len(data['works'])} works")
for w in data['works']:
    print(f"  - {w['title']} by {w['author']}")
