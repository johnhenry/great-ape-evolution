/* Approximate selected fossil occurrences, not lineage origin/extinction dates.
 * Living ape endpoints use 0/0 to avoid equating a molecular split with a species age.
 * 'supported' describes broad clade membership; it never identifies a direct ancestor.
 * Image bodies, skin, hair and gait remain artistic interpretations. Reviewed 2026-10-01.
 */
window.TAXA = [
  {
    id: 'ankarapithecus', name: 'Ankarapithecus meteai', shortName: 'Ankarapithecus', group: 'pongine',
    startMa: 9.8, endMa: 9.8, anchorMa: 9.8, status: 'extinct', placement: 'uncertain',
    location: 'Central Anatolia, Türkiye',
    summary: 'A Miocene great ape represented mainly by skull, jaw and tooth material. It combines features unlike those of any living ape.',
    uncertainty: 'Shown near pongines as one hypothesis. Published interpretations also place it outside the living great-ape crown; it is not a demonstrated orangutan ancestor. The date represents the fossil locality, not a complete species duration.',
    reconstruction: 'A bold cartoon with exaggerated facial features. Highly interpretive whole body and walking pose; cranial evidence constrains the face more than the limbs or coat.',
    sourceIds: ['ankara1996', 'miocene2023', 'ankaraAge'], image: 'assets/ankarapithecus-cartoon.png', illustrationType: 'cartoon'
  },
  {
    id: 'sivapithecus', name: 'Sivapithecus spp.', shortName: 'Sivapithecus', group: 'pongine',
    startMa: 12.7, endMa: 8.5, anchorMa: 11.2, status: 'extinct', placement: 'supported',
    location: 'Siwalik region, Pakistan and India',
    summary: 'Several Miocene species with strong facial similarities to orangutans. Known postcranial anatomy indicates locomotion unlike that of living Pongo.',
    uncertainty: 'A broad pongine relationship is well supported; the exact position and any direct ancestor–descendant relationship are unresolved. This interval pools several species.',
    reconstruction: 'An interpretive reconstruction of the genus; limb proportions and gait must not simply copy a living orangutan.',
    sourceIds: ['siva2015'], image: 'assets/sivapithecus.png'
  },
  {
    id: 'gigantopithecus', name: 'Gigantopithecus blacki', shortName: 'Gigantopithecus', group: 'pongine',
    startMa: 2.3, endMa: 0.255, anchorMa: 1.5, status: 'extinct', placement: 'supported',
    location: 'Southern China',
    summary: 'A very large extinct pongine known chiefly from teeth and mandibles. Ancient enamel proteins support a relationship with the orangutan branch.',
    uncertainty: 'The youngest dated occurrence is about 255 ka; the estimated extinction window is 295–215 ka. Indopithecus giganteus is a separate, older South Asian taxon, not another name for G. blacki.',
    reconstruction: 'A deliberately simplified cartoon. Body size, posture, limb proportions and coat are especially speculative because a diagnostic body skeleton is unknown. Figure sizes are not to scale.',
    sourceIds: ['giga2024', 'giga2019', 'gigaTaxonomy'], image: 'assets/gigantopithecus-cartoon.png', illustrationType: 'cartoon'
  },
  {
    id: 'pongo', name: 'Pongo spp. / orangutans', shortName: 'Orangutan', group: 'pongine',
    startMa: 0, endMa: 0, anchorMa: 0, status: 'living', placement: 'supported',
    location: 'Borneo and Sumatra',
    summary: 'Living orangutans are three species in the genus Pongo. They are highly arboreal great apes with long arms and grasping feet.',
    uncertainty: 'This endpoint represents living orangutans, not the beginning of Pongo or the entire fossil orangutan lineage. Ancestral branch dates are estimates.',
    reconstruction: 'A representative living orangutan. Terrestrial rightward movement is an illustrative pose, not its principal mode of travel.',
    sourceIds: ['orangutan', 'apeGenomes'], image: 'assets/pongo.png'
  },
  {
    id: 'chororapithecus', name: 'Chororapithecus abyssinicus', shortName: 'Chororapithecus', group: 'gorillin',
    startMa: 8, endMa: 8, anchorMa: 8, status: 'extinct', placement: 'uncertain',
    location: 'Chorora Formation, Ethiopia',
    summary: 'An approximately eight-million-year-old ape known from a small sample of teeth with gorilla-like chewing adaptations.',
    uncertainty: 'A stem-gorilla affinity has been proposed, but dental similarity can evolve independently. It is not an established direct gorilla ancestor; older 10–10.5 Ma dates were revised.',
    reconstruction: 'A generalized cartoon ape, not a fossil-established likeness. Very speculative body, head outline, coat and gait. The teeth do not establish a gorilla-shaped skeleton.',
    sourceIds: ['chorora2016'], image: 'assets/chororapithecus-cartoon.png', illustrationType: 'cartoon'
  },
  {
    id: 'gorilla', name: 'Gorilla spp.', shortName: 'Gorilla', group: 'gorillin',
    startMa: 0, endMa: 0, anchorMa: 0, status: 'living', placement: 'supported',
    location: 'Equatorial Africa',
    summary: 'The living gorilla branch contains eastern and western gorillas. Genomes place it as sister to the branch containing Pan and humans.',
    uncertainty: 'The endpoint pools living Gorilla species. The deeper branch represents an inferred lineage, not an observed continuous fossil record.',
    reconstruction: 'Representative living gorilla in a terrestrial walking pose; individual, sex and species proportions vary.',
    sourceIds: ['gorillaGenome', 'gorillaZoo'], image: 'assets/gorilla.png'
  },
  {
    id: 'sahelanthropus', name: 'Sahelanthropus tchadensis', shortName: 'Sahelanthropus', group: 'hominin',
    startMa: 7, endMa: 6, anchorMa: 6.8, status: 'extinct', placement: 'uncertain',
    location: 'Chad, west-central Africa',
    summary: 'Among the earliest proposed hominins. Skull features and analyses of attributed limb bones have been interpreted as evidence of bipedalism combined with climbing.',
    uncertainty: 'Its exact relationship to the human–Pan split and details of locomotion remain debated. Postcranial studies in 2022 and 2026 add evidence but do not establish direct ancestry.',
    reconstruction: 'Highly interpretive body and gait, with small braincase and prominent brow; soft tissues and coat are unknown.',
    sourceIds: ['sahelSI', 'sahel2022', 'sahel2026'], image: 'assets/sahelanthropus.png'
  },
  {
    id: 'orrorin', name: 'Orrorin tugenensis', shortName: 'Orrorin', group: 'hominin',
    startMa: 6.2, endMa: 5.8, anchorMa: 6, status: 'extinct', placement: 'uncertain',
    location: 'Tugen Hills, Kenya',
    summary: 'A sparsely known early hominin candidate. Its femoral anatomy supports some bipedal capability, while other anatomy is consistent with climbing.',
    uncertainty: 'The fossil sample is limited. Habitual gait, relationships to other early hominins and direct ancestry are unresolved.',
    reconstruction: 'A stylized cartoon with exaggerated head and eyes. Face, coat and much of the body are conjectural; a walking pose should not imply a fully modern human stride.',
    sourceIds: ['orrorinSI'], image: 'assets/orrorin-cartoon.png', illustrationType: 'cartoon'
  },
  {
    id: 'ardipithecus', name: 'Ardipithecus ramidus', shortName: 'Ardipithecus', group: 'hominin',
    startMa: 4.4, endMa: 4.4, anchorMa: 4.4, status: 'extinct', placement: 'uncertain',
    location: 'Middle Awash and Gona, Ethiopia',
    summary: 'The partial skeleton nicknamed Ardi combines adaptations for upright movement with a grasping big toe and substantial climbing ability.',
    uncertainty: 'This node specifically depicts A. ramidus around 4.4 Ma, not the older A. kadabba. Its precise ancestral relationship to Australopithecus is not established.',
    reconstruction: 'Skeleton-informed but interpretive; gait differs from a modern human and skin, hair and facial soft tissues are uncertain.',
    sourceIds: ['ardiSI'], image: 'assets/ardipithecus.png'
  },
  {
    id: 'anamensis', name: 'Australopithecus anamensis', shortName: 'A. anamensis', group: 'hominin',
    startMa: 4.2, endMa: 3.8, anchorMa: 4.0, status: 'extinct', placement: 'uncertain',
    location: 'Kenya and Ethiopia, eastern Africa',
    summary: 'An early australopith with lower-leg anatomy supporting regular bipedal walking and forearms consistent with climbing. The 3.8-million-year-old MRD cranium preserves a small braincase and projecting face.',
    uncertainty: 'A close relationship to A. afarensis is widely proposed, but the two overlapped in time. The diagram does not establish simple replacement or a proven ancestor chain. Its relationship to Ardipithecus ramidus remains unresolved.',
    reconstruction: 'A deliberately stylized cartoon informed by fossil cranial and limb anatomy. Exaggerated eyes and head simplify the figure; coat, color, facial soft tissues and the exact walking pose are artistic choices, not preserved evidence.',
    sourceIds: ['anamensisSI', 'anamensis2019'], image: 'assets/anamensis-cartoon.png', illustrationType: 'cartoon'
  },
  {
    id: 'afarensis', name: 'Australopithecus afarensis', shortName: 'A. afarensis', group: 'hominin',
    startMa: 3.85, endMa: 2.95, anchorMa: 3.3, status: 'extinct', placement: 'uncertain',
    location: 'Ethiopia, Kenya and Tanzania',
    summary: 'Lucy’s species is known from a substantial fossil sample. It walked on two legs while retaining anatomy associated with climbing.',
    uncertainty: 'Hominin membership and bipedality are well supported. The dashed placement concerns its exact relationship to later branches, not whether it existed or walked upright.',
    reconstruction: 'Body proportions draw on fossil skeletons; sex differences, hair coverage, pigmentation and facial soft tissues are interpretive.',
    sourceIds: ['afarensisSI'], image: 'assets/afarensis.png'
  },
  {
    id: 'africanus', name: 'Australopithecus africanus', shortName: 'A. africanus', group: 'hominin',
    startMa: 3.3, endMa: 2.1, anchorMa: 2.8, status: 'extinct', placement: 'uncertain',
    location: 'South Africa',
    summary: 'A southern African australopith with a small brain, bipedal adaptations and climbing-related anatomy. The Taung Child is its famous early discovery.',
    uncertainty: 'Uses the conventional Smithsonian approximate range. Ages and taxonomic assignments of some cave fossils remain debated; ancestry relative to Homo and Paranthropus is unresolved.',
    reconstruction: 'Fossil-informed body with interpretive coat and soft tissues; one figure does not capture all variation.',
    sourceIds: ['africanusSI'], image: 'assets/africanus.png'
  },
  {
    id: 'paranthropus', name: 'Paranthropus spp.', shortName: 'Paranthropus', group: 'hominin',
    startMa: 2.75, endMa: 1.2, anchorMa: 2, status: 'extinct', placement: 'uncertain',
    location: 'Eastern and southern Africa',
    summary: 'A group of robust-jawed hominins, conventionally including P. aethiopicus, P. boisei and P. robustus. They overlapped in time with early Homo.',
    uncertainty: 'This genus-level interval pools species. A possible Nyayanga occurrence may be as old as 2.98 Ma. Relationships among robust forms are debated; the branch is not presented as ancestral to Homo sapiens.',
    reconstruction: 'Representative robust australopith, with a boisei-like chewing apparatus; cranial robustness does not establish a giant body.',
    sourceIds: ['paranthropusMuseum', 'paranthropus2026', 'boiseiSI'], image: 'assets/paranthropus.png'
  },
  {
    id: 'habilis', name: 'Homo habilis', shortName: 'H. habilis', group: 'hominin',
    startMa: 2.4, endMa: 1.4, anchorMa: 1.9, status: 'extinct', placement: 'uncertain',
    location: 'Eastern and southern Africa',
    summary: 'An early Homo taxon with a larger brain than many australopiths, but a body retaining a mosaic of earlier features. It overlapped with H. erectus.',
    uncertainty: 'The boundaries of H. habilis and its relationship to other early Homo remain disputed. Stone tools are not uniquely attributable to this species.',
    reconstruction: 'Limited associated body fossils make proportions and locomotor details less certain than in later Homo; soft tissues are interpretive.',
    sourceIds: ['habilisSI'], image: 'assets/habilis.png'
  },
  {
    id: 'erectus', name: 'Homo erectus (broad sense)', shortName: 'H. erectus', group: 'hominin',
    startMa: 1.89, endMa: 0.11, anchorMa: 1.25, status: 'extinct', placement: 'uncertain',
    location: 'Africa and Eurasia',
    summary: 'A long-lived, geographically widespread early human grouping with human-like leg proportions and effective terrestrial bipedalism.',
    uncertainty: 'Uses the Smithsonian range and broad grouping, including fossils some researchers separate as H. ergaster or other taxa. Later Homo relationships are schematic, not a demonstrated linear succession.',
    reconstruction: 'Body informed by early Homo skeletons; the long time span includes considerable variation. Hair coverage and skin details are interpretive.',
    sourceIds: ['erectusSI'], image: 'assets/erectus.png'
  },
  {
    id: 'heidelbergensis', name: 'Homo heidelbergensis (broad sense)', shortName: 'H. heidelbergensis', group: 'hominin',
    startMa: 0.7, endMa: 0.2, anchorMa: 0.5, status: 'extinct', placement: 'uncertain',
    location: 'Europe and Africa; wider assignments disputed',
    summary: 'A conventional label used for some large-brained Middle Pleistocene humans. The original named specimen is the Mauer mandible from Germany.',
    uncertainty: 'This broad grouping may not be a single coherent species. African and European fossils receive different names in competing classifications; it is not installed as the confirmed common ancestor of sapiens, Neanderthals and Denisovans.',
    reconstruction: 'A representative artistic Middle Pleistocene human, not a uniquely established species-wide face or body.',
    sourceIds: ['heidelSI', 'heidel2026'], image: 'assets/heidelbergensis.png'
  },
  {
    id: 'neanderthalensis', name: 'Homo neanderthalensis', shortName: 'Neanderthal', group: 'hominin',
    startMa: 0.4, endMa: 0.04, anchorMa: 0.12, status: 'extinct', placement: 'supported',
    location: 'Europe and western to central Asia',
    summary: 'A well-documented human lineage with a robust skeleton. Genomic evidence groups Neanderthals and Denisovans as closest relatives, and records interbreeding with H. sapiens.',
    uncertainty: 'The broad relationship is well supported; branching alone does not capture gene flow. The conventional range does not imply that every diagnostic feature appeared at once.',
    reconstruction: 'A fossil-informed, fully upright human body; individual appearance, pigmentation and clothing remain interpretive.',
    sourceIds: ['neanderthalSI', 'denisovan2026'], image: 'assets/neanderthalensis.png'
  },
  {
    id: 'denisovan', name: 'Denisovans', shortName: 'Denisovan', group: 'hominin',
    startMa: 0.2, endMa: 0.04, anchorMa: 0.15, status: 'extinct', placement: 'supported',
    location: 'Asia: Altai, Tibetan Plateau and China',
    summary: 'An ancient human lineage established through molecular evidence. Harbin’s cranium and Bianfu Cave remains, including a radius reported in 2026, extend the anatomical record.',
    uncertainty: 'The plotted body-fossil range is approximate: oldest securely dated fossils are ~200 ka; the youngest rib is from a 48–32 ka layer. Sediment DNA reaches ~250 ka. Species naming and population diversity remain unsettled; the end is not a known extinction date.',
    reconstruction: 'Interpretive whole body. Cranial and limited limb evidence now exist, but stature, full proportions, coat, skin and gait details are poorly constrained.',
    sourceIds: ['denisovan2025dates', 'denisovan2024', 'denisovan2026'], image: 'assets/denisovan.png'
  },
  {
    id: 'sapiens', name: 'Homo sapiens', shortName: 'H. sapiens', group: 'hominin',
    startMa: 0.3, endMa: 0, anchorMa: 0, status: 'living', placement: 'supported',
    location: 'Origin in Africa; now worldwide',
    summary: 'Our living species emerged in Africa. Its history includes geographically structured populations and gene flow with other human lineages.',
    uncertainty: 'About 300 ka is an approximate fossil-based beginning, not an instantaneous species boundary. Humans are one living great-ape branch, not an evolutionary goal.',
    reconstruction: 'One representative individual cannot stand for the full diversity of modern or ancient humans.',
    sourceIds: ['sapiensSI', 'heidel2026'], image: 'assets/sapiens.png'
  },
  {
    id: 'chimpanzee', name: 'Pan troglodytes', shortName: 'Chimpanzee', group: 'panin',
    startMa: 0, endMa: 0, anchorMa: 0, status: 'living', placement: 'supported',
    location: 'Western and central Africa',
    summary: 'One of the two living Pan species. Chimpanzees and bonobos share a more recent common ancestor with each other than either does with humans.',
    uncertainty: 'This node is a living endpoint. Fossil Pan teeth do exist, but do not provide a reconstructed Miocene or Pliocene ancestor; living chimpanzees are not human ancestors.',
    reconstruction: 'Representative living chimpanzee walking on the ground; locomotion also includes extensive climbing.',
    sourceIds: ['bonoboGenome', 'panFossil', 'apeGenomes'], image: 'assets/chimpanzee.png'
  },
  {
    id: 'bonobo', name: 'Pan paniscus', shortName: 'Bonobo', group: 'panin',
    startMa: 0, endMa: 0, anchorMa: 0, status: 'living', placement: 'supported',
    location: 'Democratic Republic of the Congo',
    summary: 'The other living Pan species. Genomes support bonobos and chimpanzees as sister lineages, equally related to the human branch at the species-tree level.',
    uncertainty: 'The endpoint does not date the origin of the species. Present-day bonobos should not be treated as an unchanged model of the human–Pan ancestor.',
    reconstruction: 'Representative living bonobo in a terrestrial pose; body proportions and appearance vary among individuals.',
    sourceIds: ['bonoboGenome', 'apeGenomes'], image: 'assets/bonobo.png'
  },
  {
    id: 'early-pan', name: 'Hypothetical early Pan', shortName: 'Early Pan (hyp.)', group: 'panin',
    startMa: null, endMa: null, anchorMa: 4, status: 'hypothetical', placement: 'uncertain',
    location: 'Africa; geographic history unresolved',
    summary: 'A cartoon stand-in for poorly documented early Pan history, not a discovered fossil species. Actual Pan teeth are known from the Middle Pleistocene Kapthurin Formation in Kenya; those much younger fossils do not reveal the body of an early Pan ancestor.',
    uncertainty: 'Placed around 4 Ma only to make the gap visible. That position is schematic and is not a discovery date, lineage-origin estimate or evidence of a particular animal.',
    reconstruction: 'Speculative cartoon extrapolation inspired by shared traits of living chimpanzees and bonobos. The body proportions, face, coat and walking posture are artistic guesses, not fossil-established anatomy. Living species are visual references, not unchanged ancestors, and this is not the human–Pan last common ancestor.',
    sourceIds: ['panFossil', 'apeGenomes'], image: 'assets/early-pan-cartoon-v2.png', illustrationType: 'speculative-cartoon'
  }
];

