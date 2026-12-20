import type { Article } from "./types";

export const storageGuides: Article[] = [
  {
    id: "long-life-foods",
    kind: "guide",
    domain: "storage",
    title: "Long-Life Foods to Buy and Store",
    summary:
      "A UK master list of long-life staples, with shelf lives, calories, and why white rice keeps while brown rice goes rancid.",
    severity: "routine",
    tags: ["food storage", "white rice", "oats", "beans", "honey", "salt", "stockpile"],
    minutes: 10,
    related: ["mylar-oxygen-absorbers", "home-canning-uk", "uk-bulk-food", "emergency-nutrition"],
    sections: [
      {
        heading: "What to buy first",
        body: [
          "A long store starts with calories that stay edible for years: white rice, oats, dried pulses, pasta, sugar, honey, salt, and a rotation of tins. Open the filterable master list for shelf life, calories per kilogram, and storage notes.",
        ],
        bullets: [
          "White rice, rolled oats, wheat berries, and dried pasta.",
          "Dried beans, lentils, and split peas.",
          "White sugar, pure honey, and non-iodised salt.",
          "Skim milk powder, powdered egg, ghee, and coconut oil.",
          "Tinned mackerel or sardines, corned beef, tinned tomatoes, and tinned beans.",
          "Yeast, baking powder, multivitamins, and oral rehydration salts.",
        ],
      },
      {
        heading: "Why brown rice does not belong in a 25-year store",
        body: [
          "White rice can last 25–30 years when it is dry, sealed away from oxygen, and kept cool, because milling removes the bran. Brown rice still has that oily bran. The oils oxidise and the rice goes rancid, often within 6–12 months in a cupboard. The same problem hits nuts, wholemeal flour, and other high-oil foods. Store those for eating soon, not for a decade.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "Use the master list as a shopping and rotation sheet. Eat the oldest sound food first, and replace what you eat.",
          },
        ],
      },
      {
        heading: "Storage conditions that actually matter",
        bullets: [
          "Cool, dark, and dry beats a warm airing cupboard.",
          "Oxygen, moisture, light, heat, insects, and rodents are the usual causes of loss.",
          "Write the food and packing date on every bag and bucket.",
          "Tins are a medium store. Rotate them. Do not eat from swollen, badly dented, rusty, or leaking tins.",
        ],
      },
    ],
  },
  {
    id: "mylar-oxygen-absorbers",
    kind: "guide",
    domain: "storage",
    title: "Mylar Bags & Oxygen Absorbers",
    summary:
      "How to pack dry staples in Mylar with oxygen absorbers, seal them with a household iron, and store the bags in rodent-proof buckets.",
    severity: "high",
    tags: ["mylar", "oxygen absorber", "bucket", "food storage", "rice"],
    minutes: 11,
    related: ["long-life-foods", "uk-bulk-food", "home-canning-uk"],
    sections: [
      {
        heading: "Bags, buckets, and absorber size",
        bullets: [
          "5 mil Mylar is usable for shorter stores. 7 mil resists punctures better and is the better choice for a long store.",
          "The Mylar bag is the oxygen and moisture barrier. The bucket is rodent and crush protection. A bag alone is easy for mice to chew.",
          "Work quickly once oxygen absorbers are opened. They start working in air.",
        ],
        table: {
          headers: ["Bag or bucket size", "Typical oxygen absorber"],
          rows: [
            ["About 1 litre / 1 quart", "100–300 cc"],
            ["About 4 litres / 1 gallon", "300–500 cc"],
            ["About 20 litres / 5 gallon bucket liner", "1,500–2,000 cc"],
          ],
        },
      },
      {
        heading: "Pack and seal",
        steps: [
          "Use only dry food, ideally at or below about 10% moisture. Fill the Mylar bag and leave a few centimetres at the top for the seal.",
          "Add the oxygen absorber, press out as much air as you can, and seal at once.",
          "Seal with a standard household clothes iron or a hair straightener on a wooden board. Protect the bag with a thin cloth or baking paper if the iron is fierce. Draw the iron slowly across the mouth so the seal is continuous.",
          "Leave the bag for 24 hours. A good pack pulls tighter as the absorber takes up oxygen. A bag that stays loose may have a failed seal or a dead absorber.",
          "Label the bag, then put it in a lidded food-grade bucket. Close the lid fully.",
        ],
        diagram: "mylar-seal",
      },
      {
        heading: "Do not rules",
        bullets: [
          "Never use oxygen absorbers with sugar or salt. Both can set rock-hard.",
          "Never seal high-moisture food, above about 10%, or high-oil food such as brown rice, nuts, or wholemeal flour. Moisture plus a sealed low-oxygen pack is a botulism risk, and oils go rancid.",
          "Do not pack food that is already damp, warm from cooking, or infested.",
          "Do not rely on a vacuum cleaner as a substitute for a proper seal and absorber.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Oxygen absorbers are for dry staples only. Sugar, salt, wet food, and oily food do not belong in an oxygen-absorbed Mylar pack.",
          },
        ],
      },
    ],
  },
  {
    id: "home-canning-uk",
    kind: "guide",
    domain: "storage",
    title: "Home Canning & Bottling with UK Kilner and Mason Jars",
    summary:
      "Water-bath bottling for high-acid food, pressure canning for low-acid food, jar seals, and botulism red flags.",
    severity: "critical",
    tags: ["canning", "kilner", "mason jar", "botulism", "pressure canner", "water bath"],
    minutes: 13,
    related: ["long-life-foods", "food-preservation", "mylar-oxygen-absorbers", "fish-preservation"],
    sections: [
      {
        heading: "Two methods, two jobs",
        body: [
          "Home canning is safe only when the method matches the food. High-acid food can be processed in a boiling water bath. Low-acid food must be pressure canned. A domestic pressure cooker is not automatically a canner; use a vessel rated for canning and follow a tested process.",
        ],
        bullets: [
          "Water-bath canning is for high-acid foods only, pH below 4.6: fruit, jams, pickles, and properly acidified tomatoes.",
          "Pressure canning is mandatory for all low-acid foods: meat, sea fish, broths, beans, and plain vegetables.",
          "A pressure canner must reach about 116°C, typically 10–15 PSI depending on the gauge, the recipe, and altitude. Follow the canner manual. Most UK and Irish coasts are near sea level, but the manual still rules.",
          "Traditional Kilner clip jars with rubber rings are widely used for jams and fruit bottling. Many are not rated for pressure canning. Use jars and lids rated for the method you are using.",
        ],
        diagram: "canning-jars",
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Clostridium botulinum spores survive boiling. Low-acid food canned in a water bath can look normal and still be deadly. Do not invent processing times.",
          },
        ],
      },
      {
        heading: "Jars, headspace, and seals",
        steps: [
          "Inspect jars for chips. Wash them. Sterilise jars as the recipe requires, often by heating them so they are hot when filled.",
          "Use new lids or sound rubber seals as the jar system requires. Do not reuse a lid that is meant for one seal.",
          "Leave the headspace the recipe states, usually about 1 cm for many preserves and more for some pressure-canned foods. Too little headspace causes siphoning and failed seals.",
          "Wipe rims clean before closing. Food on the rim is a common cause of a failed seal.",
          "After cooling, test the seal: a two-piece lid should be concave and should not flex. A clip jar should hold its seal when the clip is released, if that is the maker’s test. Refrigerate any jar that did not seal and eat it soon.",
        ],
      },
      {
        heading: "Botulism red flags",
        bullets: [
          "A bulging lid, a broken seal, spurting liquid, foam, or a bad smell means discard the jar. Do not taste it.",
          "Botulism toxin can be present without a bad smell. Absence of a smell is not proof of safety.",
          "If low-acid food was processed in a water bath, or the pressure or time is unknown, discard it.",
          "Boiling suspect food is not a reliable home remedy for botulism risk. When in doubt, throw it out.",
        ],
      },
    ],
  },
  {
    id: "uk-bulk-food",
    kind: "guide",
    domain: "storage",
    title: "Where to Buy Bulk Food in the UK",
    summary:
      "Practical UK sources for rice, pulses, flour, and the buckets, Mylar bags, and oxygen absorbers used to store them.",
    severity: "routine",
    tags: ["bulk food", "costco", "suma", "asian supermarket", "mylar", "uk"],
    minutes: 8,
    related: ["long-life-foods", "mylar-oxygen-absorbers", "cornwall-growing-tactics"],
    sections: [
      {
        heading: "Cheap staples",
        bullets: [
          "Asian and Indian supermarkets are often the cheapest source of 10–20 kg sacks of white rice, lentils, chickpeas, and spices.",
          "Costco UK is useful for bulk rice, oats, tins, and oil if you can reach a warehouse and store the quantity.",
          "Booker and Makro supply catering packs. You usually need a trade account or a day pass, depending on the branch.",
          "UK bulk wholefood suppliers include BuyWholefoodsOnline, Suma Wholefoods, and Real Foods. Shipton Mill is a practical source for bulk flour and grains.",
          "Local farm shops and mills, including in Cornwall, can supply flour, oats, and sometimes whole grain. Ask what is milled locally and how fresh the flour is. Wholemeal flour is a short store.",
        ],
      },
      {
        heading: "Buckets, Mylar, and absorbers",
        bullets: [
          "Food-grade buckets come from catering suppliers, homebrew shops, and some hardware stores. Confirm the plastic is food-grade and the lid fits tightly.",
          "Buy 7 mil Mylar bags and oxygen absorbers from UK preparedness, vacuum-packing, or catering suppliers. Check the bag size against your bucket before you order.",
          "Keep spare lids, labels, and a permanent marker with the packing kit.",
          "Prices and stock change. The useful habit is to buy staples when they are cheap, pack them dry, and rotate them.",
        ],
      },
    ],
  },
];
