// Browse now lives inside index.html; an old link to catalog.html keeps its filter.
location.replace('index.html' + (location.hash.length > 1 ? location.hash : '#browse'));
