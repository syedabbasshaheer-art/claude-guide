// Releases now lives inside index.html.
location.replace('index.html#releases' + (location.hash.length > 1 ? '-' + location.hash.slice(1) : ''));
