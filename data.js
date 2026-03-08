// ===== CATEGORY TREE =====
const categories = [
  { slug: "all", name: "All Products" },
  { slug: "deals", name: "DEALS", children: ["fitness-equipment-package-deals"] },
  { slug: "exercise-fitness", name: "EXERCISE & FITNESS", children: ["accessories", "cardio", "strength"] },
  { slug: "workout-equipment", name: "WORKOUT EQUIPMENT" },

  { slug: "fitness-equipment-package-deals", name: "FITNESS EQUIPMENT PACKAGE DEALS", parent: "deals", children: ["cardio-equipment-packages"] },
  { slug: "cardio-equipment-packages", name: "Cardio Equipment Packages", parent: "fitness-equipment-package-deals" },

  { slug: "accessories", name: "ACCESSORIES", parent: "exercise-fitness", children: ["fitness-accessories", "weight-lifting-accessories", "weight-room-and-gym-flooring"] },
  { slug: "fitness-accessories", name: "FITNESS ACCESSORIES", parent: "accessories", children: ["exercise-stability-balls", "hand-grips"] },
  { slug: "exercise-stability-balls", name: "Exercise & Stability Balls", parent: "fitness-accessories" },
  { slug: "hand-grips", name: "Hand Grips and Grip Strength Equipment", parent: "fitness-accessories" },
  { slug: "weight-lifting-accessories", name: "WEIGHT LIFTING ACCESSORIES", parent: "accessories" },
  { slug: "weight-room-and-gym-flooring", name: "WEIGHT ROOM AND GYM FLOORING", parent: "accessories", children: ["exercise-mats"] },
  { slug: "exercise-mats", name: "Exercise Mats", parent: "weight-room-and-gym-flooring" },

  { slug: "cardio", name: "CARDIO", parent: "exercise-fitness", children: ["elliptical-trainers", "exercise-bikes", "rowing-machines", "treadmills"] },
  { slug: "elliptical-trainers", name: "ELLIPTICAL TRAINERS", parent: "cardio", children: ["commercial-use-ellipticals", "home-use-ellipticals"] },
  { slug: "commercial-use-ellipticals", name: "COMMERCIAL USE ELLIPTICALS", parent: "elliptical-trainers" },
  { slug: "home-use-ellipticals", name: "HOME USE ELLIPTICALS", parent: "elliptical-trainers" },
  { slug: "exercise-bikes", name: "EXERCISE BIKES", parent: "cardio", children: ["recumbent-exercise-bikes", "upright-exercise-bikes"] },
  { slug: "recumbent-exercise-bikes", name: "RECUMBENT EXERCISE BIKES", parent: "exercise-bikes" },
  { slug: "upright-exercise-bikes", name: "UPRIGHT EXERCISE BIKES", parent: "exercise-bikes" },
  { slug: "rowing-machines", name: "ROWING MACHINES", parent: "cardio", children: ["commercial-use-rowing-machines"] },
  { slug: "commercial-use-rowing-machines", name: "COMMERCIAL USE ROWING MACHINES", parent: "rowing-machines" },
  { slug: "treadmills", name: "TREADMILLS", parent: "cardio", children: ["commercial-use-treadmills", "home-use-treadmills"] },
  { slug: "commercial-use-treadmills", name: "COMMERCIAL USE TREADMILLS", parent: "treadmills" },
  { slug: "home-use-treadmills", name: "HOME USE TREADMILLS", parent: "treadmills" },

  { slug: "strength", name: "STRENGTH", parent: "exercise-fitness", children: ["free-weights", "weight-machines"] },
  { slug: "free-weights", name: "FREE WEIGHTS", parent: "strength", children: ["bars", "dumbbells", "weight-plates"] },
  { slug: "bars", name: "Bars", parent: "free-weights" },
  { slug: "dumbbells", name: "Dumbbells", parent: "free-weights" },
  { slug: "weight-plates", name: "Weight Plates", parent: "free-weights" },
  { slug: "weight-machines", name: "WEIGHT MACHINES", parent: "strength", children: ["ab-and-waist-machines", "home-gyms"] },
  { slug: "ab-and-waist-machines", name: "Ab and Waist Machines", parent: "weight-machines" },
  { slug: "home-gyms", name: "Home Gyms", parent: "weight-machines" },
];

