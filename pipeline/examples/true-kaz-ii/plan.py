# True case: Kaz II "ghost yacht", Queensland, April 2007. Silhouettes only, no faces.
F = {"cy": 760, "s": 1.0}
CAM = "KAZ II · ADRIFT"
PLAN = {"p1": [
 ("kzsea", {"fit": F, "exhaust": True, "drift": True, "stampTxt": "NOBODY ON BOARD", "stampAt": .55, "tag": "TRUE STORY · AUSTRALIA 2007", "tagAt": 0}, ["rain", "creak@.3"], "07:12:00 AM", CAM),
 ("kzsea", {"fit": F, "name": True, "exhaust": True, "label": "AUSTRALIA'S GHOST YACHT", "labelAt": .25, "tag": "THE KAZ II", "tagAt": 0}, ["rain", "creak@.4"], "07:13:00 AM", CAM),
 ("kzmap", {"fit": F, "routeAt": .1, "routeTo": .15, "label": "3 MEN ABOARD", "labelAt": .45, "tag": "APRIL 2007 · WHITSUNDAYS", "tagAt": 0}, ["paper@.05"], "09:00:00 AM", "NAUTICAL CHART"),
 ("kzmap", {"fit": F, "routeAt": 0, "routeTo": 1, "found": .65, "tag": "DAYS LATER", "tagAt": 0}, ["paper@.05"], "01:20:00 PM", "NAUTICAL CHART"),
 ("kzcabin", {"fit": F, "hl": "laptop", "hlAt": .45, "checks": [["ENGINE STILL RUNNING", .05], ["LAPTOP SWITCHED ON", .5]], "tag": "BOARDING PARTY", "tagAt": 0}, ["engine", "rclick@.05", "rclick@.5"], "02:04:00 PM", "SALOON"),
 ("kzcabin", {"fit": F, "hl": "food", "hlAt": .3, "checks": [["MEAL ON THE TABLE", .35]], "tag": "BOARDING PARTY", "tagAt": 0}, ["engine", "rclick@.35"], "02:05:10 PM", "SALOON"),
 ("kzcabin", {"fit": F, "hl": "jackets", "hlAt": .2, "jackets": True, "checks": [["EVERY LIFE JACKET ABOARD", .3]], "tag": "BOARDING PARTY", "tagAt": 0}, ["engine", "rclick@.3"], "02:06:30 PM", "SALOON"),
 ("kzsea", {"fit": F, "s": 1.15, "y": 1060, "x": 600, "ring": True, "ringAt": .35, "ringX": 400, "ringY": 680, "ringW": 240, "ringH": 280, "label": "SAIL TORN TO SHREDS", "labelAt": .5, "tag": "THE ONLY DAMAGE", "tagAt": 0}, ["wind", "creak@.2"], "02:09:00 PM", "FOREDECK"),
 ("kzcabin", {"fit": F, "cam": True, "laptop": False, "label": "VIDEO CAMERA FOUND", "labelAt": .45, "tag": "POLICE SEARCH", "tagAt": 0}, ["rclick@.2"], "10:30:00 AM", "SALOON"),
 ("kzclip", {"fit": F, "last": True, "label": "NO LIFE JACKETS ON", "labelAt": .6, "labelCol": "#ff3b30"}, ["rain", "static@.0"], "10:05:00 AM", "CAMCORDER · PLAYBACK"),
 ("kzrudder", {"fit": F, "hl": True, "hlAt": .4, "label": "LURE SNAGGED ON THE RUDDER", "labelAt": .5, "labelSize": 56, "tag": "CORONER'S BEST GUESS", "tagAt": 0}, ["drip@.2"], "10:20:00 AM", "UNDER THE STERN"),
 ("kzrudder", {"fit": F, "splash": True, "label": "1 FELL IN · 1 WENT TO HELP", "labelAt": .45, "labelSize": 56, "tag": "MAN OVERBOARD", "tagAt": 0}, ["heartbeat"], "10:21:00 AM", "UNDER THE STERN"),
 ("kzboom", {"fit": F, "hush": True, "swingAt": .55, "label": "THE BOOM SWUNG ACROSS", "labelAt": .65, "labelCol": "#ff3b30", "tag": "THE SKIPPER", "tagAt": 0}, ["stinger@.58"], "10:22:00 AM", "TOP VIEW"),
 ("kzwake", {"fit": F, "label": "IT SAILED ON WITHOUT THEM", "labelAt": .35, "labelCol": "#ff3b30"}, ["rain"], "10:23:00 AM", "TOP VIEW"),
 ("kzsea", {"fit": F, "night": True, "cabinLight": True, "exhaust": True, "drift": True, "hush": True, "stampTxt": "NEVER FOUND", "stampAt": .3, "tag": "THE 3 MEN", "tagAt": 0}, ["rain", "heartbeat@.3"], "11:58:00 PM", CAM),
 ("kzsea", {"fit": F, "night": True, "cabinLight": True, "exhaust": True, "drift": True, "label2": "NO BODIES", "label2At": .05, "label2Y": 1040, "label": "NO WITNESSES", "labelAt": .3, "labelCol": "#ff3b30"}, ["rain"], "11:59:00 PM", CAM),
 ("kzsea", {"fit": F, "night": True, "cabinLight": True, "exhaust": True, "follow": True, "tag": "KAZ II · TRUE STORY", "tagAt": 0}, ["rain"], "11:59:30 PM", CAM),
]}
