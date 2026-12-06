"use strict";
const units = {
  g:["Weight",1], kg:["Weight",1000], oz:["Weight",28.349523125], lb:["Weight",453.59237],
  mL:["Volume",1], L:["Volume",1000], "fl oz":["Volume",29.5735295625],
  cup:["Volume",236.5882365], tbsp:["Volume",14.78676478125], tsp:["Volume",4.92892159375],
  pint:["Volume",473.176473], quart:["Volume",946.352946], gallon:["Volume",3785.411784],
  each:["Count",1], dozen:["Count",12]
};
const blank = () => ({name:"", size:"", pack:"g", price:"", used:"", unit:"g"});
const base = () => ({recipe:"", servings:"1", currency:"USD", rows:[blank()]});
const breadExample = () => ({
  recipe:"Banana bread", servings:"8", currency:"USD",
  rows:[
    {name:"All-purpose flour", size:"5", pack:"lb", price:"4.99", used:"250", unit:"g"},
    {name:"Bananas", size:"6", pack:"each", price:"1.80", used:"3", unit:"each"},
    {name:"Butter", size:"1", pack:"lb", price:"4.79", used:"4", unit:"oz"},
    {name:"Sugar", size:"1", pack:"kg", price:"2.69", used:"150", unit:"g"},
    {name:"Eggs", size:"1", pack:"dozen", price:"3.60", used:"2", unit:"each"},
    {name:"Baking soda", size:"16", pack:"oz", price:"1.99", used:"5", unit:"g"}
  ]
});
const cakeExample = () => ({
  recipe:"Vanilla layer cake with buttercream", servings:"10", currency:"USD",
  rows:[
    {name:"All-purpose flour", size:"5", pack:"lb", price:"5.00", used:"0.5", unit:"lb"},
    {name:"Granulated sugar", size:"4", pack:"lb", price:"4.00", used:"0.5", unit:"lb"},
    {name:"Unsalted butter (cake and frosting)", size:"1", pack:"lb", price:"4.80", used:"12", unit:"oz"},
    {name:"Eggs", size:"1", pack:"dozen", price:"3.60", used:"3", unit:"each"},
    {name:"Whole milk", size:"1", pack:"quart", price:"2.40", used:"8", unit:"fl oz"},
    {name:"Powdered sugar", size:"2", pack:"lb", price:"2.80", used:"1", unit:"lb"},
    {name:"Vanilla extract", size:"2", pack:"fl oz", price:"6.00", used:"2", unit:"tsp"},
    {name:"Baking powder", size:"4", pack:"oz", price:"3.20", used:"0.25", unit:"oz"}
  ]
});
const isCakeCalculator = document.body.dataset.calculator === "cake";
const example = isCakeCalculator ? cakeExample : breadExample;
const exampleName = isCakeCalculator ? "vanilla cake" : "banana bread";
const byId = id => document.getElementById(id);
// ISO 4217 List One (2026-09-17), SIX. Includes currency codes with numeric minor units and excludes fund codes.
const currencyData = {
  AED:["UAE Dirham",2,["Dubai","UAE","united arab emirates (the)"]],
  AFN:["Afghani",2,["afghanistan"]],
  ALL:["Lek",2,["albania"]],
  AMD:["Armenian Dram",2,["armenia"]],
  AOA:["Kwanza",2,["angola"]],
  ARS:["Argentine Peso",2,["argentina"]],
  AUD:["Australian Dollar",2,["australia","christmas island","cocos (keeling) islands (the)","heard island and mcdonald islands","kiribati","nauru","norfolk island","tuvalu"]],
  AWG:["Aruban Florin",2,["aruba"]],
  AZN:["Azerbaijan Manat",2,["azerbaijan"]],
  BAM:["Convertible Mark",2,["bosnia and herzegovina"]],
  BBD:["Barbados Dollar",2,["barbados"]],
  BDT:["Taka",2,["bangladesh"]],
  BHD:["Bahraini Dinar",3,["bahrain"]],
  BIF:["Burundi Franc",0,["burundi"]],
  BMD:["Bermudian Dollar",2,["bermuda"]],
  BND:["Brunei Dollar",2,["brunei darussalam"]],
  BOB:["Boliviano",2,["bolivia (plurinational state of)"]],
  BRL:["Brazilian Real",2,["brazil"]],
  BSD:["Bahamian Dollar",2,["bahamas (the)"]],
  BTN:["Ngultrum",2,["bhutan"]],
  BWP:["Pula",2,["botswana"]],
  BYN:["Belarusian Ruble",2,["belarus"]],
  BZD:["Belize Dollar",2,["belize"]],
  CAD:["Canadian Dollar",2,["canada"]],
  CDF:["Congolese Franc",2,["congo (the democratic republic of the)"]],
  CHF:["Swiss Franc",2,["liechtenstein","switzerland"]],
  CLP:["Chilean Peso",0,["chile"]],
  CNY:["Yuan Renminbi",2,["Chinese yuan","PRC","RMB","china","mainland China"]],
  COP:["Colombian Peso",2,["colombia"]],
  CRC:["Costa Rican Colon",2,["costa rica"]],
  CUP:["Cuban Peso",2,["cuba"]],
  CVE:["Cabo Verde Escudo",2,["Cape Verde","cabo verde"]],
  CZK:["Czech Koruna",2,["Czech Republic","czechia"]],
  DJF:["Djibouti Franc",0,["djibouti"]],
  DKK:["Danish Krone",2,["denmark","faroe islands (the)","greenland"]],
  DOP:["Dominican Peso",2,["dominican republic (the)"]],
  DZD:["Algerian Dinar",2,["algeria"]],
  EGP:["Egyptian Pound",2,["egypt"]],
  ERN:["Nakfa",2,["eritrea"]],
  ETB:["Ethiopian Birr",2,["ethiopia"]],
  EUR:["Euro",2,["EU","European Union","Eurozone","andorra","austria","belgium","bulgaria","croatia","cyprus","estonia","european union","finland","france","french guiana","french southern territories (the)","germany","greece","guadeloupe","holy see (the)","ireland","italy","latvia","lithuania","luxembourg","malta","martinique","mayotte","monaco","montenegro","netherlands (the)","portugal","réunion","saint barthélemy","saint martin (french part)","saint pierre and miquelon","san marino","slovakia","slovenia","spain","åland islands"]],
  FJD:["Fiji Dollar",2,["fiji"]],
  FKP:["Falkland Islands Pound",2,["falkland islands (the) [malvinas]"]],
  GBP:["Pound Sterling",2,["Britain","British pound","England","Great Britain","Northern Ireland","Scotland","U.K.","UK","Wales","guernsey","isle of man","jersey","united kingdom of great britain and northern ireland (the)"]],
  GEL:["Lari",2,["georgia"]],
  GHS:["Ghana Cedi",2,["ghana"]],
  GIP:["Gibraltar Pound",2,["gibraltar"]],
  GMD:["Dalasi",2,["gambia (the)"]],
  GNF:["Guinean Franc",0,["guinea"]],
  GTQ:["Quetzal",2,["guatemala"]],
  GYD:["Guyana Dollar",2,["guyana"]],
  HKD:["Hong Kong Dollar",2,["hong kong"]],
  HNL:["Lempira",2,["honduras"]],
  HTG:["Gourde",2,["haiti"]],
  HUF:["Forint",2,["hungary"]],
  IDR:["Rupiah",2,["indonesia"]],
  ILS:["New Israeli Sheqel",2,["israel"]],
  INR:["Indian Rupee",2,["bhutan","india"]],
  IQD:["Iraqi Dinar",3,["iraq"]],
  IRR:["Iranian Rial",2,["iran (islamic republic of)"]],
  ISK:["Iceland Krona",0,["iceland"]],
  JMD:["Jamaican Dollar",2,["jamaica"]],
  JOD:["Jordanian Dinar",3,["jordan"]],
  JPY:["Yen",0,["japan"]],
  KES:["Kenyan Shilling",2,["kenya"]],
  KGS:["Som",2,["kyrgyzstan"]],
  KHR:["Riel",2,["cambodia"]],
  KMF:["Comorian Franc",0,["comoros (the)"]],
  KPW:["North Korean Won",2,["North Korea","korea (the democratic people’s republic of)"]],
  KRW:["Won",0,["South Korea","korea (the republic of)"]],
  KWD:["Kuwaiti Dinar",3,["kuwait"]],
  KYD:["Cayman Islands Dollar",2,["cayman islands (the)"]],
  KZT:["Tenge",2,["kazakhstan"]],
  LAK:["Lao Kip",2,["lao people’s democratic republic (the)"]],
  LBP:["Lebanese Pound",2,["lebanon"]],
  LKR:["Sri Lanka Rupee",2,["sri lanka"]],
  LRD:["Liberian Dollar",2,["liberia"]],
  LSL:["Loti",2,["lesotho"]],
  LYD:["Libyan Dinar",3,["libya"]],
  MAD:["Moroccan Dirham",2,["morocco","western sahara"]],
  MDL:["Moldovan Leu",2,["moldova (the republic of)"]],
  MGA:["Malagasy Ariary",2,["madagascar"]],
  MKD:["Denar",2,["Macedonia","north macedonia"]],
  MMK:["Kyat",2,["Burma","myanmar"]],
  MNT:["Tugrik",2,["mongolia"]],
  MOP:["Pataca",2,["macao"]],
  MRU:["Ouguiya",2,["mauritania"]],
  MUR:["Mauritius Rupee",2,["mauritius"]],
  MVR:["Rufiyaa",2,["maldives"]],
  MWK:["Malawi Kwacha",2,["malawi"]],
  MXN:["Mexican Peso",2,["mexico"]],
  MYR:["Malaysian Ringgit",2,["malaysia"]],
  MZN:["Mozambique Metical",2,["mozambique"]],
  NAD:["Namibia Dollar",2,["namibia"]],
  NGN:["Naira",2,["nigeria"]],
  NIO:["Cordoba Oro",2,["nicaragua"]],
  NOK:["Norwegian Krone",2,["bouvet island","norway","svalbard and jan mayen"]],
  NPR:["Nepalese Rupee",2,["nepal"]],
  NZD:["New Zealand Dollar",2,["cook islands (the)","new zealand","niue","pitcairn","tokelau"]],
  OMR:["Rial Omani",3,["oman"]],
  PAB:["Balboa",2,["panama"]],
  PEN:["Sol",2,["peru"]],
  PGK:["Kina",2,["papua new guinea"]],
  PHP:["Philippine Peso",2,["philippines (the)"]],
  PKR:["Pakistan Rupee",2,["pakistan"]],
  PLN:["Zloty",2,["poland"]],
  PYG:["Guarani",0,["paraguay"]],
  QAR:["Qatari Rial",2,["qatar"]],
  RON:["Romanian Leu",2,["romania"]],
  RSD:["Serbian Dinar",2,["serbia"]],
  RUB:["Russian Ruble",2,["russian federation (the)"]],
  RWF:["Rwanda Franc",0,["rwanda"]],
  SAR:["Saudi Riyal",2,["saudi arabia"]],
  SBD:["Solomon Islands Dollar",2,["solomon islands"]],
  SCR:["Seychelles Rupee",2,["seychelles"]],
  SDG:["Sudanese Pound",2,["sudan (the)"]],
  SEK:["Swedish Krona",2,["sweden"]],
  SGD:["Singapore Dollar",2,["singapore"]],
  SHP:["Saint Helena Pound",2,["saint helena, ascension and tristan da cunha"]],
  SLE:["Leone",2,["sierra leone"]],
  SOS:["Somali Shilling",2,["somalia"]],
  SRD:["Surinam Dollar",2,["suriname"]],
  SSP:["South Sudanese Pound",2,["south sudan"]],
  STN:["Dobra",2,["sao tome and principe"]],
  SVC:["El Salvador Colon",2,["el salvador"]],
  SYP:["Syrian Pound",2,["syrian arab republic"]],
  SZL:["Lilangeni",2,["eswatini"]],
  THB:["Baht",2,["thailand"]],
  TJS:["Somoni",2,["tajikistan"]],
  TMT:["Turkmenistan New Manat",2,["turkmenistan"]],
  TND:["Tunisian Dinar",3,["tunisia"]],
  TOP:["Pa’anga",2,["tonga"]],
  TRY:["Turkish Lira",2,["Turkey","Turkiye","türki̇ye"]],
  TTD:["Trinidad and Tobago Dollar",2,["trinidad and tobago"]],
  TWD:["New Taiwan Dollar",2,["Taiwan","taiwan (province of china)"]],
  TZS:["Tanzanian Shilling",2,["tanzania, united republic of"]],
  UAH:["Hryvnia",2,["ukraine"]],
  UGX:["Uganda Shilling",0,["uganda"]],
  USD:["US Dollar",2,["America","U.S.","USA","United States","United States of America","american samoa","bonaire, sint eustatius and saba","british indian ocean territory (the)","ecuador","el salvador","guam","haiti","marshall islands (the)","micronesia (federated states of)","northern mariana islands (the)","palau","panama","puerto rico","timor-leste","turks and caicos islands (the)","united states minor outlying islands (the)","united states of america (the)","virgin islands (british)","virgin islands (u.s.)"]],
  UYU:["Peso Uruguayo",2,["uruguay"]],
  UZS:["Uzbekistan Sum",2,["uzbekistan"]],
  VED:["Bolívar Soberano",2,["venezuela (bolivarian republic of)"]],
  VES:["Bolívar Soberano",2,["venezuela (bolivarian republic of)"]],
  VND:["Dong",0,["viet nam"]],
  VUV:["Vatu",0,["vanuatu"]],
  WST:["Tala",2,["samoa"]],
  XAF:["CFA Franc BEAC",0,["cameroon","central african republic (the)","chad","congo (the)","equatorial guinea","gabon"]],
  XCD:["East Caribbean Dollar",2,["anguilla","antigua and barbuda","dominica","grenada","montserrat","saint kitts and nevis","saint lucia","saint vincent and the grenadines"]],
  XCG:["Caribbean Guilder",2,["curaçao","sint maarten (dutch part)"]],
  XOF:["CFA Franc BCEAO",0,["Ivory Coast","benin","burkina faso","côte d'ivoire","guinea-bissau","mali","niger (the)","senegal","togo"]],
  XPF:["CFP Franc",0,["french polynesia","new caledonia","wallis and futuna"]],
  YER:["Yemeni Rial",2,["yemen"]],
  ZAR:["Rand",2,["lesotho","namibia","south africa"]],
  ZMW:["Zambian Kwacha",2,["zambia"]],
  ZWG:["Zimbabwe Gold",2,["zimbabwe"]]
};
const popularCurrencies = ["USD","EUR","GBP","CAD","AUD","JPY","CNY","CHF","INR"];
const storageKey = isCakeCalculator ? "pantry-ledger-cake-v1" : "pantry-ledger-recipe-v1";
function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.rows) && saved.rows.length && Object.hasOwn(currencyData, saved.currency)) return saved;
  } catch {}
  return isCakeCalculator ? example() : base();
}
let state = restore();
let nextRowId = 0;
const list = byId("ingredients");

