// Official 2027 rules list. Photos are retrieved from iNaturalist's public taxon API
// when available; the common-name identification remains the event's required target.
export const species = [
 ["Banded coral shrimp","Stenopus hispidus","Global","Crustacean","Striped shrimp with conspicuously banded legs and long antennae.","omnivore / cleaner","banded coral shrimp"],
 ["Butterfly fish","Chaetodon spp.","Global","Fish","Laterally compressed reef fish; many species have bold bands or eye-spots.","varies by species","Chaetodon"],
 ["Crown-of-thorns starfish","Acanthaster planci","Global","Echinoderm","Large sea star covered in long venomous-looking spines; coral predator.","coral predator","Acanthaster planci"],
 ["Fleshy algae","Rhodophyta, Chlorophyta, Phaeophyta","Global","Algae","Broad category covering red, green, and brown algae; forms and colors vary widely.","photosynthetic producer","Rhodophyta Chlorophyta Phaeophyta"],
 ["Grouper >30 cm","Serranidae, Epinephelinae","Global","Fish","Robust-bodied predatory reef fish; large mouth and thick lips are common traits.","carnivore","Epinephelinae grouper"],
 ["Hard/stony corals","Scleractinia","Global","Cnidarian","Colonial animals that produce hard calcium-carbonate skeletons.","filter feeder / symbiosis","Scleractinia coral"],
 ["Lobsters","Nephropidae","Global","Crustacean","Large marine crustaceans with long antennae and a segmented tail; claw form varies.","omnivore / scavenger","Nephropidae lobster"],
 ["Long-spined black sea urchins","Diadematidae, Diadema spp.","Global","Echinoderm","Dark urchin with very long, thin spines.","herbivore / grazer","Diadema antillarum"],
 ["Moray eel","Muraenidae","Global","Fish","Elongated eel with a blunt head; often seen with mouth open among reef crevices.","carnivore","Muraenidae moray eel"],
 ["Parrotfish >20 cm","Scaridae","Global","Fish","Reef fish with fused beak-like teeth used to scrape algae from reef surfaces.","herbivore","Scaridae parrotfish"],
 ["Pencil urchins","Eucidaris spp.","Global","Echinoderm","Sea urchins with thick, blunt, pencil-like spines.","omnivore / grazer","Eucidaris"],
 ["Sea cucumber","Holothuroidea","Global","Echinoderm","Elongated soft-bodied echinoderm, often with tube feet and feeding tentacles.","deposit feeder / suspension feeder","Holothuroidea sea cucumber"],
 ["Snapper","Lutjanidae","Global","Fish","Deep-bodied fish with strong jaws and a forked tail; species vary.","carnivore","Lutjanidae snapper"],
 ["Demosponges","Demospongiae","Global","Sponge","Porous, often irregular-bodied filter-feeding animals; many colors and shapes.","filter feeder","Demospongiae sponge"],
 ["Sweetlips","Haemulidae","Global","Fish","Fish with thick lips; often patterned and may school near reefs.","carnivore","Haemulidae sweetlips"],
 ["Triton","Charoniidae, Charonia spp.","Global","Mollusk","Large sea snail with a long spiraled shell; predator of crown-of-thorns starfish.","predator","Charonia triton shell"],
 ["Baramundi cod","Cromileptes altivelis","Indo-Pacific only","Fish","Distinctive grouper with a sloping head and dark spots.","carnivore","Cromileptes altivelis"],
 ["Bumphead parrotfish","Bolbometopon muricatum","Indo-Pacific only","Fish","Very large parrotfish with a prominent bulbous forehead.","herbivore","Bolbometopon muricatum"],
 ["Giant clams","Tridacna spp.","Indo-Pacific only","Mollusk","Large bivalves with thick shells and colorful mantle tissue.","filter feeder / symbiosis","Tridacna giant clam"],
 ["Humphead wrasse","Cheilinus undulatus","Indo-Pacific only","Fish","Large wrasse with a prominent forehead hump and thick lips.","carnivore","Cheilinus undulatus"],
 ["Flamingo tongue snail","Cyphoma gibbosum","Atlantic only","Mollusk","Small sea snail with a striking patterned mantle often seen on gorgonians.","coral predator","Cyphoma gibbosum"],
 ["Gorgonian","Octocorallia","Atlantic only","Cnidarian","Flexible branching sea fans and whips with eight-part polyp symmetry.","filter feeder","Octocorallia gorgonian"],
 ["Nassau grouper","Epinephelus striatus","Atlantic only","Fish","Large Caribbean grouper; juveniles and adults can show distinctive bars and markings.","carnivore","Epinephelus striatus"]
].map((s,i)=>({id:"sp"+i,name:s[0],scientific:s[1],region:s[2],group:s[3],description:s[4],feeding:s[5],taxon:s[6]}));
