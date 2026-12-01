/* global globalThis */
(function attachCustomHousePitchPrintLocalization(global) {
  "use strict";

  const SWEDISH_EDITS = {
    add_color_tip: "Lägg till ny färg",
    ai_describe_image: "Beskriv din bild",
    ai_generate: "Generera bild",
    ai_generating: "Genererar bild",
    ai_prompt_templates: "Promptmallar",
    ai_s_analog_film: "Analog film",
    ai_s_anime: "Anime",
    ai_s_cinematic: "Filmisk",
    ai_s_comic_book: "Serietidning",
    ai_s_digital_art: "Digital konst",
    ai_s_enhance: "Förbättra",
    ai_s_fantasy_art: "Fantasykonst",
    ai_s_isometric: "Isometrisk",
    ai_s_line_art: "Linjeteckning",
    ai_s_low_poly: "Low poly",
    ai_s_model_3d: "3D-modell",
    ai_s_modeling_compound: "Modellera",
    ai_s_neon_punk: "Neonpunk",
    ai_s_origami: "Origami",
    ai_s_photographic: "Fotografisk",
    ai_s_pixel_art: "Pixelkonst",
    ai_s_tile_texture: "Sömlös textur",
    ai_size_label: "Storlek",
    ai_size_landscape: "Liggande",
    ai_size_portrait: "Stående",
    ai_size_square: "Kvadratisk",
    ai_style: "Välj stil",
    ai_tip: "Generera bilder med AI",
    ai_title: "AI",
    align_tip: "Justera objekt",
    backgrounds_tip: "Ange sidans bakgrund",
    backgrounds_title: "Bakgrund",
    bg_size: "Bakgrundsposition",
    button_label_cancel: "Avbryt",
    cancel: "Avbryt",
    circle_tip: "Rita en cirkel",
    close_title: "Stäng designverktyget",
    color_tip: "Färg",
    confirm: "Bekräfta",
    confirm_design: "Bekräfta din design",
    copy_styles: "Kopiera stilar",
    copy_tip: "Duplicera objekt",
    crop: "Beskär bild",
    cut_tip: "Klipp ut objekt",
    delete_bg: "Rensa bakgrund",
    delete_tip: "Ta bort objekt",
    depth_tip: "Lager",
    dock: "Använd som bakgrundsbild",
    drag_canvas: "Flytta arbetsytan",
    draw_tip: "Rita på arbetsytan",
    edit_text_tip: "Redigera text",
    export: "Exportera som textgrafik",
    facebook_tip: "Lägg till bilder från Facebook",
    facebook_title: "Facebook",
    fill: "Fyllning",
    fill_type: "Fyllningstyp",
    help: "Hjälp",
    help_thumb_navigator: "Välj här för att navigera mellan sidor",
    addFont: "Lägg till fler typsnitt",
    add_selected: "Lägg till valda",
    aiText: "Redigera text med AI",
    background: "Bakgrund",
    bg: "Byt bakgrund",
    btn_phone: "Lägg till från telefon",
    caption: "Bildtext",
    ch_customise_garment: "ANPASSA DITT PLAG",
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
    ch_calculated_checkout: "Beräknas i kassan",
    ch_color: "Färg",
    ch_color_help: "Välj en färg och ange antal per storlek. Byt sedan färg vid behov; tidigare antal sparas.",
    ch_no_artwork: "Inget tryckbart motiv har hittats",
    ch_pricing_calculated: "Priset beräknas utifrån ditt motiv.",
    ch_embroidery_artwork: "Broderimotiv",
    ch_final_step: "Sista steget",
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
    ch_artwork_placements: "Motivplaceringar",
    ch_custom_product_terms: "Jag förstår att detta är en specialtillverkad produkt och därför inte kan returneras.",
    ch_design_description: "Lägg till, redigera och placera din design.",
    ch_design_heading: "Design",
    ch_next_step_creator: "Nästa steg: granska och spara din design.",
    ch_next_step_order: "Nästa steg: välj tryckmetod, färger, storlekar och kvantiteter.",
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
    use_new: "Använd ny design",
    image_low_res: "Bilden har låg upplösning",
    image_low_res_scaling: "Bilden har låg upplösning",
    instagram_tip: "Lägg till bilder från Instagram",
    instagram_title: "Instagram",
    line_tip: "Rita en linje",
    linear: "Linjär",
    more_tip: "Mer",
    new_cat: "Skapa en ny kategori",
    no_fill: "Ingen fyllning",
    no_fill_tip: "Ingen fyllning",
    opacity_tip: "Genomskinlighet",
    palette_mode: "Växla palettläge",
    path_tip: "Rita en bana",
    pictures_tip: "Lägg till bilder i din design",
    pictures_title: "Bilder",
    pixabay_error: "Aktivera din Pixabay-nyckel",
    poor_browser: "Din webbläsare stöds inte. Försök med en annan webbläsare.",
    preview: "Förhandsgranska",
    preview_tip: "Förhandsgranska ditt arbete",
    qr_code: "Ange text för QR-koden",
    qr_code_tip: "QR-kod",
    radial: "Radiell",
    rectangle_tip: "Rita en rektangel",
    reload_design: "Ladda om design",
    remote_assist: "Fjärrhjälp",
    remove_bg: "Ta bort bakgrund",
    s_fonts_placeholder: "Sök efter typsnitt...",
    save_color_tip: "Spara ny färg",
    search: "Sök",
    search_title: "Sök",
    snap_tip: "Fäst objekt",
    solid: "Enfärgad",
    stroke: "Kontur",
    stroke_width_tip: "Konturtjocklek",
    submit: "Skicka in",
    text_fill_mode: "Textfyllning",
    text_size_tip: "Textstorlek",
    text_title: "Text",
    toggle_grid: "Visa eller dölj rutnät",
    toggle_textbox: "Växla textläge",
    transform_tip: "Transformera",
    undo_remove_bg: "Ångra borttagen bakgrund",
    undock: "Konvertera till ett bildobjekt",
    upload_computer: "Dator",
    upload_description: "Ladda upp bilder från",
    upload_phone: "Telefon",
    welcome: "Välkommen",
    your_pictures_title: "Ladda upp",
    modules: {
      "data-form": {
        title: "Snabbifyllning"
      },
      "design-selector": {
        cancel: "Avbryt",
        design_search: "Sök designer",
        keep: "Fortsätt designa",
        okay: "OK",
        title: "Designer",
        use_new: "Använd ny design",
        warning: "Du kan förlora ändringar du har gjort. Vill du fortsätta?",
        warning_title: "Byt design"
      },
      "page-loader": {
        sort: "Dra för att ändra ordning eller ta bort sidor",
        title: "Lägg till sida"
      },
      "phone-upload": {
        stage1: "Skanna QR-koden med din telefon",
        stage2: "Välj nu de bilder du vill ladda upp från telefonen",
        stage3: "Bilderna laddas upp från din telefon",
        stage4: "Nästan klart – bilderna bearbetas",
        title: "Ladda upp bilder från din telefon"
      },
      "variable-data": {
        edit_record: "Redigera post",
        linkTitle: "Koppla dina poster till objekt"
      }
    }
  };

  function normalizeLocale(value) {
    const base = String(value || "")
      .trim()
      .replace(/_/g, "-")
      .toLowerCase()
      .split("-")[0];
    return base === "en" ? "en" : "sv";
  }

  function clone(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return value;
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, clone(entry)])
    );
  }

  function merge(base, additions) {
    const result = base && typeof base === "object" && !Array.isArray(base)
      ? clone(base)
      : {};
    for (const [key, value] of Object.entries(additions || {})) {
      if (
        value &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        result[key] &&
        typeof result[key] === "object" &&
        !Array.isArray(result[key])
      ) {
        result[key] = merge(result[key], value);
      } else {
        result[key] = clone(value);
      }
    }
    return result;
  }

  function editsFor(locale) {
    return normalizeLocale(locale) === "sv" ? clone(SWEDISH_EDITS) : {};
  }

  function apply(clientGlobal, locale) {
    if (!clientGlobal || typeof clientGlobal !== "object") return clientGlobal;
    const language = normalizeLocale(locale);
    clientGlobal.langCode = language;
    if (language === "sv") {
      clientGlobal.langEdits = merge(clientGlobal.langEdits, SWEDISH_EDITS);
    }
    return clientGlobal;
  }

  global.CustomHousePitchPrintLocalization = Object.freeze({
    normalizeLocale,
    editsFor,
    apply
  });
})(typeof window !== "undefined" ? window : globalThis);

