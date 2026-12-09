// Screen language (el / en). Messages stay as written; only what is shown on screen is translated.
(function () {
  let L = 'el';
  try { L = JSON.parse(localStorage.getItem('fs_lang')) || 'el'; } catch (e) {}
  window.LANG = L;
  document.documentElement.lang = L;
  if (L !== 'en') return;

  const D = {
    'Πυξίδα, μετατροπές, TOT': 'Compass, conversions, TOT', 'Checklist, brevity, επικοινωνίες': 'Checklist, brevity, comms', 'Μηνύματα που ετοίμασες': 'Messages you prepared', 'IP/BP, γνωστά σημεία': 'IP/BP, known points', 'Σενάριο, χρονόμετρο, debrief': 'Scenario, timer, debrief', 'Σαν κανονική εφαρμογή': 'Like a regular app', '⬇ Εγκατάσταση': '⬇ Install', 'Κάρτα επικοινωνιών': 'Comms card', 'Callsigns και συχνότητες που χρησιμοποιείς, σε μία οθόνη': 'Callsigns and frequencies you use, on one screen',
    '▶ Έναρξη Call for Fire': '▶ Start Call for Fire',
    'Οδηγός βήμα-βήμα: κλήση → διορθώσεις → end of mission': 'Step-by-step guide: call → adjust → end of mission',
    '▶ Έναρξη JFO → JTAC': '▶ Start JFO → JTAC',
    'Οδηγός βήμα-βήμα: line-up → situation → target brief → BDA': 'Step-by-step guide: line-up → situation → target brief → BDA',
    '▶ Έναρξη CAS (JTAC)': '▶ Start CAS (JTAC)',
    'Οδηγός βήμα-βήμα: check-in → brief → attack → BDA': 'Step-by-step guide: check-in → brief → attack → BDA',
    '▶ CAS χωρίς JTAC': '▶ CAS without a JTAC',
    'Οδηγός JFIRE όταν δεν υπάρχει JTAC / FAC(A)': 'JFIRE guide when no JTAC / FAC(A) is available',
    '▶ Έναρξη τραυματία / MEDEVAC': '▶ Start casualty / MEDEVAC',
    'Οδηγός βήμα-βήμα: ασφάλεια → MIST → 9-line → HLZ': 'Step-by-step guide: security → MIST → 9-line → HLZ',
    '✅ Checklist πριν την αποστολή': '✅ Pre-mission checklist',
    'Checklist πριν την αποστολή': 'Pre-mission checklist',
    'Pre-combat checks: γραφικά, σήμανση, laser, επικοινωνίες, εξοπλισμός': 'Pre-combat checks: graphics, marking, laser, comms, equipment',
    'Checklist, brevity, laser, REDs': 'Checklist, brevity, laser, REDs',
    '✓ Έγινε — επόμενο βήμα →': '✓ Done — next step →',
    '✕ Τέλος διαδικασίας': '✕ End procedure',
    'Τέλος διαδικασίας': 'End procedure',
    '📋 Αντιγραφή όλων των μηνυμάτων': '📋 Copy all messages',
    'Αντιγραφή όλων των μηνυμάτων': 'Copy all messages',
    '← Βήματα': '← Steps',
    '✓ Τέλος': '✓ Finish',
    'Προηγούμενο': 'Previous',
    'Επόμενο': 'Next',
    'Checklists, brevity, laser, REDs': 'Checklists, brevity, laser, REDs',
    'Σειρά διαδικασιών: JFO, CAS, CFF, MEDEVAC, πριν την αποστολή': 'Procedures in order: JFO, CAS, CFF, MEDEVAC, before the mission',
    '✅ Checklist — σειρά διαδικασίας': '✅ Checklist — procedure in order',
    'Checklist — σειρά διαδικασίας': 'Checklist — procedure in order',
    'Βήμα-βήμα από την κλήση μέχρι το end of mission': 'Step by step from the call to end of mission',
    'Βήμα-βήμα από την επαφή με JTAC μέχρι το BDA': 'Step by step from JTAC contact to BDA',
    'CAS execution template: check-in → brief → attack → BDA': 'CAS execution template: check-in → brief → attack → BDA',
    'Ασφάλεια → πρώτες βοήθειες → MIST → 9-line → HLZ': 'Security → first aid → MIST → 9-line → HLZ',
    '↺ Από την αρχή': '↺ Start over',
    'Χρονόμετρο ώρας πρόσκρουσης με ειδοποιήσεις': 'Impact-time timer with alerts',
    'Πυξίδα, μετατροπές, TOT/TTT, RAMROD': 'Compass, conversions, TOT/TTT, RAMROD',
    'λεπτά': 'min',
    'δευτ.': 'sec',
    'π.χ. 1432': 'e.g. 1432',
    'Ορισμός': 'Set',
    '🔔 Ήχος: ΝΑΙ': '🔔 Sound: ON',
    '🔕 Ήχος: ΟΧΙ': '🔕 Sound: OFF',
    'Ήχος: ΝΑΙ': 'Sound: ON',
    'Ήχος: ΟΧΙ': 'Sound: OFF',
    '⏹ Διακοπή': '⏹ Stop',
    'Διακοπή': 'Stop',
    '🌙 ΝΥΧΤΑ': '🌙 Night',
    'ΝΥΧΤΑ': 'Night',
    'Νυχτερινό': 'Night mode',
    'iPhone / iPad (Safari)': 'iPhone / iPad (Safari)', '1. Πάτα το κουμπί Κοινοποίηση (τετράγωνο με βέλος — κάτω στο iPhone, πάνω δεξιά στο iPad)': '1. Tap the Share button (square with arrow — bottom on iPhone, top right on iPad)',
    'Κωδικοποίηση grid / συχνότητας, authentication, abort code': 'Encode grid / frequency, authentication, abort code',
    'Στόχος με πυξίδα, μετατροπές, RAMROD': 'Compass target, conversions, RAMROD',
    'Τραυματίας: μηχανισμός, τραύματα, ζωτικά σημεία, θεραπεία': 'Casualty: mechanism, injuries, vital signs, treatment',
    'Άμεση αναφορά εχθρού με εκτίμηση': 'Immediate enemy report with assessment',
    'Κατάσταση μονάδας: θέση, εχθρός, φίλιοι, απώλειες, εφοδιασμός': 'Unit status: location, enemy, friendly, casualties, supply',
    'Μη εκραγέν πυρομαχικό / IED': 'Unexploded ordnance / IED',
    'MEDEVAC 9-line, MIST': 'MEDEVAC 9-line, MIST',
    'SALUTE, SPOTREP, SITREP, UXO, BDA': 'SALUTE, SPOTREP, SITREP, UXO, BDA',
    'Λέξη RAMROD': 'RAMROD word',
    'π.χ. BLACKHORSE': 'e.g. BLACKHORSE',
    'Κωδικοποίηση (grid, συχνότητα)': 'Encode (grid, frequency)',
    'π.χ. YJ 123789 ή 251.5': 'e.g. YJ 123789 or 251.5',
    'Αποκωδικοποίηση': 'Decode',
    'π.χ. YJ REAINT': 'e.g. YJ REAINT',
    '1ο γράμμα': '1st letter',
    '2ο γράμμα': '2nd letter',
    '🎲 Νέα πρόκληση (challenge)': '🎲 New challenge',
    'Νέα πρόκληση (challenge)': 'New challenge',
    // top bar, map
    'Ρυθμίσεις': 'Settings', 'Γλώσσα / Language': 'Language', 'Εμφάνιση': 'Appearance', 'ΣΚΟΥΡΟ': 'Dark', 'ΑΝΟΙΧΤΟ': 'Light', 'ΑΥΤΟΜΑΤΟ': 'Auto', 'Επιλογή σημείου': 'Pick a point', 'Άκυρο': 'Cancel', 'Εγώ': 'Me', 'Η θέση μου': 'My position',
    'Δορυφόρος': 'Satellite', 'Τοπογραφικός': 'Topographic', 'Επιλογή': 'Select', 'Χωρίς GPS': 'No GPS', 'GPS κλειστό': 'GPS off',
    'Σύρε τον χάρτη — το σημείο είναι στο κόκκινο σταυρόνημα': 'Drag the map — the point is under the red crosshair',
    'Ο χάρτης δεν φορτώθηκε': 'The map did not load', 'Κλείσιμο': 'Close',
    'Δεν υπάρχει θέση GPS ακόμα': 'No GPS position yet', 'Δεν υπάρχει θέση GPS': 'No GPS position',
    'Η περιοχή αποθηκεύτηκε για offline': 'Area saved for offline use',
    'Κάνε zoom στην περιοχή και πάτα': 'Zoom to the area and tap',
    // result
    'Κείμενο όπως θα αντιγραφεί': 'Text as it will be copied', 'Αντιγραφή': 'Copy', 'Αποστολή': 'Send',
    'Ως εικόνα': 'As image', 'Για Viber': 'For Viber', 'Διόρθωση': 'Edit', 'Μενού': 'Menu',
    'Αντιγράφηκε': 'Copied', 'Κράτα πατημένο το κείμενο για αντιγραφή': 'Press and hold the text to copy',
    'Αντιγράφηκε (μορφή για Viber)': 'Copied (Viber format)', 'Δεν έγινε αντιγραφή': 'Could not copy',
    'Δεν φτιάχτηκε η εικόνα': 'Could not create the image', 'Η εικόνα αποθηκεύτηκε': 'Image saved',
    // history, points
    'Ιστορικό': 'History', 'Κανένα μήνυμα ακόμα.': 'No messages yet.', 'Διαγραφή όλων': 'Delete all', 'Πίσω': 'Back',
    'Διαγραφή όλου του ιστορικού;': 'Delete the entire history?', 'Σημεία': 'Points',
    'Αποθήκευσε IP/BP ή γνωστά σημεία. Εμφανίζονται στις λίστες των φορμών.': 'Save IP/BPs or known points. They appear in the form lists.',
    'Όνομα': 'Name', 'Χάρτης': 'Map', 'Προσθήκη': 'Add', 'Νέο σημείο': 'New point', 'Βάλε όνομα': 'Enter a name', 'Λάθος MGRS': 'Invalid MGRS',
    // share, install
    'Μοιράσου την εφαρμογή': 'Share the app',
    'Σκάναρε το QR με την κάμερα του κινητού. Ανοίγει το Support και μετά «Προσθήκη στην αρχική οθόνη».': 'Scan the QR code with the phone camera. It opens Support; then choose “Add to Home screen”.',
    'Αντιγραφή link': 'Copy link', 'QR code / link για άλλους': 'QR code / link for others', 'Το Support εγκαταστάθηκε': 'Support installed', 'Εγκατάσταση εφαρμογής': 'Install app',
    '1. Πάτα το κουμπί Κοινοποίηση (τετράγωνο με βέλος)': '1. Tap the Share button (square with an arrow)',
    '2. «Προσθήκη στην οθόνη Αφετηρίας»': '2. “Add to Home Screen”',
    '3. «Προσθήκη» — εμφανίζεται ως Support': '3. “Add” — it appears as Support',
    '1. Πάτα το μενού ⋮ πάνω δεξιά': '1. Tap the ⋮ menu at the top right',
    '2. «Εγκατάσταση εφαρμογής» (ή «Προσθήκη στην αρχική οθόνη» → Εγκατάσταση)': '2. “Install app” (or “Add to Home screen” → Install)',
    '3. Το Support μπαίνει στο συρτάρι εφαρμογών σαν κανονικό app': '3. Support is added to the app drawer like a regular app',
    'Σε υπολογιστή: εικονίδιο εγκατάστασης στη γραμμή διευθύνσεων του Chrome/Edge.': 'On a computer: use the install icon in the Chrome/Edge address bar.',
    // settings
    'Callsign — μπαίνει αυτόματα στις φόρμες': 'Callsign — filled into the forms automatically',
    'Μαγνητική απόκλιση (°, + = Ανατολική)': 'Magnetic declination (°, + = East)',
    'Για Ελλάδα περίπου +5,5°. Χρησιμοποιείται στα headings (μαγνητικά).': 'About +5.5° for Greece. Used for magnetic headings.',
    'Εγκατάσταση & offline': 'Install & offline', 'Εγκατάσταση': 'Install', 'Χάρτης / offline περιοχή': 'Map / offline area',
    'Διαγραφή χαρτών': 'Delete maps', 'Αποθήκευση': 'Save', 'Αποθηκεύτηκε': 'Saved',
    'Διαγραφή όλων των αποθηκευμένων χαρτών;': 'Delete all saved maps?',
    'Εγκατεστημένη ως εφαρμογή.': 'Installed as an app.',
    'Για εγκατάσταση σε iPhone / iPad: Safari → κουμπί Κοινοποίηση → «Προσθήκη στην οθόνη Αφετηρίας».': 'To install on iPhone / iPad: Safari → Share button → “Add to Home Screen”.',
    'Πάτα «Εγκατάσταση» για να μπει σαν εφαρμογή.': 'Tap “Install” to add it as an app.',
    'Για εγκατάσταση: μενού του browser → «Εγκατάσταση εφαρμογής» / «Προσθήκη στην αρχική οθόνη».': 'To install: browser menu → “Install app” / “Add to Home screen”.',
    'Η εφαρμογή δουλεύει χωρίς σήμα.': 'The app works without signal.',
    'Άνοιξέ την μία φορά με σήμα για να αποθηκευτεί για offline.': 'Open it once with signal so it is saved for offline use.',
    'Χάρτες offline:': 'Offline maps:', 'πλακίδια.': 'tiles.',
    // menu
    'Πυροβολικό / Όλμοι': 'Artillery / Mortars', 'Αεροσκάφος': 'Aircraft', 'Ελικόπτερο': 'Helicopter', 'Ιατρική': 'Medical', 'Αναφορές': 'Reports', 'Τώρα': 'Now',
    'Αναφορά εχθρού: μέγεθος, δραστηριότητα, θέση, μονάδα, ώρα, εξοπλισμός': 'Enemy report: size, activity, location, unit, time, equipment',
    'Call for Fire — Πυροβολικό / Όλμοι': 'Call for Fire — Artillery / Mortars', 'Παρατηρητής → FDC': 'Observer → FDC',
    'Διορθώσεις βολής': 'Fire adjustments', 'Τέλος αποστολής + BDA': 'End of mission + BDA',
    'Διακοπή εμπλοκής αμέσως': 'Abort the attack immediately', 'Ελικόπτερο υπό JTAC': 'Helicopter under JTAC control',
    'CCA — κάρτα NATO (παρατηρητής)': 'CCA — NATO card (observer)', '5 γραμμές': '5 lines',
    'CCA check-in από ελικόπτερο': 'CCA check-in from helicopter', 'Συγκέντρωση πληροφοριών αεροσκάφους': 'Aircraft check-in information',
    'Κλήση πυρός σε ελικόπτερο': 'Call for fire to attack helicopters',
    'Ασθενείς, εξοπλισμός, ασφάλεια, σήμανση': 'Patients, equipment, security, marking',
    'Προς JTAC: θέση, στάση, σήμανση, εξοπλισμός': 'To the JTAC: position, posture, marking, equipment',
    'Βήμα 1': 'Step 1', 'Βήμα 2': 'Step 2', 'Βήμα 3': 'Step 3', 'Βήμα 4': 'Step 4',
    'Θέση, στάση, σήμανση, εξοπλισμός': 'Position, posture, marking, equipment',
    'Απειλή, εχθρός, φίλιοι, πυροβολικό, κίνδυνοι': 'Threat, enemy, friendlies, artillery, hazards',
    'Γραμμές 4–8 + remarks / restrictions': 'Lines 4–8 + remarks / restrictions',
    'Αποτέλεσμα της προσβολής': 'Result of the attack', 'Αποτέλεσμα πυρών: μέγεθος, δραστηριότητα, θέση, ώρα': 'Effects of fires: size, activity, location, time',
    'Check-in αεροσκάφους': 'Aircraft check-in', 'Τι λέει το αεροσκάφος: οπλισμός, playtime, abort code': 'What the aircrew passes: ordnance, playtime, abort code',
    'Check-in, CAS 9-line, BDA, abort': 'Check-in, CAS 9-line, BDA, abort', 'ΚΛΗΣΗ': 'CALL', 'Υπολογισμοί': 'Calculators', 'Βοηθήματα': 'Reference', 'Στόχος με πυξίδα, μετατροπές': 'Target by compass, converters', 'Brevity, laser, REDs': 'Brevity, laser, REDs',
    'Λεξικό όρων με αναζήτηση: TALLY, CONTACT, CLEARED HOT…': 'Searchable glossary: TALLY, CONTACT, CLEARED HOT…',
    'Κωδικός PRF, ζώνες επίθεσης, κλήσεις laser handoff': 'PRF code, attack zones, laser handoff calls',
    'REDs — αποστάσεις κινδύνου': 'REDs — risk-estimate distances', 'Danger close ανά όπλο, κύκλος στον χάρτη': 'Danger close per weapon, ring on the map',
    'Όλα': 'All', 'Γενικά': 'General', 'Σήμανση': 'Marking', 'Αισθητήρες': 'Sensors', 'Δεν βρέθηκε όρος': 'No term found',
    'Αναζήτηση, π.χ. tally, laser, κύκλος': 'Search, e.g. tally, laser', 'Αναζήτηση, π.χ. GBU-12, 81, Hellfire': 'Search, e.g. GBU-12, 81, Hellfire',
    'Όροι από το ATP 3-09.32 (JFIRE), παράρτημα B. * = μπορεί να διαφέρει από NATO · ** = όχι λέξη NATO': 'Terms from ATP 3-09.32 (JFIRE), appendix B. * = may differ from NATO · ** = not a NATO brevity word',
    'Κωδικός laser (PRF)': 'Laser code (PRF)', 'Έγκυρος κωδικός': 'Valid code', 'Μη έγκυρος κωδικός': 'Invalid code',
    'Πάντα 4 ψηφία. 1ο ψηφίο 1 · 2ο 1–7 · 3ο και 4ο 1–8 (ποτέ 0 ή 9). Hellfire: καλύτερα 1111–1488.': 'Always 4 digits. 1st digit 1 · 2nd 1–7 · 3rd and 4th 1–8 (never 0 or 9). Hellfire: best 1111–1488.',
    'Ζώνες επίθεσης (laser-to-target line)': 'Attack zones (laser-to-target line)', 'LTL = αζιμούθιο σε μοίρες μαγνητικές από τον designator προς τον στόχο.': 'LTL = bearing in degrees magnetic from the designator to the target.',
    'Στόχος από χάρτη': 'Target from map', '🗺 = διάλεξε τον στόχο στον χάρτη και η LTL βγαίνει από τη θέση σου.': '🗺 = pick the target on the map; the LTL is computed from your position.',
    'Κλήσεις στον ασύρματο': 'Radio calls', 'Από αριστερά': 'From the left', 'Από δεξιά': 'From the right', 'Χρόνος πτήσης όπλου (sec)': 'Weapon time of flight (sec)', 'Εγώ (designator)': 'Me (designator)', 'Αεροσκάφος, π.χ. Viper 11': 'Aircraft, e.g. Viper 11',
    'Ασφάλεια': 'Safety', 'Όροι laser & IR': 'Laser & IR terms', 'Χρειάζεται θέση GPS για τη LTL': 'GPS position needed for the LTL', 'Στόχος': 'Target', 'Δεν έγινε αντιγραφή': 'Could not copy',
    'Όλμοι': 'Mortars', 'Πυροβολικό': 'Artillery', 'Κατευθυνόμενα (επιφ.)': 'Precision-guided (surface)', 'Ναυτικό': 'Naval',
    'ΜΟΝΟ ΓΙΑ ΜΑΧΗ.': 'COMBAT USE ONLY.', 'Επιλεγμένο για τις φόρμες': 'Selected for the forms',
    'Πάτα ένα όπλο για να το βάλεις στις φόρμες: δείχνει τον κύκλο του στον χάρτη και προειδοποιεί αν είσαι πολύ κοντά.': 'Tap a weapon to use it in the forms: its ring is shown on the map and you are warned if you are too close.',
    'REDs: διάλεξε όπλο για τον κύκλο κινδύνου': 'REDs: pick a weapon for the danger ring',
    'Call for Fire, διορθώσεις, end of mission': 'Call for Fire, adjustments, end of mission',
    'Εργαλεία': 'Tools', 'Τα μηνύματα που έχεις ετοιμάσει': 'Messages you have prepared',
    'IP/BP και γνωστά σημεία για τις φόρμες': 'IP/BPs and known points for the forms',
    'QR code για να την ανοίξουν άλλοι': 'QR code so others can open it',
    'Βάλε το Support στο κινητό ή στο tablet σαν κανονική εφαρμογή': 'Put Support on your phone or tablet as a regular app',
    // forms
    'Μέθοδος εντοπισμού στόχου': 'Target location method', 'Target location (grid, ελάχ. 6 ψηφία)': 'Target location (grid, min. 6 digits)',
    'Μέγεθος / δραστηριότητα / προστασία': 'Size / activity / degree of protection',
    'HE (εκρηκτικό)': 'HE (high explosive)', '1 γύρος': '1 round', '2 γύροι': '2 rounds', '3 γύροι': '3 rounds', '4 γύροι': '4 rounds', '6 γύροι': '6 rounds',
    'Όχι': 'No', 'Ναι': 'Yes', 'Ναι (στο άλλο)': 'Yes (in Other)',
    'Left / Right (m από τη γραμμή παρατηρητή–στόχου)': 'Left / Right (m from the observer–target line)',
    'Up / Down (m ύψος έκρηξης)': 'Up / Down (m, height of burst)',
    'Καμία': 'None', 'Κανένας': 'None', 'Επιλογές': 'Options', 'Ενέργειες': 'Actions', 'Επιτυχής': 'Successful', 'Ανεπιτυχής': 'Unsuccessful',
    'Άγνωστο': 'Unknown', 'Σχόλια / απώλειες': 'Remarks / casualties',
    'Από χάρτη…': 'From map…', 'Σημείο χάρτη': 'Map point', '(αρκεί JTAC ή JFO)': '(JTAC or JFO is enough)',
    'Έτοιμο μήνυμα': 'Create message', 'αυτόματο': 'auto', 'Καμία επιλογή': 'No selection',
    'Διάλεξε στόχο (και θέση/IP) για αυτόματους υπολογισμούς': 'Choose a target (and position/IP) for automatic calculations',
    'εμένα (GPS)': 'me (GPS)', 'παρατηρητή': 'observer',
    // MEDEVAC
    '1. Τοποθεσία παραλαβής (MGRS)': '1. Pickup site location (MGRS)', '2. Συχνότητα / Callsign': '2. Radio frequency / callsign',
    'Συχνότητα (προαιρ.)': 'Frequency (optional)', '3. Ασθενείς κατά προτεραιότητα': '3. Number of patients by precedence',
    'Urgent (≤ 1 ώρα)': 'Urgent (≤ 1 hour)', 'Priority (≤ 4 ώρες)': 'Priority (≤ 4 hours)', 'Routine (≤ 24 ώρες)': 'Routine (≤ 24 hours)',
    '4. Ειδικός εξοπλισμός (ένα ή περισσότερα)': '4. Special equipment required (one or more)',
    '5. Ασθενείς κατά τύπο': '5. Number of patients by type', 'Litter (φορείο)': 'Litter (stretcher)', 'Ambulatory (περπατούν)': 'Ambulatory (walking)',
    '6. Ασφάλεια στο σημείο παραλαβής': '6. Security at pickup site', 'Καμία εχθρική δύναμη': 'No enemy troops in area',
    'Πιθανός εχθρός': 'Possible enemy troops in area', 'Εχθρός — με προσοχή': 'Enemy troops — approach with caution',
    'Εχθρός — απαιτείται συνοδεία': 'Enemy troops — armed escort required',
    '7. Σήμανση σημείου': '7. Method of marking pickup site', 'Πυροτεχνικό': 'Pyrotechnic signal', 'Καπνός': 'Smoke signal', 'Άλλο': 'Other',
    '8. Εθνικότητα / κατάσταση (ένα ή περισσότερα)': '8. Patient nationality and status (one or more)',
    'Φίλιος στρατιωτικός': 'Friendly military', 'Φίλιος πολίτης': 'Friendly civilian', 'Μη φίλιος στρατιωτικός': 'Non-friendly military',
    'Μη φίλιος πολίτης': 'Non-friendly civilian', 'Αιχμάλωτος (EPW)': 'Enemy prisoner of war (EPW)',
    '9. CBRN μόλυνση': '9. CBRN contamination', 'Ραδιολογική': 'Radiological', 'Πυρηνική': 'Nuclear', 'Βιολογική': 'Biological', 'Χημική': 'Chemical',
    'Προεπισκόπηση': 'Preview', 'Σημείο παραλαβής MEDEVAC': 'MEDEVAC pickup site',
    'Λείπει η τοποθεσία (γραμμή 1)': 'Location missing (line 1)', 'Βάλε τουλάχιστον έναν ασθενή στη γραμμή 3': 'Add at least one patient in line 3',
    'Περιγραφή σήμανσης (π.χ. IR strobe)': 'Marking description (e.g. IR strobe)',
    'Έδαφος / εμπόδια (προαιρ., π.χ. καλώδια)': 'Terrain / obstacles (optional, e.g. wires)',
    // tools
    'Παρατηρητής': 'Observer', 'Στόχος': 'Target', 'Παρατηρητής → στόχος': 'Observer → target',
    'Κάτω από 600 m — DANGER CLOSE': 'Under 600 m — DANGER CLOSE', 'Δες τα στον χάρτη': 'Show on map',
    'Ανάγνωση στον ασύρματο': 'Read out on the radio',
    'Διάβασε τη γραμμή και πάτα «Επόμενη» (ή πάτα πάνω στη γραμμή).': 'Read the line and tap “Next” (or tap the line).',
    'Προηγούμενη': 'Previous', 'Επόμενη': 'Next', 'Τέλος μηνύματος — περίμενε το readback': 'End of message — wait for the readback',
    'Readback σωστό': 'Readback correct', 'Από την αρχή': 'From the start',
    'Στόχος με πυξίδα': 'Target by compass', 'Αζιμούθιο + απόσταση → MGRS στόχου': 'Azimuth + distance → target MGRS',
    'Από τη θέση σου, το αζιμούθιο και την απόσταση βγαίνει το MGRS του στόχου.': 'Your position, the azimuth and the distance give the target MGRS.',
    'Θέση παρατηρητή (MGRS ή σημείο)': 'Observer position (MGRS or point)', 'Θέση παρατηρητή': 'Observer position',
    'Αζιμούθιο προς τον στόχο (μαγνητικό)': 'Azimuth to target (magnetic)', 'Μέτρηση με την πυξίδα του κινητού': 'Measure with the phone compass',
    'Κράτα το κινητό οριζόντια, με την πάνω άκρη προς τον στόχο.': 'Hold the phone flat, with the top edge pointing at the target.',
    'Κλείδωμα': 'Lock',
    'Η πυξίδα του κινητού έχει απόκλιση μερικών μοιρών. Για ακριβή βολή μέτρησε με πυξίδα/κιάλια.': 'The phone compass can be off by a few degrees. For accurate fire, measure with a compass or binoculars.',
    'Απόσταση (m)': 'Distance (m)', 'Συμπλήρωσε θέση, αζιμούθιο και απόσταση': 'Enter position, azimuth and distance',
    'Λάθος θέση παρατηρητή': 'Invalid observer position', 'Όνομα για αποθήκευση': 'Name to save as', 'Αποθήκευση ως σημείο': 'Save as point',
    'Στον χάρτη': 'On map', 'Δεν δόθηκε άδεια για πυξίδα': 'Compass permission denied', 'Η συσκευή δεν έχει πυξίδα': 'This device has no compass',
    'Δεν υπάρχει ένδειξη πυξίδας': 'No compass reading', 'Δεν υπάρχει αποτέλεσμα': 'No result yet', 'Αποθηκεύτηκε στα Σημεία': 'Saved to Points',
    'Μετατροπές': 'Conversions', 'Mils/μοίρες, MGRS/lat-long, απόσταση με mils': 'Mils/degrees, MGRS/lat-long, range by mils',
    'Mils ↔ μοίρες (NATO 6400)': 'Mils ↔ degrees (NATO 6400)', 'μοίρες': 'degrees', 'MGRS ή 38.0012, 23.7321': 'MGRS or 38.0012, 23.7321',
    'Απόσταση με mils': 'Range by mils', 'Απόσταση (m) = μέγεθος στόχου (m) × 1000 ÷ mils': 'Range (m) = target size (m) × 1000 ÷ mils',
    'Μέγεθος (m)': 'Size (m)',
    'Τυπικά μεγέθη: άνθρωπος ύψος 1,8 m · τζιπ μήκος ~4,5 m · άρμα μήκος ~7 m · στύλος ΔΕΗ ~9 m': 'Typical sizes: person height 1.8 m · jeep length ~4.5 m · tank length ~7 m · utility pole ~9 m',
    // examples
    '4 ψηφία (mils)': '4 digits (mils)', '100×50 m, σε κίνηση, ακάλυπτοι': '100×50 m, moving, in the open',
    '2 οχήματα καταστράφηκαν': '2 vehicles destroyed',
  };
  const R = [
    [/^Από (.+?): ?$/, (m, a) => 'From ' + tr(a) + ': '],
    [/^Από εμένα: (\d+)° μαγν\. · (.+)$/, (m, a, b) => `From me: ${a}° mag. · ${b}`],
    [/^(.+): (\d+)° μαγν\.$/, (m, a, b) => tr(a) + ': ' + b + '° mag.'],
    [/^IP\/BP → στόχος: ?$/, () => 'IP/BP → target: '],
    [/^Φίλιοι από στόχο: ?$/, () => 'Friendlies from target: '],
    [/^Απόκλιση (.+)° \(Ρυθμίσεις\)$/, (m, a) => `Declination ${a}° (Settings)`],
    [/^Σημείο: (.+)$/, (m, a) => 'Point: ' + a],
    [/^π\.χ\. (.+)$/, (m, a) => 'e.g. ' + (D[a] || a)],
    [/^ψηφία, π\.χ\. (.+)$/, (m, a) => 'digits, e.g. ' + a],
    [/^Λάθος MGRS στο «(.+)»\. Γράψε ζυγό αριθμό ψηφίων \(π\.χ\. (.+)\)$/, (m, a, b) => `Invalid MGRS in “${tr(a)}”. Enter an even number of digits (e.g. ${b})`],
    [/^Υποχρεωτικά \(★\) που λείπουν: (.+)$/, (m, a) => 'Missing mandatory fields (★): ' + a.split(' · ').map(tr).join(' · ')],
    [/^Γραμμή 3 = (\d+) ασθενείς, γραμμή 5 = (\d+)\. Πρέπει να είναι ίδιοι\.$/, (m, a, b) => `Line 3 = ${a} patients, line 5 = ${b}. They must match.`],
    [/^Πολύ μεγάλη περιοχή \((\d+) πλακίδια\)\. Κάνε zoom πιο κοντά\.$/, (m, a) => `Area too large (${a} tiles). Zoom in closer.`],
    [/^Κατέβασμα (\d+) πλακιδίων \((.+)\) για χρήση χωρίς σήμα;$/, (m, a, b) => `Download ${a} tiles (${tr(b)}) for use without signal?`],
    [/^Έτοιμο — (\d+) απέτυχαν$/, (m, a) => `Done — ${a} failed`],
  ];
  const GR = /[Α-Ωα-ωΆ-Ώά-ώϊϋΐΰ]/;
  // Translate one string; keeps leading symbols/icons and surrounding spaces
  function tr(s) {
    if (!s || !GR.test(s)) return s;
    const m = s.match(/^([^\p{L}\p{N}«(“"]*)([\s\S]*?)(\s*)$/u), pre = m[1], core = m[2], suf = m[3];
    if (D[core]) return pre + D[core] + suf;
    for (const [re, f] of R) { const x = core.match(re); if (x) return pre + f(...x) + suf; }
    if (core.includes(' · ')) return pre + core.split(' · ').map(tr).join(' · ') + suf;
    if (core.includes(' › ')) return pre + core.split(' › ').map(tr).join(' › ') + suf;
    if (/μαγν\./.test(core)) return pre + core.replace(/μαγν\./g, 'mag.') + suf;
    return s;
  }
  window.tr = tr;
  const SKIP = '.fc,pre,#out,#cvp,script,style,textarea,[data-notr]';
  const ATTR = ['placeholder', 'title', 'aria-label'];
  function run(root) {
    if (root.nodeType === 3) { const p = root.parentElement; if (p && !p.closest(SKIP)) { const t = tr(root.nodeValue); if (t !== root.nodeValue) root.nodeValue = t; } return; }
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const list = []; let n; while ((n = w.nextNode())) list.push(n);
    list.forEach(n => { const p = n.parentElement; if (!p || p.closest(SKIP)) return; const t = tr(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; });
    [root, ...root.querySelectorAll('[placeholder],[title],[aria-label]')].forEach(e => ATTR.forEach(a => { const v = e.getAttribute && e.getAttribute(a); if (v && GR.test(v)) e.setAttribute(a, tr(v)); }));
  }
  const oc = window.confirm.bind(window); window.confirm = t => oc(tr(String(t)));
  const oa = window.alert.bind(window); window.alert = t => oa(tr(String(t)));
  function start() {
    run(document.body);
    new MutationObserver(ms => ms.forEach(m => { if (m.type === 'characterData') run(m.target); else m.addedNodes.forEach(run); }))
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