window.SOURCES = [
  { id: 'anamensisSI', title: 'Smithsonian Human Origins — Australopithecus anamensis, anatomy and chronology', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/australopithecus-anamensis' },
  { id: 'anamensis2019', title: 'Nature (2019) — Age and context of the 3.8 Ma Woranso-Mille cranium', url: 'https://www.nature.com/articles/s41586-019-1514-7' },
  { id: 'ankara1996', title: 'Alpagut et al. (1996) — Ankarapithecus skull and affinities', url: 'https://pubmed.ncbi.nlm.nih.gov/8684462/' },
  { id: 'miocene2023', title: 'Sevim-Erol et al. (2023) — Miocene ape phylogeny; alternative Ankarapithecus placements', url: 'https://www.nature.com/articles/s42003-023-05210-5' },
  { id: 'ankaraAge', title: 'Encyclopedia of Human Evolution and Prehistory — Ankarapithecus locality age', url: 'https://pages.nycep.org/ed/download/pdf/2000a.pdf' },
  { id: 'siva2015', title: 'Morgan et al. (2015) — Sivapithecus pelvis, chronology and locomotion', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4291661/' },
  { id: 'giga2024', title: 'Zhang et al. (2024) — Gigantopithecus chronology and extinction window', url: 'https://www.nature.com/articles/s41586-023-06900-0' },
  { id: 'giga2019', title: 'Welker et al. (2019) — Proteins place Gigantopithecus among pongines', url: 'https://www.nature.com/articles/s41586-019-1728-8' },
  { id: 'gigaTaxonomy', title: 'Zhang and Harrison (2017) — Gigantopithecus review and Indopithecus taxonomy', url: 'https://onlinelibrary.wiley.com/doi/10.1002/ajpa.23150/full' },
  { id: 'orangutan', title: 'Smithsonian National Zoo — Orangutans', url: 'https://nationalzoo.si.edu/animals/orangutan' },
  { id: 'chorora2016', title: 'Katoh et al. (2016) — Revised ~8 Ma age of Chororapithecus', url: 'https://www.nature.com/articles/nature16510' },
  { id: 'gorillaGenome', title: 'Scally et al. (2012) — Gorilla genome and great-ape relationships', url: 'https://www.nature.com/articles/nature10842' },
  { id: 'gorillaZoo', title: 'Smithsonian National Zoo — Western lowland gorilla', url: 'https://nationalzoo.si.edu/animals/western-lowland-gorilla' },
  { id: 'sahelSI', title: 'Smithsonian Human Origins — Sahelanthropus tchadensis', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/sahelanthropus-tchadensis' },
  { id: 'sahel2022', title: 'Daver et al. (2022) — Sahelanthropus postcranial evidence', url: 'https://www.nature.com/articles/s41586-022-04901-z' },
  { id: 'sahel2026', title: 'Williams et al. (2026) — Reassessment of Sahelanthropus bipedal evidence', url: 'https://pubmed.ncbi.nlm.nih.gov/41481701/' },
  { id: 'orrorinSI', title: 'Smithsonian Human Origins — Orrorin tugenensis', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/orrorin-tugenensis' },
  { id: 'ardiSI', title: 'Smithsonian Human Origins — Ardipithecus ramidus', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/ardipithecus-ramidus' },
  { id: 'afarensisSI', title: 'Smithsonian Human Origins — Australopithecus afarensis', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/australopithecus-afarensis' },
  { id: 'africanusSI', title: 'Smithsonian Human Origins — Australopithecus africanus', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/australopithecus-africanus' },
  { id: 'paranthropusMuseum', title: 'Australian Museum — The genus Paranthropus', url: 'https://australian.museum/learn/science/human-evolution/paranthropus-species/' },
  { id: 'paranthropus2026', title: 'Alemseged et al. (2026) — Paranthropus in Afar and earliest occurrences', url: 'https://www.nature.com/articles/s41586-025-09826-x' },
  { id: 'boiseiSI', title: 'Smithsonian Human Origins — Paranthropus boisei', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/paranthropus-boisei' },
  { id: 'habilisSI', title: 'Smithsonian Human Origins — Homo habilis', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/homo-habilis' },
  { id: 'erectusSI', title: 'Smithsonian Human Origins — Homo erectus', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/homo-erectus' },
  { id: 'heidelSI', title: 'Smithsonian Human Origins — Conventional Homo heidelbergensis range', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/homo-heidelbergensis' },
  { id: 'heidel2026', title: 'Hublin et al. (2026) — Middle Pleistocene ancestry and taxonomy', url: 'https://www.nature.com/articles/s41586-025-09914-y' },
  { id: 'neanderthalSI', title: 'Smithsonian Human Origins — Homo neanderthalensis', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/homo-neanderthalensis' },
  { id: 'denisovan2025dates', title: 'Jacobs et al. (2025) — Denisova Cave fossil and sediment-DNA chronology', url: 'https://www.nature.com/articles/s41467-025-60140-6' },
  { id: 'denisovan2024', title: 'Xia et al. (2024) — Denisovan rib from a 48–32 ka layer', url: 'https://www.nature.com/articles/s41586-024-07612-9' },
  { id: 'denisovan2026', title: 'Rao et al. (September 2026) — Bianfu Denisovan fossils and updated anatomy', url: 'https://www.nature.com/articles/s41586-026-10976-9' },
  { id: 'sapiensSI', title: 'Smithsonian Human Origins — Homo sapiens', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens' },
  { id: 'panFossil', title: 'McBrearty and Jablonski (2005) — First fossil chimpanzee teeth', url: 'https://pubmed.ncbi.nlm.nih.gov/16136135/' },
  { id: 'bonoboGenome', title: 'Prüfer et al. (2012) — Bonobo, chimpanzee and human genomes', url: 'https://www.eva.mpg.de/fileadmin/content_files/genetics/bonobo-genome/pdf/Pruefer_bonobo_Nature_2012.pdf' },
  { id: 'apeGenomes', title: 'Prado-Martinez et al. (2013) — Great-ape genetic diversity and population history', url: 'https://www.nature.com/articles/nature12228' }
];
