# Spring-heeled Jack, London 1838. True recorded attacks. Drawn props only, no faces.
F = {"cy": 760, "s": 1.0}
ST = "OLD FORD · E. LONDON"
ROWS = [["FIRST REPORTS", "1837 · LONDON"], ["LORD MAYOR", "JAN 1838"], ["ATTACKS", "ON RECORD"], ["IDENTITY", "UNKNOWN"]]
PLAN = {"p1": [
 ("sjstreet", {"fit": F, "fig": True, "figAt": .05, "fx": 420, "fy": 600, "eyes": True, "flame": .08, "label": "“HE BREATHED FIRE”", "labelAt": .4, "tag": "TRUE STORY · LONDON 1838", "tagAt": 0}, ["wind", "hit@.45"], "11:48:20 PM", ST),
 ("sjfile", {"fit": F, "rows": ROWS, "stamp": "ON RECORD", "stampAt": .55}, ["paper@.1", "hit@.55"], "09:00:00 AM", "CASE FILE"),
 ("sjdoor", {"fit": F, "knock": True, "tag": "19 FEB 1838", "tagAt": 0}, ["knock@.05", "wind"], "08:42:10 PM", ST),
 ("sjdoor", {"fit": F, "fig": True, "lantern": True, "open": .35, "label": "“POLICE”", "labelAt": .45}, ["wind", "door@.0"], "08:42:30 PM", ST),
 ("sjdoor", {"fit": F, "fig": True, "lantern": True, "open": .35, "label": "“I NEED A LIGHT”", "labelAt": .45}, ["wind"], "08:42:40 PM", ST),
 ("sjreveal", {"fit": F, "reveal": "anim", "eyes": True, "eyesAt": .75, "label": "THE CLOAK CAME OFF", "labelAt": .55}, ["hit@.5", "heartbeat"], "08:42:52 PM", "THE DOORSTEP"),
 ("sjreveal", {"fit": F, "reveal": 1, "eyes": True, "label": "EYES LIKE FIRE", "labelAt": .55, "labelCol": "#ff3b30"}, ["heartbeat"], "08:42:58 PM", "THE DOORSTEP"),
 ("sjreveal", {"fit": F, "reveal": 1, "eyes": True, "claws": True, "reach": True, "flame": .15, "shake": True, "candle": False, "label": "BLUE & WHITE FLAMES", "labelAt": .2, "labelCol": "#8fd0ff"}, ["stinger@.12"], "08:43:03 PM", "THE DOORSTEP"),
 ("sjdoor", {"fit": F, "sister": True, "open": 1, "label": "HE FLED", "labelAt": .55}, ["door@.6", "wind"], "08:43:10 PM", ST),
 ("sjalley", {"fit": F, "flame": .6, "tag": "LIMEHOUSE · 1838", "tagAt": 0, "label": "BLUE FLAME · IN HER FACE", "labelAt": .65, "labelCol": "#8fd0ff"}, ["wind", "hit@.6"], "10:15:44 PM", "GREEN DRAGON ALLEY"),
 ("sjarrest", {"fit": F}, ["paper@.1"], "11:02:00 AM", "POLICE OFFICE"),
 ("sjarrest", {"fit": F, "hush": True, "stamp": "NOT CONVICTED", "stampAt": .1}, ["hit@.1"], "11:02:30 AM", "POLICE OFFICE"),
 ("sjstreet", {"fit": F, "fig": True, "fx": 480, "fy": 600, "eyes": True, "hush": True, "label": "HE COULDN'T BREATHE FIRE", "labelAt": .6, "labelCol": "#ff3b30"}, ["stinger@.6"], "11:59:00 PM", ST),
 ("sjroofs", {"fit": F, "tag": "LIVERPOOL · 1904", "tagAt": 0, "label": "LAST REPORTED SIGHTING", "labelAt": .55}, ["wind"], "01:12:00 AM", "EVERTON · LIVERPOOL"),
 ("sjfile", {"fit": F, "rows": [["SUSPECTS", "RUMOURS ONLY"], ["ARRESTS", "NO CONVICTION"], ["LAST SEEN", "1904"], ["IDENTITY", "UNKNOWN"]], "stamp": "NEVER CAUGHT", "stampAt": .4}, ["paper@.05", "hit@.4"], "09:00:00 AM", "CASE FILE"),
 ("sjstreet", {"fit": F, "follow": True, "fig": True, "figAt": .2, "fx": 300, "fy": 640, "fs": .5, "eyes": True, "tag": "TRUE STORY", "tagAt": 0}, ["wind"], "11:59:59 PM", ST),
]}
