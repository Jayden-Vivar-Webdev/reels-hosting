# True case: Harold Shipman, Hyde (England), caught 1998. Drawn props + featureless silhouettes only, no faces, no gore.
F = {"cy": 760, "s": 1.0}
CF = "CASE FILE · HYDE"
PLAN = {"p1": [
 ("hschair", {"fit": F, "stamp2": "FULLY CLOTHED", "stamp2At": .62, "tag": "TRUE STORY · ENGLAND", "tagAt": 0}, ["hum", "hit@.62"], "10:20:00 AM", "SITTING ROOM"),
 ("hschair", {"fit": F, "noill": True, "label": "NO SIGN OF ILLNESS", "labelAt": .35, "tag": "THE UNDERTAKER", "tagAt": 0}, ["hum", "paper@.3"], "02:45:00 PM", "SITTING ROOM"),
 ("hssurgery", {"fit": F, "label": "DR HAROLD SHIPMAN · GP", "labelAt": .45, "tag": "THE FAMILY DOCTOR", "tagAt": 0}, ["wind", "hit@.45"], "09:05:00 AM", "MARKET ST · HYDE"),
 ("hshouse", {"fit": F, "doc": True, "label": "JUNE 1998", "labelAt": .15, "tag": "HIS LAST HOUSE CALL", "tagAt": 0}, ["wind", "door@.6"], "03:10:00 PM", "HYDE · 1998"),
 ("hscert", {"fit": F, "hush": True, "tag": "DEATH CERTIFICATE", "tagAt": 0}, ["paper@.05", "hit@.55"], "05:30:00 PM", CF),
 ("hswill", {"fit": F, "circle": True, "tag": "THE WILL", "tagAt": 0}, ["paper@.05", "paper@.4"], "11:00:00 AM", CF),
 ("hswill", {"fit": F, "fake": True, "police": True, "tag": "HER DAUGHTER", "tagAt": 0}, ["paper@.05", "hit@.3"], "04:15:00 PM", CF),
 ("hsgrave", {"fit": F, "vial": True, "tag": "EXHUMATION", "tagAt": 0}, ["wind", "dig@0", "hit@.62"], "06:40:00 AM", "CEMETERY"),
 ("hscomputer", {"fit": F, "hush": True, "tag": "PATIENT RECORDS", "tagAt": 0}, ["hum", "rclick@.2", "rclick@.35", "stinger@.75"], "09:12:00 PM", "SURGERY PC"),
 ("hstype", {"fit": F, "tag": "SEARCH OF HIS HOUSE", "tagAt": 0}, ["paper@.1", "hit@.6"], "07:55:00 AM", CF),
 ("hscount", {"fit": F, "to": 15, "rows": True, "word": "MURDERS · CONVICTED", "tag": "PRESTON CROWN COURT", "tagAt": 0}, ["heartbeat", "hit@.5"], "10:00:00 AM", "COURT · 2000"),
 ("hscount", {"fit": F, "to": 218, "from": 15, "hush": True, "word": "VICTIMS · AT LEAST", "rows": True, "tag": "THE SHIPMAN INQUIRY", "tagAt": 0}, ["stinger@.85"], "02:00:00 PM", CF),
 ("hscase", {"fit": F, "hush": True, "stampAt": .1, "tag": "STATUS", "tagAt": 0}, ["hit@.1"], "02:14:00 AM", CF),
 ("hscase", {"fit": F, "follow": True, "stampAt": 0, "tag": "TRUE STORY", "tagAt": 0}, ["hum"], "02:15:00 AM", CF),
]}