const topLevelCategories = categories.filter(c => !c.parent && c.slug !== "all");

function getCategoryBySlug(slug) { return categories.find(c => c.slug === slug); }

function getDescendantSlugs(slug) {
  const cat = getCategoryBySlug(slug);
  if (!cat || !cat.children) return [slug];
  const result = [slug];
  for (const child of cat.children) result.push(...getDescendantSlugs(child));
  return result;
}

function getProductsByCategory(slug) {
  if (slug === "all") return allProducts;
  const slugs = getDescendantSlugs(slug);
  return allProducts.filter(p => p.categories.some(c => slugs.includes(c)));
}

// ===== ALL PRODUCTS =====
const allProducts = [
  // TREADMILLS
  { name: "Foldable Running Machines", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/AMERICAN-FITNESS-TREADMILL-MODEL-TD540A_3.jpg", link: "https://azeemfitness.com/product/foldable-running-machines/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Gym Motorized Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/BODYFIT-TREADMILL-MODEL-ABT95B-1.jpg", link: "https://azeemfitness.com/product/gym-motorized-treadmill/", categories: ["treadmills","commercial-use-treadmills","cardio","exercise-fitness"] },
  { name: "Foldable Treadmill Machines", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/advance-treadmill-model-2510.jpg", link: "https://azeemfitness.com/product/foldable-treadmill-machines/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Home Electric Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/AMERICAN-FITNESS-TREADMILL-MODEL-A7-4_3.jpg", link: "https://azeemfitness.com/product/home-electric-treadmill-2/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "PowerMax Fitness TDA-350 (6HP Peak) Treadmill for Home Use", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/PowerMax-TDA-350-Treadmill.jpg", link: "https://azeemfitness.com/product/powermax-fitness-tda-350-6hp-peak-treadmill-for-home-use12-pre-set-max-pro-workout-session/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Commercial Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/advance-treadmill-model-runfit88.jpg", link: "https://azeemfitness.com/product/commercial-treadmill-with-auto-incline/", categories: ["treadmills","commercial-use-treadmills","cardio","exercise-fitness"] },
  { name: "Treadmill for Home", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/Slimline-Treadmill-model-242G_3.jpg", link: "https://azeemfitness.com/product/treadmill-for-home/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Horizon Fitness Treadmill T101", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/horizon-t101-treadmill.jpg", link: "https://azeemfitness.com/product/horizon-fitness-treadmill-t101/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Exercise Running Machine", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/AMERICAN-FITNESS-TREADMILL-MODEL-TD343A_6.jpg", link: "https://azeemfitness.com/product/exercise-running-machine/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Motorized Running Machine", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/5110CBM.jpeg", link: "https://azeemfitness.com/product/motorized-running-machine/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Treadmill with Massager", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/Revo-Treadmill-model-RT106.jpg", link: "https://azeemfitness.com/product/treadmill-with-massager/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Foldable Electric Fitness Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/SlimLine-Treadmill-model-TH3000_3.jpg", link: "https://azeemfitness.com/product/foldable-electric-fitness-treadmill/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Bowflex BXT-116", price: "Contact for price", image: "https://azeemfitness.com/wp-content/uploads/2025/10/1000269601.jpg", link: "https://azeemfitness.com/product/bowflex-bxt-116/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness","workout-equipment"] },
  { name: "SkyLand Treadmill EM-1245", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/SkyLand-Treadmill-EM1245.jpg", link: "https://azeemfitness.com/product/skyland-treadmill-em-1245/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Treadmill with Auto Incline", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/advance-treadmill-DK-7830_2-1.jpg", link: "https://azeemfitness.com/product/treadmill-with-auto-incline/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Auto Incline Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/SLIMLINE-TREADMILL-MODEL-SLTB4010.jpg", link: "https://azeemfitness.com/product/auto-incline-treadmill/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Home Treadmill Machine", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/Slimline-treadmill-136S-AERO-01.png", link: "https://azeemfitness.com/product/home-treadmill-machine-2/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Motorized Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/american-fitness-treadmill-model-TH4011-4.jpg", link: "https://azeemfitness.com/product/motorized-treadmill-2/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Treadmill Exercise Machine", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/advance-treadmill-model-T304.jpg", link: "https://azeemfitness.com/product/treadmill-exercise-machine/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Running Machine", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/lazer-fitness-treadmill-model-8610B_2.jpg", link: "https://azeemfitness.com/product/running-machine/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "DC Motorized Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/ad.jpg", link: "https://azeemfitness.com/product/dc-motorized-treadmill/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Electric Jogging Machine", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/Revo-Treadmill-model-RT109.jpg", link: "https://azeemfitness.com/product/home-use-treadmill/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Treadmill for Home Use", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/Revo-Treadmill-model-RT101.jpg", link: "https://azeemfitness.com/product/treadmill-for-home-use/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Home Fitness Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/american-fitness-TREADMILL-MODEL-T310E.jpg", link: "https://azeemfitness.com/product/home-fitness-treadmill/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Fitness Treadmill Compact", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/AMERICAN-FITNESS-TREADMILL-MODEL-340A.jpg", link: "https://azeemfitness.com/product/fitness-treadmill-compact/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "SPARNOD FITNESS STH-4000 4.5 HP Peak Automatic Foldable Motorized Running Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/Sparnod-Treadmill-STH4000-1.jpg", link: "https://azeemfitness.com/product/sparnod-fitness-sth-4000-4-5-hp-peak-automatic-foldable-motorized-running-indoor-treadmill/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Fitness Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/XTRERRA-TREADMILL-MODEL-TR3.0_3.jpg", link: "https://azeemfitness.com/product/fitness-treadmill-2/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Treadmill BB5130CA", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/axxon-treadmill-5130ca-excelsior-30hp-cl-1-1.jpg", link: "https://azeemfitness.com/product/treadmill-bb5130ca/", categories: ["treadmills","cardio","exercise-fitness","deals","cardio-equipment-packages","workout-equipment"] },
  { name: "Electric Treadmill Machine", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/lifestyle-treadmill-MODEL-T140.jpg", link: "https://azeemfitness.com/product/electric-treadmill-machine-3/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Foldable DC Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/DC130-treadmill-royal-fitness.jpeg", link: "https://azeemfitness.com/product/foldable-dc-treadmill/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Automatic Slimline Treadmill 136S", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/1000005240.jpg", link: "https://azeemfitness.com/product/automatic-slimline-treadmill-136s/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness","workout-equipment"] },
  { name: "Treadmill with Auto Incline (2)", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/advance-treadmill-model-BB-6140-EA_2.jpg", link: "https://azeemfitness.com/product/treadmill-with-auto-incline-2/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Automatic Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/advance-treadmill-Model-DXZ-DKB.jpg", link: "https://azeemfitness.com/product/automatic-treadmill/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Reebok Titanium TT2.0 Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/reebok-titanium-tt2.0.jpg", link: "https://azeemfitness.com/product/reebok-titanium-tt2-0-treadmill/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Proteus JTR-4800 Treadmill", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/11/Proteus-JTR-4800-Treadmill.jpg", link: "https://azeemfitness.com/product/proteus-jtr-4800-treadmill/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },
  { name: "Electric Treadmill Machine (2)", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/Slimline-Treadmill-140S.jpg", link: "https://azeemfitness.com/product/electric-treadmill-machine-5/", categories: ["treadmills","home-use-treadmills","cardio","exercise-fitness"] },

  // ELLIPTICALS
  { name: "NordicTrack E11.5 Elliptical Cross Trainer Foldable", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/11/NordicTrack-E11.5-Elliptical-Trainer.jpg", link: "https://azeemfitness.com/product/nordictrack-e11-5-elliptical-cross-trainer-foldable/", categories: ["elliptical-trainers","home-use-ellipticals","cardio","exercise-fitness"] },
  { name: "NordicTrack E10 Folding Elliptical Cross Trainer", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/11/nordictrack-elliptical-e10.jpg", link: "https://azeemfitness.com/product/nordictrack-e10-elliptical/", categories: ["elliptical-trainers","home-use-ellipticals","cardio","exercise-fitness"] },
  { name: "SOLE E35 Elliptical", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/sole-e35-elliptical.jpg", link: "https://azeemfitness.com/product/sole-e35-elliptical/", categories: ["elliptical-trainers","home-use-ellipticals","cardio","exercise-fitness"] },
  { name: "NordicTrack Elliptical SE7i", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/nordictrack-se7i-elliptical.jpg", link: "https://azeemfitness.com/product/nordictrack-elliptical-se7i/", categories: ["elliptical-trainers","home-use-ellipticals","cardio","exercise-fitness","workout-equipment"] },
  { name: "Elliptical Machine / Exercise Cycle E51-V2", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/elliptical-e51-v2.jpg", link: "https://azeemfitness.com/product/elliptical-machine-exercise-cycle-e51-v2/", categories: ["elliptical-trainers","exercise-bikes","home-use-ellipticals","cardio","exercise-fitness","workout-equipment"] },
  { name: "Slimline K8718HA Elliptical Trainer | Hybrid Bike", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/slimline-k8718ha-elliptical.jpg", link: "https://azeemfitness.com/product/slimline-k8718ha-elliptical-trainer-hybrid-bike/", categories: ["elliptical-trainers","home-use-ellipticals","cardio","exercise-fitness"] },
  { name: "Commercial Cross Trainer XE550", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/commercial-cross-trainer-xe550.jpg", link: "https://azeemfitness.com/product/commercial-cross-trainer-xe550/", categories: ["elliptical-trainers","commercial-use-ellipticals","cardio","exercise-fitness"] },
  { name: "Elliptical Trainer XE326", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/elliptical-trainer-xe326.jpg", link: "https://azeemfitness.com/product/elliptical-trainer-xe326/", categories: ["elliptical-trainers","home-use-ellipticals","cardio","exercise-fitness"] },
  { name: "Elliptical Trainer | Advance Fitness F6600A", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/advance-fitness-f6600a-elliptical.jpg", link: "https://azeemfitness.com/product/elliptical-trainer-advance-fitness-f6600a/", categories: ["elliptical-trainers","home-use-ellipticals","cardio","exercise-fitness"] },

  // EXERCISE BIKES
  { name: "Assault AirBike Classic", price: "Contact for price", image: "https://azeemfitness.com/wp-content/uploads/2025/10/assault-air-bike.jpg", link: "https://azeemfitness.com/product/assault-airbike-classic/", categories: ["exercise-bikes","upright-exercise-bikes","cardio","exercise-fitness"] },
  { name: "NordicTrack GX 4.6 Pro Exercise Bike", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/11/nordictrack-gx-4.6.jpg", link: "https://azeemfitness.com/product/nordictrack-gx-4-6-pro-exercise-bike/", categories: ["exercise-bikes","upright-exercise-bikes","cardio","exercise-fitness"] },
  { name: "Indoor Exercise Cycle", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/indoor-exercise-cycle.jpg", link: "https://azeemfitness.com/product/indoor-exercise-cycle/", categories: ["exercise-bikes","upright-exercise-bikes","cardio","exercise-fitness"] },
  { name: "Recumbent Bike", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/recumbent-bike.jpg", link: "https://azeemfitness.com/product/recumbent-bike/", categories: ["exercise-bikes","recumbent-exercise-bikes","cardio","exercise-fitness"] },
  { name: "Upright Magnetic Exercise Bike", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/upright-magnetic-bike.jpg", link: "https://azeemfitness.com/product/upright-magnetic-exercise-bike/", categories: ["exercise-bikes","upright-exercise-bikes","cardio","exercise-fitness"] },
  { name: "Recumbent Exercise Bikes", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/recumbent-exercise-bike.jpg", link: "https://azeemfitness.com/product/recumbent-exercise-bike/", categories: ["exercise-bikes","recumbent-exercise-bikes","cardio","exercise-fitness"] },

  // ROWING
  { name: "Infiniti R100 Indoor Rowing Machine", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/infiniti-r100-rowing.jpg", link: "https://azeemfitness.com/product/infiniti-r100-indoor-rowing-machine/", categories: ["rowing-machines","commercial-use-rowing-machines","cardio","exercise-fitness"] },

  // STRENGTH — FREE WEIGHTS
  { name: "Slimline Chrome Adjustable Dumbbells", price: "₨ 10,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/slimline-chrome-dumbbells.jpg", link: "https://azeemfitness.com/product/slimline-chrome-adjustable-dumbbells/", categories: ["dumbbells","free-weights","strength","exercise-fitness"] },
  { name: "SlimLine Nuke Dumbbell", price: "₨ 450 – ₨ 9,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/slimline-nuke-dumbbell.jpg", link: "https://azeemfitness.com/product/slimline-nuke-dumbbell/", categories: ["dumbbells","free-weights","strength","exercise-fitness"] },
  { name: "Slimline Hex Dumbbells", price: "₨ 1,000 – ₨ 10,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/slimline-hex-dumbbells.jpg", link: "https://azeemfitness.com/product/slimline-hex-dumbbells/", categories: ["dumbbells","free-weights","strength","exercise-fitness"] },
  { name: "Rubber Dumbbells", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/rubber-dumbbells.jpg", link: "https://azeemfitness.com/product/rubber-dumbbells/", categories: ["dumbbells","free-weights","strength","exercise-fitness"] },
  { name: "Chrome Weight Plates", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/chrome-weight-plates.jpg", link: "https://azeemfitness.com/product/chrome-weight-plates/", categories: ["weight-plates","free-weights","strength","exercise-fitness"] },
  { name: "Rubber Weight Plates", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/rubber-weight-plates.jpg", link: "https://azeemfitness.com/product/rubber-weight-plates/", categories: ["weight-plates","free-weights","strength","exercise-fitness"] },
  { name: "Weight Plates Iron", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/weight-plates-iron.jpg", link: "https://azeemfitness.com/product/weight-plates-iron/", categories: ["weight-plates","free-weights","strength","exercise-fitness","accessories"] },
  { name: "Plastic Grip Dumbbell Bar", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/plastic-grip-dumbbell-bar.jpg", link: "https://azeemfitness.com/product/plastic-grip-dumbbell-bar/", categories: ["bars","free-weights","strength","exercise-fitness","accessories"] },
  { name: "Solid Dumbbell Bars with Thread", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/solid-dumbbell-bars.jpg", link: "https://azeemfitness.com/product/solid-dumbbell-bars-with-thread/", categories: ["bars","free-weights","strength","exercise-fitness","accessories","workout-equipment"] },

  // STRENGTH — MACHINES
  { name: "Multi HomeGym American Fitness DP-7000B2", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/multi-gym-dp7000b2.jpg", link: "https://azeemfitness.com/product/multi-gym-american-fitness-dp-7000b2/", categories: ["home-gyms","weight-machines","strength","exercise-fitness","workout-equipment"] },
  { name: "Tummy Twister Stand", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/tummy-twister-stand.jpg", link: "https://azeemfitness.com/product/tummy-twister-stand/", categories: ["ab-and-waist-machines","weight-machines","strength","exercise-fitness","workout-equipment"] },
  { name: "Multi Home Gym G9925C", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/multi-home-gym-g9925c.jpg", link: "https://azeemfitness.com/product/multi-home-gym-g9925c/", categories: ["home-gyms","weight-machines","strength","exercise-fitness"] },

  // ACCESSORIES
  { name: "Hand Grip", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/hand-grip.jpg", link: "https://azeemfitness.com/product/hand-grip/", categories: ["hand-grips","fitness-accessories","accessories","exercise-fitness"] },
  { name: "Exercise/Yoga Mat", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/exercise-yoga-mat.jpg", link: "https://azeemfitness.com/product/exercise-yoga-mat/", categories: ["exercise-mats","weight-room-and-gym-flooring","accessories","exercise-fitness"] },
  { name: "Tummy Trimmer Exerciser", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/tummy-trimmer.jpg", link: "https://azeemfitness.com/product/tummy-trimmer-exerciser/", categories: ["fitness-accessories","accessories","exercise-fitness"] },
  { name: "Exercise Ball Yoga Ball Gym Ball", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/exercise-ball.jpg", link: "https://azeemfitness.com/product/exercise-balls/", categories: ["exercise-stability-balls","fitness-accessories","accessories","exercise-fitness"] },
  { name: "Abdominal Wheel Ab Roller", price: "₨ 1,000", image: "https://azeemfitness.com/wp-content/uploads/2025/10/ab-roller.jpg", link: "https://azeemfitness.com/product/abdominal-wheel-ab-roller/", categories: ["fitness-accessories","accessories","exercise-fitness","workout-equipment"] },
];

const brands = ["Xterra Fitness", "Sole Fitness", "Life Fitness", "NordicTrack", "Bowflex", "Pro-Form"];
