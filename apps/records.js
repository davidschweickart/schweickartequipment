const records = [
 [
  "Deere",
  "Facility event",
  "2026",
  "US",
  "Deere announces two U.S. facilities — January plans cover excavator production in Kernersville, North Carolina and distribution near Hebron, Indiana. Opening dates require separate confirmation.",
  "https://www-cm-us.deere.com/en-us/john-deere-news/two-new-us-facilities"
 ],
 [
  "Volvo Construction Equipment",
  "Acquisition",
  "2026",
  "",
  "Swecon · distribution · acquisition completed",
  "https://www.volvogroup.com/en/news-and-media/news/2026/feb/volvo-construction-equipments-acquisition-of-swecon-is-completed.html"
 ],
 [
  "Komatsu",
  "Facility event",
  "2026",
  "Peoria, Illinois, US",
  "Office and customer experience center opened June 11. No production capacity inferred.",
  "https://www.komatsu.com/en-us/newsroom/2026/komatsu-celebrates-grand-opening-of-new-peoria-facility"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "North Little Rock, Arkansas, US",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Campo Largo, Brazil",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Piracicaba, Brazil",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Athens, Georgia, US",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Suzhou, China",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Wujiang, China",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Xuzhou, China",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Qingzhou, China",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Decatur, Illinois, US",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "East Peoria, Illinois, US",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Grenoble, France",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Echirolles, France",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Brooklyn Park, Minnesota, US",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Godollo, Hungary",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Clayton, North Carolina, US",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Sanford, North Carolina, US",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Hosur, India",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Thiruvallur, India",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Victoria, Texas, US",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Minerbio, Italy",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Cattolica, Italy",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Akashi, Japan",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Torreon, Mexico",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Den Bosch, Netherlands",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Janow, Poland",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Sosnowiec, Poland",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Rayong, Thailand",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Desford, United Kingdom",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Stockton, United Kingdom",
  "Construction equipment · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Decatur, Illinois, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "East Peoria, Illinois, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Mapleton, Illinois, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Mossville, Illinois, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Piracicaba, Brazil",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Menominee, Michigan, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Qingzhou, China",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Tianjin, China",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Wuxi, China",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Xuzhou, China",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Boonville, Missouri, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "West Plains, Missouri, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Thiruvallur, India",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Goldsboro, North Carolina, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Batam, Indonesia",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Sumter, South Carolina, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Atessa, Italy",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Bazzano, Italy",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Frosinone, Italy",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Denison, Texas, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Sagami, Japan",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "South Milwaukee, Wisconsin, US",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Acuna, Mexico",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Monterrey, Mexico",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Ramos Arizpe, Mexico",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Reynosa, Mexico",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Pyeongtaek, South Korea",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Rayong, Thailand",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Leicester, United Kingdom",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Peterlee, United Kingdom",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Skinningrove, United Kingdom",
  "Resource industries · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Albertville, Alabama, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Montgomery, Alabama, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Cardiff, Australia",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Perth, Australia",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Redbank, Australia",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Revesby, Australia",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "San Diego, California, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Curitiba, Brazil",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Piracicaba, Brazil",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Sete Lagoas, Brazil",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Griffin, Georgia, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Patterson, Georgia, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Tianjin, China",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Wuxi, China",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "East Peoria, Illinois, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Mossville, Illinois, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Mapleton, Illinois, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Pontiac, Illinois, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Zatec, Czech Republic",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Zebrak, Czech Republic",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Lafayette, Indiana, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Muncie, Indiana, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Kiel, Germany",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Mannheim, Germany",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Rostock, Germany",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Wamego, Kansas, US",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Aurangabad, India",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Facility",
  "2025",
  "Hosur, India",
  "Power & energy · principal manufacturing location",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=29"
 ],
 [
  "Caterpillar",
  "Competition",
  "2025",
  "Global",
  "Surface mining competitors include Deere, Komatsu, Epiroc, Hitachi Construction Machinery, Liebherr, Volvo Construction Equipment and Sandvik.",
  "https://www.sec.gov/Archives/edgar/data/18230/000130817926000360/cat015318-ars.pdf#page=14"
 ],
 [
  "Caterpillar",
  "Market",
  "2024",
  "Global",
  "Caterpillar construction segment — Fourth-quarter sales fell from $6.519 billion in 2023 to $6.003 billion in 2024, a $516 million change. This is one global segment, not U.S. market share.",
  "https://www.caterpillar.com/content/dam/caterpillarDotCom/releases/4q24/4q24-caterpillar-inc-financial-results.pdf#page=7"
 ],
 [
  "Bosch Rexroth",
  "Acquisition",
  "2023",
  "",
  "HydraForce · acquisition completed",
  "https://www.boschrexroth.com/en/ch/company/press/bosch-rexroth-completes-hydraforce-acquisition-15488.html"
 ],
 [
  "Oshkosh",
  "Acquisition",
  "2023",
  "",
  "JBT AeroTech · airport equipment · acquisition completed",
  "https://www.oshkoshcorp.com/story/history"
 ],
 [
  "USITC",
  "Trade",
  "2022",
  "US",
  "Mobile access equipment from China — The USITC issued an affirmative threat determination in March. Check product scope and current orders before estimating duties.",
  "https://www.usitc.gov/press_room/news_release/2022/er0324ll1909.htm"
 ],
 [
  "Parker Hannifin",
  "Acquisition",
  "2022",
  "",
  "Meggitt PLC · acquisition completed",
  "https://investors.parker.com/news-events/press-releases/detail/15/parker-completes-acquisition-of-meggitt-plc"
 ],
 [
  "Cummins",
  "Acquisition",
  "2022",
  "",
  "Meritor · axles and brakes · acquisition completed",
  "https://www.cummins.com/en-eu/news/releases/2022/08/03/cummins-completes-acquisition-meritor"
 ],
 [
  "Danfoss",
  "Acquisition",
  "2021",
  "",
  "Eaton hydraulics business · acquisition completed",
  "https://www.eaton.com/us/en-us/company/news-insights/news-releases/2021/eaton-completes-sale-of-its-hydraulics-business-for--3-3-billion.html"
 ],
 [
  "Caterpillar",
  "Acquisition",
  "2021",
  "",
  "Weir Oil & Gas division · SPM · acquisition completed",
  "https://investors.caterpillar.com/news/news-details/2021/Caterpillar-Acquires-Weir-Oil--Gas-Launches-SPM-Oil--Gas/default.aspx"
 ],
 [
  "Interpump",
  "Acquisition",
  "2021",
  "",
  "White Drive Motors & Steering · three companies · acquisition completed",
  "https://www.interpumpgroup.it/sites/default/files/documents/IP%20-%202021%20Annual%20Report.pdf#page=75"
 ],
 [
  "Interpump",
  "Facility",
  "2021",
  "Hopkinsville, Kentucky, US",
  "White Drive Motors & Steering · acquisition footprint",
  "https://www.interpumpgroup.it/sites/default/files/documents/IP%20-%202021%20Annual%20Report.pdf#page=75"
 ],
 [
  "Interpump",
  "Facility",
  "2021",
  "Parchim, Germany",
  "White Drive Motors & Steering · acquisition footprint",
  "https://www.interpumpgroup.it/sites/default/files/documents/IP%20-%202021%20Annual%20Report.pdf#page=75"
 ],
 [
  "Interpump",
  "Facility",
  "2021",
  "Wroclaw, Poland",
  "White Drive Motors & Steering · acquisition footprint",
  "https://www.interpumpgroup.it/sites/default/files/documents/IP%20-%202021%20Annual%20Report.pdf#page=75"
 ],
 [
  "Danfoss",
  "Trade",
  "2021",
  "US",
  "Eaton hydraulics transaction · DOJ required divestitures involving orbital motors and hydraulic steering units. Check exact models before assigning a supplier.",
  "https://www.justice.gov/archives/opa/pr/justice-department-requires-divestitures-transaction-between-global-industrial-and"
 ],
 [
  "Harley-Davidson",
  "Facility event",
  "2019",
  "US",
  "Harley-Davidson consolidates assembly — The 2021 filing describes consolidation from Kansas City, Missouri into York, Pennsylvania through 2019. A plant exit can also shift work within the U.S.",
  "https://www.sec.gov/Archives/edgar/data/793952/000079395222000014/hog-20211231.htm"
 ],
 [
  "Parker Hannifin",
  "Acquisition",
  "2019",
  "",
  "LORD Corporation · acquisition completed",
  "https://investors.parker.com/news-events/press-releases/detail/91/parker-hannifin-completes-lord-acquisition"
 ],
 [
  "City of San Diego",
  "Procurement",
  "2018",
  "San Diego, California, US",
  "Discharge hose · purchase order 4500097594. Different pricing units appear on adjacent lines.",
  "https://apps.sandiego.gov/directories/purchasing/pdf/pos/2018/4500097594.pdf#page=3"
 ],
 [
  "Deere",
  "Acquisition",
  "2017",
  "",
  "Wirtgen · road machinery operations · acquisition completed",
  "https://www.deere.com/assets/pdfs/common/our-company/news/deere-2q19-news-release.pdf#page=19"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Moline, Illinois, US",
  "Hydraulic cylinders and seeding equipment",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Davenport, Iowa, US",
  "Articulated dump trucks, loaders and graders",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Dubuque, Iowa, US",
  "Dozers, skid steers and backhoes",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Des Moines, Iowa, US",
  "Tillage, planting and spraying machinery",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Ottumwa, Iowa, US",
  "Windrowers and forage machinery",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Clarion, Iowa, US",
  "Sprayers",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Paton, Iowa, US",
  "Tillage and planting equipment",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Waterloo, Iowa, US",
  "Tractors, foundry and engines",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Coffeyville, Kansas, US",
  "Transmissions",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Thibodaux, Louisiana, US",
  "Sugarcane harvesters",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Springfield, Missouri, US",
  "Remanufactured axles and engines",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Kernersville, North Carolina, US",
  "Hydraulic excavators",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Fuquay-Varina, North Carolina, US",
  "Utility vehicles and mowers",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Fargo, North Dakota, US",
  "Electronic systems",
  "https://www.deere.com/assets/pdfs/common/our-company/about/jd-world-locations.pdf#page=4"
 ],
 [
  "Deere",
  "Facility",
  "Directory",
  "Waterloo, Iowa, US",
  "7, 8 and 9 Series tractors",
  "https://www-cm-us.deere.com/en-us/our-company/locations/factories/waterloo"
 ]
];
