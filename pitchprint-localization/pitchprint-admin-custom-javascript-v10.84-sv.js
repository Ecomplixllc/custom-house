/* global globalThis */
/*
 * Custom House PitchPrint v10.84 — Swedish layout labels
 * Append this block to PitchPrint Admin > Settings > Custom JavaScript.
 * Keep all existing Custom JavaScript before this block.
 */
(function applyCustomHousePitchPrintAdminLanguage(global) {
  "use strict";

  var client = global.PPCLIENT = global.PPCLIENT || {};
  var base = String(client.langCode || "sv")
    .trim()
    .replace(/_/g, "-")
    .toLowerCase()
    .split("-")[0];
  var language = base === "en" ? "en" : "sv";
  client.langCode = language;
  if (language !== "sv") return;

  var swedishLayoutEdits = {
    addFont: "Lägg till fler typsnitt",
    add_selected: "Lägg till valda",
    aiText: "Redigera text med AI",
    background: "Bakgrund",
    bg: "Byt bakgrund",
    btn_phone: "Lägg till från telefon",
    caption: "Bildtext",
    ch_ai_actions: "Åtgärder",
    ch_ai_casual: "Ledig",
    ch_ai_enhance: "Förbättra",
    ch_ai_fix_spelling: "Rätta stavning",
    ch_ai_formal: "Formell",
    ch_ai_fun: "Lekfull",
    ch_ai_generate: "Generera",
    ch_ai_generating: "Genererar",
    ch_ai_inspiring: "Inspirerande",
    ch_ai_longer: "Längre",
    ch_ai_motivational: "Motiverande",
    ch_ai_outpaint: "Utöka bild",
    ch_ai_replacing: "Ersätter",
    ch_ai_rewrite: "Skriv om",
    ch_ai_shorter: "Kortare",
    ch_ai_sketch_to_image: "Skiss till bild",
    ch_ai_smart_replace: "Smart ersättning",
    ch_ai_structure: "Struktur",
    ch_ai_upscale: "Förstora",
    ch_artwork_placements: "Motivplaceringar",
    ch_calculated_checkout: "Beräknas i kassan",
    ch_color: "Färg",
    ch_color_help: "Välj en färg och ange antal per storlek. Byt sedan färg vid behov; tidigare antal sparas.",
    ch_no_artwork: "Inget tryckbart motiv har hittats",
    ch_pricing_calculated: "Priset beräknas utifrån ditt motiv.",
    ch_customise_garment: "ANPASSA DITT PLAG",
    ch_custom_product_terms: "Jag förstår att detta är en specialtillverkad produkt och därför inte kan returneras.",
    ch_design_description: "Lägg till, redigera och placera din design.",
    ch_design_heading: "Design",
    ch_embroidery_artwork: "Broderimotiv",
    ch_final_step: "Sista steget",
    ch_next_step_creator: "Nästa steg: granska och spara din design.",
    ch_next_step_order: "Nästa steg: välj tryckmetod, färger, storlekar och kvantiteter.",
    ch_order_details: "Beställningsinformation",
    ch_order_review: "Beställningsöversikt",
    ch_printing_method: "Tryckmetod",
    ch_product_colors_loading: "Produktfärger laddas från produktsidan.",
    ch_quantity_per_size: "Antal per storlek",
    ch_required_confirmation: "Obligatorisk bekräftelse",
    ch_rights_confirmation: "Jag bekräftar att jag har nödvändiga rättigheter och upphovsrätt för bilden eller designen jag har laddat upp.",
    ch_selected_variants: "Valda varianter",
    ch_sizes_amount: "Storlekar / antal",
    ch_sizes_loading: "Produktstorlekar laddas från produktsidan.",
    ch_total_price: "Totalpris",
    ch_total_quantity: "Totalt antal",
    configure: "Konfigurera",
    copy: "Kopiera",
    crop_tip: "Beskär bild",
    crop_yes: "Ja, beskär",
    cut: "Klipp ut",
    delete: "Ta bort",
    download: "Ladda ner",
    drag: "Flytta bild",
    eyedropper_tip: "Färgväljare",
    export_txa: "Exportera som textgrafik",
    filters: "Filter",
    gallery: "Galleri",
    group_tip: "Gruppera objekt",
    imageSourceTitle: "Välj bildkälla",
    keep: "Fortsätt designa",
    paste: "Klistra in här",
    photo: "Bild",
    pixabay: "Pixabay",
    reset: "Återställ",
    rotate: "Rotera",
    rotation: "Fyllningens rotation",
    scaleLess: "Förminska bild",
    scaleMore: "Förstora bild",
    size: "Storlek",
    thumbsBack: "Tillbaka till kollektionen",
    tidy_horizontal: "Fördela horisontellt",
    tidy_vertical: "Fördela vertikalt",
    ungroup_tip: "Dela upp grupp",
    upload_file: "Ladda upp bild",
    use_new: "Använd ny design"
  };

  function clone(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return value;
    var copy = {};
    Object.keys(value).forEach(function (key) {
      copy[key] = clone(value[key]);
    });
    return copy;
  }

  function merge(baseValue, additions) {
    var result = baseValue && typeof baseValue === "object" && !Array.isArray(baseValue)
      ? clone(baseValue)
      : {};
    Object.keys(additions || {}).forEach(function (key) {
      var value = additions[key];
      if (
        value && typeof value === "object" && !Array.isArray(value) &&
        result[key] && typeof result[key] === "object" && !Array.isArray(result[key])
      ) {
        result[key] = merge(result[key], value);
      } else {
        result[key] = clone(value);
      }
    });
    return result;
  }

  client.langEdits = merge(client.langEdits, swedishLayoutEdits);
})(typeof window !== "undefined" ? window : globalThis);
