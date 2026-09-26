export function replaceGermanCharIfPresent(string) {
	return string
	  .replace(/<[^>]*>?/gm, "")
	  .replace(/&auml;/g, "ä")
	  .replace(/&Auml;/g, "Ä")
	  .replace(/&euml;/g, "ë")
	  .replace(/&Euml;/g, "Ë")
	  .replace(/&Iuml;/g, "Ï")
	  .replace(/&iuml;/g, "ï")
	  .replace(/&Ouml;/g, "Ö")
	  .replace(/&ouml;/g, "ö")
	  .replace(/&Uuml;/g, "Ü")
	  .replace(/&uuml;/g, "ü")
	  .replace(/&#159;/g, "Ÿ")
	  .replace(/&yuml;/g, "ÿ")
	  .replace(/&ldquo;/g, "“")
	  .replace(/&rdquo;/g, "”")
	  .replace(/&nbsp;/g, " ")
	  .replace(/&lsquo;/g, "'")
	  .replace(/&rsquo;/g, "'")
	  .replace(/&ndash;/g, "-");
  }
