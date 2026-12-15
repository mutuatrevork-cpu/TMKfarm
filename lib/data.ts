export type FarmSection = [string, string];
export type FarmProduct = {
  slug: string; name: string; category: string; tag: string; image: string;
  intro: string; overview: string; body: string; sections: FarmSection[];
  keywords: string[]; practices: string[]; facts: string[]; enquiries: string;
};

export const products: FarmProduct[] = [
{
slug:'pixie-oranges', name:'Pixie Oranges', category:'Citrus farming', tag:'Orchard produce',
image:'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=1400&q=85',
intro:'A practical guide to Pixie orange growing, orchard care and fruit handling in the warm conditions of Sultan Hamud, Makueni County.',
overview:'Pixie is a small, easy-peel mandarin-type citrus fruit valued for its convenient size, bright aroma and sweet flavour. Growing citrus in a warm, seasonally dry part of Kenya calls for deliberate site selection, suitable planting material and a reliable water plan.',
body:'An orchard is a long-term investment. Before planting, assess soil depth and drainage, access to water, wind exposure and the route by which fruit will reach buyers. Source healthy planting material from a reputable nursery and seek local extension guidance on varieties and rootstocks suited to the site. Young trees need consistent establishment care; mature trees still require monitoring, pruning where appropriate, nutrition based on soil observations and integrated pest management. Harvest timing and careful post-harvest handling influence the quality customers receive.',
sections:[
['Choosing a site and preparing the orchard','Choose a sunny site with well-drained soil and avoid areas where water stands after rain. Test the soil where possible before applying amendments. Lay out rows to allow access for irrigation, pruning, scouting and harvesting. Protect young trees from livestock and plan water storage or irrigation before expanding the planted area.'],
['Planting material and establishment','Buy healthy, correctly labelled citrus seedlings from a trusted nursery. Inspect roots, stems and leaves before accepting plants. Plant at the recommended spacing for the variety and rootstock, keep the graft union above soil level and water carefully after planting. Mulch can reduce evaporation, but keep it clear of the trunk.'],
['Water, soil health and nutrition','Young citrus trees are especially vulnerable to moisture stress. Use a watering schedule based on soil, tree age and weather rather than a fixed guess. Organic matter and ground cover can improve soil structure. Base fertiliser decisions on soil testing and agricultural extension advice; excessive fertiliser can harm trees and waste money.'],
['Pruning, scouting and pest management','Remove dead, damaged or crossing growth with clean tools when pruning is needed. Walk the orchard regularly and inspect new flushes, leaves, fruit and trunks. Identify pests and symptoms before choosing a control. Use integrated pest management and follow product labels and professional advice.'],
['Harvesting, grading and selling','Harvest mature fruit carefully using clean hands or suitable clippers. Avoid pulling fruit from branches or dropping it into containers. Keep harvested oranges shaded, sort damaged fruit and use clean crates. Record harvest volumes, grades, buyers and prices so orchard performance can be reviewed season by season.'],
['Pixie oranges at T.M.K Farm','T.M.K Farm is based in Sultan Hamud, Makueni County. Contact us to ask about orchard updates, seasonal fruit availability and collection arrangements. Availability changes with the harvest season and should be confirmed directly.']
],
practices:['Plan water access before planting and expansion.','Use healthy, correctly identified nursery trees.','Keep the orchard weed-managed without damaging tree roots.','Scout regularly and diagnose pest problems before treatment.','Harvest gently, grade consistently and keep sales records.'],
facts:['Enterprise: citrus orchard','Location: Sultan Hamud, Makueni County','Availability: seasonal; confirm directly'],
enquiries:'Ask about seasonal Pixie orange availability, harvest timing and collection arrangements.',
keywords:['Pixie oranges Kenya','Pixie orange farming Makueni','citrus orchard management Kenya','mandarin farming Ukambani','Sultan Hamud farm produce']
},
{
slug:'kienyeji-chicken', name:'Kienyeji Chicken', category:'Poultry farming', tag:'Kenyan indigenous poultry',
image:'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1400&q=85',
intro:'Explore Kenyan indigenous chicken keeping, flock management, housing, feeding and responsible poultry production in Makueni.',
overview:'Indigenous chickens are familiar to Kenyan households and can suit a range of smallholder systems when their needs are planned properly. A reliable poultry enterprise is built on secure housing, clean water, balanced age-appropriate feed, sound flock records and consistent biosecurity.',
body:'Kienyeji poultry management begins before chicks arrive. Prepare a clean, predator-resistant house with adequate ventilation, dry bedding and space for the expected flock. Separate birds by age where practical, provide clean water and feed formulated for their growth or laying stage, and observe them every day. Keep new birds separate before joining the flock, limit unnecessary visitors and use a locally appropriate vaccination and veterinary-health plan. Record egg production, hatch results, mortality, feed use and sales.',
sections:[
['Housing, space and protection','Provide a secure night shelter that protects birds from rain, strong wind, predators and theft. Ventilation is important, but avoid cold draughts at chick level. Keep litter dry, remove wet patches promptly and avoid overcrowding. Provide suitable nest boxes and perches for adult birds.'],
['Brooding and chick care','Chicks need a clean, warm, draft-free brooding area, access to clean water and feed appropriate to their age. Check that chicks can reach drinkers and feeders and that the brooding environment is comfortable. Record their source, arrival date and health programme.'],
['Feeding and water','Use a nutritionally complete ration suited to whether birds are chicks, growers or layers. Kitchen scraps and forage should not replace a balanced ration. Store feed in a dry, rodent-resistant place and clean drinkers frequently. Provide dependable water throughout the day, especially during hot weather.'],
['Biosecurity and flock health','Restrict access to poultry housing, clean footwear and equipment, and avoid mixing birds of unknown health status. Isolate unwell birds and seek advice from a qualified animal-health professional. Develop vaccination and parasite-control plans with local veterinary guidance.'],
['Eggs, breeding and records','Collect eggs regularly and keep nest areas clean. If hatching eggs, select clean eggs from healthy breeding birds and maintain records of setting dates, fertility and hatch outcomes. Plan breeding groups to avoid repeated close-relative matings.'],
['Kienyeji poultry at T.M.K Farm','T.M.K Farm is in Sultan Hamud, Makueni County. Contact us for current flock updates and confirmation of any available birds or eggs.']
],
practices:['Prepare the brooder and housing before chicks arrive.','Use feed suited to each age and production stage.','Keep drinkers, feeders and litter clean and dry.','Quarantine incoming birds and control visitors.','Maintain flock, egg, hatch, health and sales records.'],
facts:['Enterprise: indigenous poultry','Priorities: housing, feed, water and biosecurity','Location: Sultan Hamud, Makueni County'],
enquiries:'Ask about current poultry updates and whether birds or eggs are available.',
keywords:['Kienyeji chicken farming Kenya','indigenous chicken rearing Makueni','Kienyeji poultry housing','poultry biosecurity Kenya','chicken farm Sultan Hamud']
},
{
slug:'ducks', name:'Ducks', category:'Duck farming', tag:'Waterfowl keeping',
image:'https://images.unsplash.com/photo-1555852095-64e7428df0e7?auto=format&fit=crop&w=1400&q=85',
intro:'A practical look at duck keeping in Kenya, including shelter, water management, nutrition, breeding and flock care.',
overview:'Ducks can complement a mixed farm, but their water use, wet litter and feeding requirements need to be planned. A pond is not essential for every system; ducks do need clean drinking water deep enough to dip their bills and clear their nostrils. Good drainage and dry resting areas are central to a manageable duck unit.',
body:'Start with a flock size that matches the available housing, water supply, feed budget and market. Provide a secure night shelter with dry bedding and ventilation, and position drinkers so that splashing does not soak the resting area. Ducks need a balanced ration appropriate to age and purpose. Forage can add variety but should not displace essential nutrients. Observe the flock daily, keep records and seek veterinary advice for health concerns.',
sections:[
['Shelter and secure outdoor space','A duck house should be dry, ventilated and protected from predators. Use bedding that can be replaced when wet and provide enough floor area to prevent crowding. A secure outdoor run helps manage movement and protects birds from dogs and other predators.'],
['Water without a muddy environment','Ducks need clean water for drinking and bill cleaning. Use stable containers that allow bill-dipping while limiting spillage. Place water points on a surface that drains easily and refresh water frequently. Manage run-off so that the area does not become persistently muddy.'],
['Nutrition and daily care','Choose a complete feed appropriate to ducklings, growers or laying birds. Provide feed consistently and store it away from damp and pests. Check water, feed intake, droppings, activity and general condition every day. Make diet changes gradually.'],
['Breeding, eggs and ducklings','Keep breeding records and plan the male-to-female group with advice suited to the breed. Collect eggs frequently and handle them gently. If incubating, follow the incubator manufacturer’s guidance and record setting, candling and hatch outcomes.'],
['Health and biosecurity','Keep new arrivals separate before introducing them to the flock. Clean drinkers and housing routinely, reduce contact with wild birds and seek local veterinary guidance on disease prevention.'],
['Ducks at T.M.K Farm','Our farm is in Sultan Hamud, Makueni County. Contact T.M.K Farm to confirm whether duck eggs, ducklings or mature birds are available.']
],
practices:['Design drainage and water points before bringing ducks home.','Provide clean bill-dipping water without soaking bedding.','Use age-appropriate balanced feed.','Protect the flock from predators and wild-bird contact.','Keep breeding and hatch records.'],
facts:['Enterprise: duck keeping','Key resource: clean water and good drainage','Location: Sultan Hamud, Makueni County'],
enquiries:'Ask about duck enterprise updates and current availability of eggs or birds.',
keywords:['duck farming Kenya','duck rearing Makueni','duck housing and water management','raising ducks in Kenya','duck farm Sultan Hamud']
},
{
slug:'rabbits', name:'Rabbits', category:'Rabbit farming', tag:'Rabbit keeping',
image:'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=1400&q=85',
intro:'Rabbit farming essentials for Kenyan conditions, covering housing, forage, feeding, breeding records and routine care.',
overview:'Rabbit production depends on careful housing, suitable forage, reliable water and close observation. Rabbits are sensitive to heat, damp and sudden feed changes. A manageable unit starts with a realistic number of animals, clear breeding records and a plan for responsible sales or expansion.',
body:'Good rabbit management is based on prevention and routine. Hutches should be shaded, dry, secure and ventilated, with enough space for animals to rest and move normally. Provide clean water at all times and a consistent diet based on safe, suitable forage with appropriate supplementary feed where required. Introduce new feeds gradually. Keep breeding, kindling, weaning, health and sales records, and consult a veterinarian or experienced local rabbit specialist when animals become unwell.',
sections:[
['Housing for comfort and hygiene','Place hutches in a shaded, well-ventilated area protected from direct afternoon sun, rain and predators. Use suitable flooring and keep resting areas dry. Clean feeding and watering equipment regularly and remove waste without contaminating feed or water.'],
['Forage, feed and water','Offer clean forage known to be safe for rabbits and introduce unfamiliar plants slowly. Do not feed mouldy, dusty or contaminated material. Provide constant access to clean water. A forage-based system still needs a sound balance of fibre, energy, protein and minerals, particularly for growing and breeding animals.'],
['Breeding and kindling records','Identify each doe and buck and record mating dates, expected kindling, litter size, weaning and health events. Avoid breeding animals that are too young or in poor condition. Use records to assess performance and prevent uncontrolled inbreeding.'],
['Young rabbit care and selection','Keep the nest area clean and dry and minimise unnecessary disturbance. Monitor the litter and the doe, and seek qualified help if there are concerns. Select replacement breeders for health and sound structure. Plan sales and housing capacity before retaining offspring.'],
['Heat, health and biosecurity','Rabbits need protection from heat stress. Provide shade, airflow and dependable water, and avoid unnecessary handling during the hottest part of the day. Quarantine new arrivals, clean equipment between groups and seek veterinary advice for unusual illness.'],
['Rabbit keeping at T.M.K Farm','T.M.K Farm is based in Sultan Hamud, Makueni County. Contact us for farm updates and to confirm current rabbit availability or enquiries.']
],
practices:['Keep hutches shaded, dry and well ventilated.','Offer safe forage and clean water every day.','Introduce feed changes gradually.','Record mating, kindling, weaning and health events.','Plan sales and expansion around housing and feed capacity.'],
facts:['Enterprise: rabbit keeping','Priorities: heat control, forage and hygiene','Location: Sultan Hamud, Makueni County'],
enquiries:'Ask about rabbit enterprise updates and current availability.',
keywords:['rabbit farming Kenya','rabbit rearing Makueni','rabbit housing Kenya','rabbit forage feeding Kenya','rabbit farm Ukambani']
},
{
slug:'kenyan-mbuzi', name:'Kenyan Mbuzi', category:'Goat farming', tag:'Local Kenyan goats',
image:'https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=1400&q=85',
intro:'A guide to keeping Kenyan local goats in Ukambani, with attention to browsing, dry-season feed, housing and herd health.',
overview:'Local goats are an important livestock enterprise in many Kenyan smallholder systems. They are browsers and can make use of suitable shrubs and tree foliage, but they still need planned nutrition, water, secure night housing and health management. In Makueni, seasonal feed availability should shape herd size and the dry-season plan.',
body:'A healthy goat enterprise begins with selecting sound animals and knowing the purpose of the herd. Inspect new goats before purchase, keep them separate during an introduction period and record their source. Provide secure night housing with good ventilation and a dry floor. Plan access to safe browse, conserved fodder and clean water, especially during dry months. Keep records of mating, kidding, growth, treatments and sales, and work with local animal-health professionals on prevention programmes.',
sections:[
['Choosing goats and planning herd size','Select active animals with sound movement, healthy coats and no obvious signs of illness. Ask about age, kidding history and the herd from which an animal comes. Match herd size to browse, fodder, water and housing capacity rather than assuming animals can find enough feed throughout the year.'],
['Browse and dry-season feeding','Goats naturally browse leaves, shoots and shrubs. Identify safe local browse species and avoid plants known to be toxic. Conserve suitable fodder when it is available and plan supplementary feed for periods when browse is scarce. Introduce unfamiliar feeds carefully.'],
['Housing, fencing and water','Provide a dry, ventilated night shelter with secure fencing and enough space for the herd. Good housing makes it easier to monitor animals and protect young kids. Supply clean water daily; demand rises in hot conditions and for lactating does.'],
['Breeding, kidding and young stock','Keep breeding records, identify the buck and does, and plan mating to avoid close-relative breeding. Prepare a clean, sheltered kidding area and monitor does around kidding. Ensure kids receive appropriate early care and seek veterinary support if a doe or kid appears unwell.'],
['Herd health and parasite management','Observe appetite, movement, coat condition and droppings. Quarantine new animals and avoid sharing equipment without cleaning. Parasite control and vaccination schedules should be based on local veterinary guidance, not guesswork.'],
['Kenyan mbuzi at T.M.K Farm','T.M.K Farm is located in Sultan Hamud, Makueni County. Contact us for herd updates and to confirm current livestock availability.']
],
practices:['Match herd size to feed, water and housing capacity.','Plan conserved fodder for the dry season.','Provide secure, dry night housing.','Record breeding, kidding, treatments and sales.','Use local veterinary advice for herd-health planning.'],
facts:['Enterprise: Kenyan local goats','Production focus: browse and dry-season planning','Location: Sultan Hamud, Makueni County'],
enquiries:'Contact us for goat enterprise updates and confirmation of current availability.',
keywords:['Kenyan mbuzi farming','local goat farming Kenya','goat rearing Ukambani','goat farming Makueni County','dry season goat feeding Kenya']
},
{
slug:'dorper-sheep', name:'Dorper Sheep', category:'Sheep farming', tag:'Meat sheep',
image:'https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&w=1400&q=85',
intro:'A practical guide to Dorper sheep management in Kenya, including flock selection, feeding, breeding, lambing and health in Makueni.',
overview:'Dorper sheep are a meat-oriented breed developed for production in relatively challenging environments. They are not maintenance-free: good results still depend on nutrition, water, shelter, sound breeding decisions and health management. In a seasonally dry area such as Makueni, match flock size to dependable feed resources throughout the year.',
body:'A Dorper enterprise should be built around the market and the resources available on the farm. Before buying breeding stock, identify likely buyers, estimate the cost of feed during dry months, prepare secure night housing and arrange access to animal-health support. Select animals for sound feet and legs, healthy condition and a clear breeding history. Keep individual records for joining, lambing, lamb survival, growth, treatments and sales. Review those records before retaining replacements or expanding the flock.',
sections:[
['Understanding Dorper sheep','Dorper sheep are a meat breed known for a hair-and-wool coat that generally sheds, although individual animals and management conditions vary. Breed performance depends on genetics, nutrition and management. Do not assume breed reputation alone guarantees rapid growth or high returns; evaluate animals and costs under the conditions of the farm.'],
['Selecting suitable breeding stock','Buy from a reputable source and inspect animals in person where possible. Look for alert behaviour, sound movement, healthy feet, a normal bite, good body condition and no obvious signs of disease. Ask for age, parentage and lambing records. Avoid selecting on size or appearance alone, and introduce unrelated genetics carefully.'],
['Housing, fencing and handling','Sheep need a secure night enclosure that protects them from dogs and other predators. Keep the resting area dry, ventilated and easy to clean. Provide strong boundary fencing and a practical handling area for inspection, weighing and routine care. Avoid sharp edges, slippery floors and overcrowding.'],
['Feeding through Makueni seasons','Plan feed for the whole year, not only the rainy season. Use suitable pasture, browse and conserved fodder where available, and budget for supplementary feed when grazing quality declines. Provide clean water and appropriate mineral supplementation formulated for sheep. Avoid sudden diet changes and seek local advice before using unfamiliar feeds.'],
['Breeding and lambing management','Keep dates for joining, ram identity, expected lambing and actual lambing. Use sound, unrelated rams and avoid breeding ewes that are too young or in poor condition. Prepare a clean, sheltered lambing area and monitor ewes and lambs without unnecessary disturbance. Ask an animal-health professional for help when needed.'],
['Lamb growth and replacement decisions','Record birth weights where practical, growth checks, weaning dates and health events. Make replacement decisions using health, mothering ability, growth and structural soundness. Retain only the number of young animals that the farm can feed and house well.'],
['Flock health and biosecurity','Quarantine incoming sheep and inspect the flock regularly for changes in appetite, movement, body condition and behaviour. Keep housing and water points clean. Vaccination, parasite control and treatment decisions should be based on local veterinary advice and the specific risks in the area.'],
['Manure and mixed-farm integration','Sheep manure can contribute organic matter to crop production when collected, stored and applied appropriately. Keep manure away from water sources and handle it in a way that reduces contamination. Plan grazing and manure use so livestock supports rather than damages orchard and crop areas.'],
['Marketing and enterprise records','Identify potential buyers before expanding the flock. Compare the requirements of traders, local consumers and other livestock keepers. Record purchase costs, feed, health expenses, labour, sales weights and selling prices. Calculate margins from actual records rather than assuming every lamb will reach the same weight or price.'],
['Dorper sheep at T.M.K Farm','T.M.K Farm is based in Sultan Hamud, Makueni County. Contact us for updates and to confirm current Dorper sheep availability, farm enquiries or visit arrangements.']
],
practices:['Budget for dry-season feed before increasing flock numbers.','Select breeding animals for health, structure and records.','Use secure night housing and reliable fencing.','Keep joining, lambing, growth, treatment and sales records.','Work with local animal-health professionals on flock health.'],
facts:['Enterprise: Dorper sheep','Production focus: meat sheep and flock management','Location: Sultan Hamud, Makueni County'],
enquiries:'Ask about Dorper sheep updates, current availability and farm enquiries.',
keywords:['Dorper sheep farming Kenya','Dorper sheep Makueni','sheep farming Ukambani','Dorper feeding in dry areas','Dorper breeding management Kenya']
}
];
