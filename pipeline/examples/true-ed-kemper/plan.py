# True case: Ed Kemper ("Big Ed"), Santa Cruz 1972-73. Drawn props + pure black back-view silhouettes only, no faces.
F = {"cy": 760, "s": 1.0}
PD = "SANTA CRUZ POLICE"
PLAN = {"p1": [
 ("kbar", {"fit": F, "box": True, "boxAt": .45, "label": "THE KILLER", "labelAt": .55, "lx": 600, "ly": 1150, "tag": "TRUE CRIME · CALIFORNIA", "tagAt": 0}, ["heartbeat@.3", "stinger@.55"], "11:14:00 PM", "BAR · SANTA CRUZ"),
 ("kmap", {"fit": F, "big": "1972", "bigAt": .3, "label": "YOUNG WOMEN MISSING", "labelAt": .6, "tag": "SANTA CRUZ, CALIFORNIA", "tagAt": 0}, ["hum"], "01:20:00 AM", "CASE MAP"),
 ("kfile", {"fit": F, "head": "UNIDENTIFIED SUSPECT", "big": "THE CO-ED KILLER", "bigSize": 110, "bigAt": .45, "tag": "WHAT THE PAPERS CALLED HIM", "tagAt": 0}, ["paper", "hit@.5"], "09:00:00 AM", "CASE FILE"),
 ("kbar", {"fit": F, "box": True, "boxAt": .6, "label": "BIG ED", "labelAt": .7, "lx": 600, "ly": 1150, "ls": 80, "labelCol": "#ffd34a", "tag": "WHERE OFF-DUTY COPS DRANK", "tagAt": 0}, ["hum"], "10:02:00 PM", "BAR · SANTA CRUZ"),
 ("kbar", {"fit": F, "ruler": True, "rulerAt": .05, "label": "TOO TALL TO BE A COP", "labelAt": .65, "ly": 1150, "ls": 62, "tag": "FRIENDLY · WANTED TO BE A COP", "tagAt": .2}, ["hum"], "10:40:00 PM", "BAR · SANTA CRUZ"),
 ("kbar", {"fit": F, "box": True, "boxAt": .55, "label2": "WHILE THEY HUNTED THE KILLER", "label2At": .6, "tag": "OFF-DUTY POLICE", "tagAt": 0}, ["heartbeat@.4"], "11:58:00 PM", "BAR · SANTA CRUZ"),
 ("kcall", {"fit": F, "log": ["INCOMING CALL", "PAYPHONE · COLORADO"], "logAt": .15, "logStep": .25, "tag": "APRIL 1973", "tagAt": 0}, ["ring"], "11:31:00 PM", PD),
 ("kbooth", {"fit": F, "ed": True, "label": "THE CALLER: BIG ED", "labelAt": .05, "ly": 1180, "labelCol": "#ffd34a", "tag": "PUEBLO, COLORADO", "tagAt": 0}, ["heartbeat@.5"], "11:33:00 PM", "PAYPHONE · PUEBLO, CO"),
 ("kcall", {"fit": F, "ring": False, "stampTxt": "A JOKE?", "stampAt": .25, "tag": "THE OFFICERS", "tagAt": 0}, ["hit@.3"], "11:34:00 PM", PD),
 ("kcall", {"fit": F, "log": ["INCOMING CALL", "INCOMING CALL", "INCOMING CALL"], "logAt": .02, "logStep": .25, "lastRed": True, "tag": "HE KEPT CALLING BACK", "tagAt": 0}, ["ring", "ring@.4"], "11:52:00 PM", PD),
 ("kbooth", {"fit": F, "ed": True, "lights": True, "lightsAt": .5, "label": "HE WAITED", "labelAt": .15, "tag": "PUEBLO, COLORADO", "tagAt": 0}, ["siren@.5"], "12:20:00 AM", "PAYPHONE · PUEBLO, CO"),
 ("kbar", {"fit": F, "hush": True, "box": True, "boxAt": 0, "stampTxt": "CO-ED KILLER", "stampAt": .12, "stampY": 640, "stampSize": 90, "tag": "BIG ED", "tagAt": 0}, ["stinger@.12"], "11:59:00 PM", "BAR · SANTA CRUZ"),
 ("kprison", {"fit": F, "big": "STILL ALIVE", "bigAt": .05, "big2": "STILL IN PRISON", "big2At": .5, "tag": "TODAY", "tagAt": 0}, ["heartbeat"], "03:00:00 AM", "CALIFORNIA PRISON"),
 ("kbar", {"fit": F, "follow": True, "tag": "ED KEMPER · TRUE STORY", "tagAt": 0}, ["hum"], "11:59:00 PM", "BAR · SANTA CRUZ"),
]}