const fields = ["recipe","servings"];
const currencyNames = new Intl.DisplayNames(["en"], {type:"currency"});
const currencyTrigger = byId("currency");
const currencyPanel = byId("currency-panel");
const currencySearch = byId("currency-search");
const currencyResults = byId("currency-results");
function normalizeSearch(value) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, " ").trim();
}
const currencyOptions = Object.entries(currencyData).map(([code, [isoName,,entities]]) => {
  const displayName = currencyNames.of(code);
  const name = displayName === code ? isoName : displayName;
  return {code,name,search:normalizeSearch([code,name,isoName,...entities].join(" "))};
}).sort((a,b) => a.name.localeCompare(b.name, "en"));
const currencyByCode = new Map(currencyOptions.map(option => [option.code,option]));
const popularOptions = popularCurrencies.map(code => currencyByCode.get(code));

function updateCurrencyButton() {
  const option = currencyByCode.get(state.currency);
  const label = option.code + " — " + option.name;
  byId("currency-value").textContent = label;
  currencyTrigger.title = label;
}
function currencySection(title, options) {
  const section = document.createElement("section");
  const heading = document.createElement("h3");
  heading.textContent = title;
  section.append(heading);
  for (const option of options) {
    const button = document.createElement("button");
    const code = document.createElement("strong");
    const name = document.createElement("span");
    button.type = "button";
    button.className = "currency-option";
    button.dataset.code = option.code;
    button.setAttribute("aria-pressed", String(option.code === state.currency));
    code.textContent = option.code;
    name.textContent = option.name;
    button.append(code,name);
    section.append(button);
  }
  return section;
}
function renderCurrencies() {
  const query = normalizeSearch(currencySearch.value);
  const words = query.split(" ");
  const matches = query ? currencyOptions.filter(option => words.every(word => option.search.includes(word))) : currencyOptions;
  currencyResults.replaceChildren();
  currencyResults.scrollTop = 0;
  if (!query) {
    currencyResults.append(currencySection("Popular currencies", popularOptions));
    currencyResults.append(currencySection("All currencies", matches));
  } else if (matches.length) {
    matches.sort((a,b) => Number(b.code.toLowerCase() === query) - Number(a.code.toLowerCase() === query));
    currencyResults.append(currencySection("Search results", matches));
  } else {
    const empty = document.createElement("p");
    empty.textContent = "No currencies found. Try a country name or a three-letter code.";
    currencyResults.append(empty);
  }
  byId("currency-status").textContent = query ? matches.length + " currencies found" : "";
}
function closeCurrencyPicker(returnFocus = false) {
  currencyTrigger.setAttribute("aria-expanded", "false");
  currencyPanel.hidden = true;
  if (returnFocus) currencyTrigger.focus();
}
currencyTrigger.addEventListener("click", () => {
  if (!currencyPanel.hidden) {
    closeCurrencyPicker();
    return;
  }
  currencyPanel.hidden = false;
  currencyTrigger.setAttribute("aria-expanded", "true");
  currencySearch.value = "";
  renderCurrencies();
  currencySearch.focus();
});
currencySearch.addEventListener("input", renderCurrencies);
currencyResults.addEventListener("click", event => {
  const button = event.target.closest("[data-code]");
  if (!button) return;
  state.currency = button.dataset.code;
  updateCurrencyButton();
  update();
  save();
  closeCurrencyPicker(true);
});
const currencyField = byId("currency-field");
document.addEventListener("pointerdown", event => {
  if (!currencyPanel.hidden && !currencyField.contains(event.target)) closeCurrencyPicker();
});
currencyField.addEventListener("focusout", event => {
  if (event.relatedTarget && !currencyField.contains(event.relatedTarget)) closeCurrencyPicker();
});
currencyField.addEventListener("keydown", event => {
  if (currencyPanel.hidden) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeCurrencyPicker(true);
    return;
  }
  const options = Array.from(currencyResults.querySelectorAll(".currency-option"));
  const index = options.indexOf(document.activeElement);
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (event.key === "ArrowUp" && index <= 0) currencySearch.focus();
    else options[index + (event.key === "ArrowDown" ? 1 : -1)]?.focus();
  } else if (event.key === "Enter" && event.target === currencySearch && options.length) {
    event.preventDefault();
    options[0].click();
  }
});
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
}
function itemCost(row) {
  if (![row.name,row.size,row.price,row.used].some(value => value.trim())) return {};
  const group = units[row.pack][0];
  if (group !== units[row.unit][0]) return {error:"Choose two units of the same type (weight, volume, or count).",fields:["pack","unit"]};
  const invalid = ["size","price","used"].filter(key => {
    const value = Number(row[key]);
    return !row[key] || !Number.isFinite(value) || value < 0 || (key === "size" && value === 0);
  });
  if (invalid.length) return {error:"Enter a positive package size, a price, and the amount used.",fields:invalid};
  const value = Number(row.used) / Number(row.size) * (units[row.unit][1] / units[row.pack][1]) * Number(row.price);
  if (!Number.isFinite(value)) return {error:"These values are too large to calculate.",fields:["size","price","used"]};
  return {value};
}
function update() {
  const [,digits] = currencyData[state.currency];
  const format = new Intl.NumberFormat("en-US", {
    style:"currency", currency:state.currency, minimumFractionDigits:digits, maximumFractionDigits:digits
  });
  const valid = [];
  let missing = 0;
  list.querySelectorAll(".ingredient").forEach((node,index) => {
    const row = state.rows[index];
    const result = itemCost(row);
    const issue = node.querySelector(".issue");
    issue.textContent = result.error || "";
    issue.hidden = !result.error;
    node.querySelectorAll("[data-field]").forEach(control => {
      if (result.fields?.includes(control.dataset.field)) control.setAttribute("aria-invalid","true");
      else control.removeAttribute("aria-invalid");
    });
    node.querySelector(".remove").disabled = state.rows.length === 1;
    node.querySelector("[data-cost]").textContent = result.value === undefined ? "—" : format.format(result.value);
    if (result.value !== undefined) valid.push({name:row.name.trim() || "Ingredient " + (index + 1),value:result.value});
    if (result.error) missing++;
  });
  const total = valid.reduce((sum,item) => sum + item.value, 0);
  const servings = Number(state.servings);
  const validServings = Number.isSafeInteger(servings) && servings > 0;
  const canShowCosts = valid.length > 0 && Number.isFinite(total);
  byId("servings").setAttribute("aria-invalid",String(!validServings));
  byId("serving-count").textContent = validServings ? servings.toLocaleString("en-US") : "—";
  byId("total-cost").textContent = canShowCosts ? format.format(total) : "—";
  byId("per-serving").textContent = canShowCosts && validServings ? format.format(total / servings) : "—";
  const messages = [];
  if (missing) messages.push(missing === 1 ? "1 ingredient excluded. Check its values." : missing + " ingredients excluded. Check their values.");
  if (!validServings) messages.push("Enter a whole number of servings greater than zero.");
  if (!Number.isFinite(total)) messages.push("The combined cost is too large to display.");
  if (!messages.length) messages.push(canShowCosts ? "Ingredient costs only" : "Enter your ingredients to see the cost.");
  byId("status").textContent = messages.join(" ");
  const breakdown = byId("breakdown");
  breakdown.replaceChildren();
  const sorted = valid.filter(item => item.value > 0).sort((a,b) => b.value - a.value).slice(0,4);
  byId("empty-breakdown").hidden = sorted.length > 0;
  for (const item of sorted) {
    const entry = document.createElement("li");
    const name = document.createElement("span");
    const amount = document.createElement("strong");
    const track = document.createElement("div");
    const bar = document.createElement("div");
    name.textContent = item.name;
    amount.textContent = format.format(item.value);
    track.className = "track";
    track.setAttribute("aria-hidden","true");
    bar.className = "bar";
    bar.style.width = (item.value / sorted[0].value * 100) + "%";
    track.append(bar);
    entry.append(name,amount,track);
    breakdown.append(entry);
  }
}
function addRow(row) {
  const node = byId("ingredient-template").content.firstElementChild.cloneNode(true);
  const issue = node.querySelector(".issue");
  issue.id = "ingredient-issue-" + (++nextRowId);
  for (const select of node.querySelectorAll("select")) {
    for (const group of ["Weight","Volume","Count"]) {
      const options = document.createElement("optgroup");
      options.label = group;
      for (const [unit,[type]] of Object.entries(units)) {
        if (type === group) options.append(new Option(unit,unit));
      }
      select.append(options);
    }
  }
  for (const control of node.querySelectorAll("[data-field]")) {
    const key = control.dataset.field;
    control.value = row[key];
    control.setAttribute("aria-describedby",issue.id);
    control.addEventListener("input",() => {
      const oldUnit = row[key];
      row[key] = control.value;
      if (key === "pack" && row.unit === oldUnit && !row.used) {
        row.unit = row.pack;
        node.querySelector('[data-field="unit"]').value = row.unit;
      }
      update();
      save();
    });
  }
  node.querySelector(".remove").addEventListener("click",() => {
    const neighbor = node.nextElementSibling || node.previousElementSibling;
    state.rows.splice(state.rows.indexOf(row),1);
    node.remove();
    update();
    save();
    neighbor?.querySelector('[data-field="name"]').focus();
  });
  list.append(node);
  return node;
}
function draw() {
  for (const key of fields) byId(key).value = state[key];
  updateCurrencyButton();
  list.replaceChildren();
  state.rows.forEach(addRow);
  update();
  save();
}
for (const key of fields) {
  byId(key).addEventListener("input",event => {
    state[key] = event.target.value;
    update();
    save();
  });
}
byId("add").addEventListener("click",() => {
  const row = blank();
  state.rows.push(row);
  const node = addRow(row);
  update();
  save();
  node.querySelector('[data-field="name"]').focus();
});
function hasRecipe() {
  return state.recipe.trim() || state.rows.some(row => [row.name,row.size,row.price,row.used].some(value => value.trim()));
}
byId("example").addEventListener("click",() => {
  if (hasRecipe() && !confirm(`Replace this recipe with the ${exampleName} example?`)) return;
  state = example();
  draw();
});
byId("clear").addEventListener("click",() => {
  if (hasRecipe() && !confirm("Clear this recipe?")) return;
  state = {...base(),currency:state.currency};
  draw();
  byId("recipe").focus();
});
const importUnits = {
  g:"g", gram:"g", grams:"g", gramm:"g", kg:"kg", kilogram:"kg", kilograms:"kg",
  oz:"oz", ounce:"oz", ounces:"oz", lb:"lb", lbs:"lb", pound:"lb", pounds:"lb",
  ml:"mL", milliliter:"mL", milliliters:"mL", millilitre:"mL", millilitres:"mL",
  l:"L", liter:"L", liters:"L", litre:"L", litres:"L",
  "fl oz":"fl oz", "fluid ounce":"fl oz", "fluid ounces":"fl oz",
  cup:"cup", cups:"cup", tbsp:"tbsp", tablespoon:"tbsp", tablespoons:"tbsp",
  tsp:"tsp", teaspoon:"tsp", teaspoons:"tsp",
  pint:"pint", pints:"pint", qt:"quart", quart:"quart", quarts:"quart",
  gal:"gallon", gallon:"gallon", gallons:"gallon", dozen:"dozen",
  each:"each", pc:"each", pcs:"each", piece:"each", pieces:"each", stück:"each"
};
const importFractions = {
  "¼":"1/4", "½":"1/2", "¾":"3/4", "⅓":"1/3", "⅔":"2/3",
  "⅛":"1/8", "⅜":"3/8", "⅝":"5/8", "⅞":"7/8"
};
const importUnitPattern = new RegExp(
  "^(" + Object.keys(importUnits).sort((a, b) => b.length - a.length).join("|") + ")\\.?(?=\\s|$)\\s*", "i"
);

