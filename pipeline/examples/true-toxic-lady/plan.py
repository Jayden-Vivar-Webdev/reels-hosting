# True case: the "Toxic Lady" (Gloria Ramirez), Riverside General Hospital ER, California, 19 Feb 1994. Drawn props + featureless silhouettes only.
F = {"cy": 760, "s": 1.0}
CF = "CASE FILE · NO"
ER = "ER · BAY 1"
PLAN = {"p1": [
 ("terext", {"fit": F, "arrive": True, "label": "RIVERSIDE GENERAL HOSPITAL", "labelAt": .35, "tag": "TRUE STORY · CALIFORNIA 1994", "tagAt": 0}, ["car", "hit@.7"], "08:15:00 PM", "ER ENTRANCE"),
 ("terbed", {"fit": F, "label": "AGE 31 · LATE-STAGE CANCER", "labelAt": .2, "tag": "FEB 19, 1994 · 8:15 PM", "tagAt": 0}, ["heartbeat"], "08:16:00 PM", ER),
 ("terbed", {"fit": F, "sheen": True, "vapor": True, "vaporAt": .5, "label": "FRUIT + GARLIC", "labelAt": .6, "label2": "OILY SHEEN", "label2At": .1, "tag": "WHAT STAFF NOTICED", "tagAt": 0}, ["heartbeat"], "08:21:00 PM", ER),
 ("ttube", {"fit": F, "vapor": True, "vaporAt": .45, "label": "AMMONIA", "labelAt": .55, "labelCol": "#ff6a5a", "ls": 90, "tag": "BLOOD SAMPLE", "tagAt": 0}, ["rclick@.1", "hit@.55"], "08:24:00 PM", "LAB"),
 ("ttube", {"fit": F, "particles": True, "circle": True, "circleAt": .45, "label": "STRANGE PARTICLES", "labelAt": .5, "tag": "SAMPLE · CLOSE-UP", "tagAt": 0}, ["heartbeat@.4"], "08:25:00 PM", "LAB"),
 ("tstaff", {"fit": F, "burn": True, "falls": [[0, .62]], "names": True, "tag": "FIRST TO FALL", "tagAt": 0}, ["hit@.62"], "08:31:00 PM", ER),
 ("tstaff", {"fit": F, "falls": [[0, 0], [1, .1], [2, .55]], "names": True, "tag": "ONE AFTER ANOTHER", "tagAt": 0}, ["hit@.12", "hit@.93"], "08:34:00 PM", ER),
 ("ireport", {"fit": F, "head": "INCIDENT REPORT", "sub": "EMERGENCY DEPT · FEB 19, 1994", "rows": [["STAFF ILL", "23 OF 37", .05], ["HOSPITALIZED", "5", .6]], "tag": "THAT NIGHT", "tagAt": 0}, ["paper", "hit@.05", "hit@.6"], "08:40:00 PM", CF),
 ("tlot", {"fit": F, "label": "ER EVACUATED", "labelAt": .2, "tag": "PARKING LOT", "tagAt": 0}, ["car"], "08:42:00 PM", "CAM 3 · CAR PARK"),
 ("tflat", {"fit": F, "hush": True, "label": "8:50 PM", "labelAt": .55, "tag": "35 MINUTES AFTER ARRIVING", "tagAt": 0}, ["stinger@.62"], "08:50:00 PM", ER),
 ("tchamber", {"fit": F, "tape": True, "tag": "CORONER · AUTOPSY", "tagAt": 0}, ["hum", "hit@.45"], "10:05:00 AM", "CORONER"),
 ("ttheory", {"fit": F, "secondAt": .5, "tag": "OFFICIAL EXPLANATIONS", "tagAt": 0}, ["paper@.45"], "11:00:00 AM", CF),
 ("ttheory", {"fit": F, "secondAt": .0, "stampTxt": "NEVER PROVEN", "stampAt": .25, "tag": "OFFICIAL EXPLANATIONS", "tagAt": 0}, ["paper", "hit@.25"], "11:01:00 AM", CF),
 ("terbed", {"fit": F, "dim": True, "empty": True, "qs": True, "hush": True, "tag": "GLORIA RAMIREZ · 1963–1994", "tagAt": 0}, ["hum", "heartbeat@.5"], "11:58:00 PM", ER),
 ("terext", {"fit": F, "follow": True, "tag": "THE \"TOXIC LADY\" · TRUE STORY", "tagAt": 0}, ["hum"], "11:59:00 PM", "ER ENTRANCE"),
]}
