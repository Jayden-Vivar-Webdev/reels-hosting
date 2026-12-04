# True case: Frederick Valentich, Bass Strait, 21 Oct 1978. Drawn props only, no faces.
F = {"cy": 760, "s": 1.0}
FSU = "MELBOURNE FSU"
EXT = "VH-DSJ · BASS STRAIT"
PLAN = {"p1": [
 ("vxradio", {"fit": F, "lines": ["VH-DSJ:", "IT'S NOT AN AIRCRAFT"], "hi": 1, "typeOver": .4, "tag": "TRUE STORY · AUSTRALIA", "tagAt": 0}, ["radio", "hit@.55"], "07:09:40 PM", FSU),
 ("vxmap", {"fit": F, "label": "CESSNA 182 · VH-DSJ", "labelAt": .45, "tag": "21 OCTOBER 1978", "tagAt": 0}, ["engine"], "06:19:00 PM", "FLIGHT PLAN"),
 ("vxsky", {"fit": F, "obj": True, "objAt": .55, "oy": 520, "tag": "7:06 PM", "tagAt": 0}, ["engine", "radio@0"], "07:06:14 PM", EXT),
 ("vxsky", {"fit": F, "obj": True, "objAt": 0, "oy": 540, "os": 1.0, "label": "4 BRIGHT LIGHTS", "labelAt": .2}, ["engine", "hit@.2"], "07:07:00 PM", EXT),
 ("vxradio", {"fit": F, "who": "MELBOURNE", "lines": ["DELTA SIERRA JULIET,", "NO KNOWN TRAFFIC"], "hi": 1, "typeOver": .5, "talk": .5}, ["rclick@.02"], "07:07:30 PM", FSU),
 ("vxsky", {"fit": F, "obj": True, "pass": True, "shape": True, "os": 1.0, "oy": 560, "label": "A LONG SHAPE", "labelAt": .25}, ["engine", "wind"], "07:08:10 PM", EXT),
 ("vxsky", {"fit": F, "obj": True, "orbit": True, "os": .7, "label": "“SOME SORT OF GAME”", "labelAt": .3}, ["engine", "heartbeat"], "07:08:40 PM", EXT),
 ("vxsky", {"fit": F, "obj": True, "green": True, "shape": True, "oy": 540, "os": 1.0, "label": "GREEN LIGHT · METALLIC", "labelAt": .45}, ["engine", "hit@.45"], "07:09:10 PM", EXT),
 ("vxgauge", {"fit": F, "label": "ROUGH IDLING", "labelAt": .45, "tag": "ENGINE", "tagAt": 0}, ["engine", "powerdown@.3"], "07:10:00 PM", "VH-DSJ · COCKPIT"),
 ("vxsky", {"fit": F, "obj": True, "hover": True, "hush": True, "shake": True, "os": .9, "label": "IT IS HOVERING", "labelAt": .55, "labelCol": "#ff3b30", "tag": "FINAL MESSAGE", "tagAt": 0}, ["stinger@.72"], "07:11:09 PM", EXT),
 ("vxmic", {"fit": F, "tag": "7:12 PM", "tagAt": 0}, ["static", "glitch@.2", "glitch@.45", "glitch@.65"], "07:12:28 PM", FSU),
 ("vxsearch", {"fit": F, "stamp": "NO TRACE", "stampAt": .55, "tag": "21 - 25 OCT 1978", "tagAt": 0}, ["wind", "hit@.55"], "10:30:00 AM", "SEARCH · BASS STRAIT"),
 ("vxcase", {"fit": F, "stampAt": .7, "tag": "DEPT OF TRANSPORT", "tagAt": 0}, ["paper@.1", "hit@.7"], "09:00:00 AM", "CASE FILE"),
 ("vxsea", {"fit": F, "hush": True, "label": "NEVER FOUND", "labelAt": .4, "labelCol": "#ff3b30", "ly": 900}, ["hit@.4"], "07:12:45 PM", EXT),
 ("vxsky", {"fit": F, "follow": True, "obj": True, "oy": 520, "os": .8, "tag": "TRUE STORY", "tagAt": 0}, ["wind"], "07:13:00 PM", EXT),
]}