function parseIngredient(line) {
  const normalized = line.replace(/[¼½¾⅓⅔⅛⅜⅝⅞]/g, char => " " + importFractions[char]).trim();
  const match = normalized.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:[.,]\d+)?|[.,]\d+)\s*(?=[\p{L}\d(])/u);
  if (!match) return null;
  const [, amount] = match;
  const [first, second] = amount.split(/\s+/);
  const fraction = second || first;
  const [numerator, denominator] = fraction.split("/").map(Number);
  const used = fraction.includes("/")
    ? (second ? Number(first) : 0) + numerator / denominator
    : Number(first.replace(",", "."));
  const rest = normalized.slice(match[0].length);
  if (!Number.isFinite(used) || used <= 0 || /^[\d(/]|^to\s|^(pinch|clove|can|bunch|handful|dash|packet|package|stick|slice)s?\b/i.test(rest)) return null;
  const unitMatch = rest.match(importUnitPattern);
  const unit = unitMatch ? importUnits[unitMatch[1].toLowerCase()] : "each";
  const name = (unitMatch ? rest.slice(unitMatch[0].length) : rest).replace(/^of\s+/i, "").trim();
  return name ? {...blank(), name, used:String(Number(used.toPrecision(12))), unit, pack:unit} : null;
}

function parseRecipe(text) {
  const lines = text.split(/\r?\n/).map(line => line.trim().replace(/^(?:[-*•–]\s+|#{1,6}\s+)/, "").trim()).filter(Boolean);
  const result = {recipe:"", servings:"", rows:[], review:[]};
  const ingredientHeading = /^(?:ingredients|zutaten|ingrédients|ingredientes)\s*:?\s*$/i;
  const hasHeading = lines.some(line => ingredientHeading.test(line));
  let inIngredients = !hasHeading;
  for (const [index, line] of lines.entries()) {
    if (/^(?:(?:cooking |preparation )?(?:directions|instructions|method|steps|zubereitung|préparation|preparación)|notes|nutrition)\s*(?:[:.]|$)/i.test(line)) break;
    if (ingredientHeading.test(line)) {
      inIngredients = true;
      continue;
    }
    const servings = line.match(/^(?:serves|servings|yield|makes|portions?|portionen)\s*:?\s*(\d+)(?:\s+(?:servings?|people|portions?|portionen|slices?|pieces?))?\s*$/i)
      || line.match(/^(\d+)\s+(?:servings?|portions?|portionen)\s*$/i);
    if (servings) {
      if (Number.isSafeInteger(Number(servings[1])) && Number(servings[1]) > 0) result.servings = servings[1];
      continue;
    }
    const title = line.match(/^(?:recipe(?: name)?|title|rezept(?:name)?)\s*:\s*(.+)$/i);
    if (title || (index === 0 && !/^\d|^https?:|[,;:]|\bto taste\b/i.test(line) && !/^[•*-]/.test(text.trimStart()) && (hasHeading || lines.slice(1).some(item => parseIngredient(item))))) {
      result.recipe = (title?.[1] || line).slice(0, 120);
      continue;
    }
    if (!inIngredients) continue;
    if (result.rows.length >= 150) {
      result.review.push(line);
      continue;
    }
    const row = parseIngredient(line);
    if (row) {
      result.rows.push(row);
    } else if (hasHeading || /^(?:\d|salt\b|pepper\b)|\bto taste\b/i.test(line)) {
      result.rows.push({...blank(), name:line});
      result.review.push(line);
    } else {
      result.review.push(line);
    }
  }
  return result;
}

const importDialog = byId("import-dialog");
const importText = byId("import-text");
const importApply = byId("apply-import");
const importPreview = byId("import-preview");
const importItems = byId("import-items");
let pendingRecipe;

function resetImportPreview() {
  pendingRecipe = undefined;
  importPreview.textContent = "";
  importItems.replaceChildren();
  importApply.disabled = true;
}

byId("open-import").addEventListener("click", () => {
  importDialog.showModal();
  importText.focus();
});
byId("close-import").addEventListener("click", () => importDialog.close());
importText.addEventListener("input", resetImportPreview);
byId("preview-import").addEventListener("click", () => {
  resetImportPreview();
  const parsed = parseRecipe(importText.value);
  if (!parsed.rows.length) {
    importPreview.textContent = "No ingredients found. Try putting each ingredient on its own line.";
    return;
  }
  pendingRecipe = parsed;
  const details = [parsed.recipe, parsed.servings ? parsed.servings + " servings" : "Servings not detected", parsed.rows.length + " ingredient rows"];
  importPreview.textContent = details.filter(Boolean).join(" · ");
  if (parsed.review.length) {
    importPreview.textContent += ". Check " + parsed.review.length + " lines for missing amounts or skipped text.";
  }
  for (const row of parsed.rows) {
    const item = document.createElement("li");
    item.textContent = row.used ? row.used + " " + row.unit + " " + row.name : row.name + " (check amount)";
    importItems.append(item);
  }
  const skipped = parsed.review.filter(line => !parsed.rows.some(row => row.name === line && !row.used));
  for (const line of skipped) {
    const item = document.createElement("li");
    item.textContent = "Skipped: " + line;
    importItems.append(item);
  }
  importApply.disabled = false;
});
importApply.addEventListener("click", () => {
  if (!pendingRecipe) return;
  if (hasRecipe() && !confirm("Replace your current recipe and ingredient prices with this import?")) return;
  state = {
    ...base(), currency:state.currency, recipe:pendingRecipe.recipe,
    servings:pendingRecipe.servings, rows:pendingRecipe.rows
  };
  draw();
  importDialog.close();
  importText.value = "";
  resetImportPreview();
  byId(state.servings ? "recipe" : "servings").focus();
});
draw();
