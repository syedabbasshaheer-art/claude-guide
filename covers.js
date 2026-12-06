// The cover library of The Starred Guide to Claude, shared by Browse (app.js) and the cover library page (covers.html).
// Six styles. Soft 3D objects is the default: every part has eight objects, so cards that sit next to each other never
// carry the same picture. The other five styles hold one picture for each part. The reader's choice is kept in this browser.
window.COVERS = {
  key: 'starred-guide-cover', def: 'soft-3d',
  styles: { 'soft-3d': ['Soft 3D objects', 'png'], 'flat-illustration': ['Flat illustration', 'svg'], 'line-icons': ['Line icons', 'svg'], 'photographs': ['Photographs', 'jpg'], 'abstract-shapes': ['Abstract shapes', 'svg'], 'soft-gradients': ['Soft gradients', 'svg'] },
  parts: [['apps', 'playbooks', 'admin', 'safety'], ['models', 'orchestration', 'memory', 'tools'], ['productivity', 'business', 'technology', 'industry']],
  names: [['Claude apps', 'Playbooks', 'Admin', 'Safety'], ['Models', 'Orchestration', 'Memory', 'Tools'], ['Productivity', 'Business', 'Technology', 'Industry']],
  hue: [[5, 0, 7, 4], [1, 2, 3, 6], [8, 9, 10, 11]],
  // the objects of each part, files in covers/raw-3d (Fluent Emoji 3D by Microsoft, MIT licence)
  pool: [[
    ['rocket', 'page_facing_up', 'robot', 'laptop', 'artist_palette', 'wrench', 'light_bulb', 'notebook'],
    ['trophy', 'factory', 'briefcase', 'world_map', 'bar_chart', 'graduation_cap', 'handshake', 'megaphone'],
    ['busts_in_silhouette', 'key', 'credit_card', 'chart_increasing', 'cloud', 'clipboard', 'gear', 'coin'],
    ['locked', 'shield', 'stop_sign', 'balance_scale', 'microscope', 'magnifying_glass_tilted_left', 'books', 'clipboard']], [
    ['brain', 'pencil', 'stopwatch', 'light_bulb', 'counterclockwise_arrows_button', 'incoming_envelope', 'books', 'test_tube'],
    ['compass', 'desktop_computer', 'puzzle_piece', 'graduation_cap', 'alarm_clock', 'magnifying_glass_tilted_left', 'robot', 'rocket'],
    ['card_file_box', 'package', 'coin', 'file_folder', 'books', 'notebook', 'brain', 'spiral_calendar'],
    ['hammer_and_wrench', 'globe_with_meridians', 'keyboard', 'electric_plug', 'gear', 'camera', 'toolbox', 'wrench']], [
    ['notebook', 'e-mail', 'spiral_calendar', 'page_facing_up', 'file_folder', 'clipboard', 'pencil', 'alarm_clock'],
    ['money_bag', 'megaphone', 'handshake', 'classical_building', 'shopping_cart', 'busts_in_silhouette', 'headphone', 'briefcase'],
    ['toolbox', 'bar_chart', 'cloud', 'shield', 'laptop', 'keyboard', 'desktop_computer', 'gear'],
    ['factory', 'telescope', 'artist_palette', 'test_tube', 'world_map', 'microscope', 'globe_with_meridians', 'package']]],
  get() { try { const s = localStorage.getItem(this.key); return this.styles[s] ? s : this.def } catch (e) { return this.def } },
  set(s) { try { localStorage.setItem(this.key, s) } catch (e) { } }
};
