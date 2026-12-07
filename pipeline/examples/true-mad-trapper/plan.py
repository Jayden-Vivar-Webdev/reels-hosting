# The Mad Trapper of Rat River (1931-32). True case. Silhouettes from behind only; no faces, no bodies.
F = {"cy": 760, "s": 1.0}
def f(**k): return dict(fit=F, **k)
PLAN = {"p1": [
 ("mtcabin", f(man="fur", rifle=True, manX=300, dark=False, tag="TRUE STORY · CANADA · 1932", label="WHO WAS HE?", labelAt=.6, labelCol="#ff3b30", labelY=1190), ["wind", "hit@.6"], "02:10:44 AM", "CAM 01 · RAT RIVER"),
 ("mtcabin", f(summer=True, noCabin=True, man="brim", pack=True, walk=True, manX=560, manY=1250, manS=.75, tag="SUMMER 1931", label="CANADA'S FAR NORTH", labelAt=.4, labelY=1190), ["crickets"], "07:31:09 PM", "CAM 02 · PEEL RIVER"),
 ("mtcabin", f(day=True, tag="RAT RIVER · N.W.T.", label='"ALBERT JOHNSON"', labelAt=.25, labelY=1190), ["wind"], "03:02:18 PM", "CAM 01 · RAT RIVER"),
 ("mttrap", f(snap=.35, tag="WINTER 1931", label="TRAPS TAMPERED WITH", labelAt=.45, labelCol="#ff3b30", labelY=1190), ["wind", "snip@.35"], "10:44:51 AM", "CAM 03 · TRAPLINE"),
 ("mtcabin", f(man="fur", lantern=True, manX=360, manY=1160, manS=.75, flash=.62, hush=True), ["wind", "hit@.62"], "11:58:02 AM", "CAM 01 · RAT RIVER"),
 ("mtcabin", f(dyn=.35, label2="OFFICER SURVIVED", label2At=0, label2Y=340, label="-40° · DYNAMITE", labelAt=.3, labelCol="#ff3b30", labelY=1190), ["wind", "hit@.35", "dig@.37"], "03:57:10 AM", "CAM 01 · RAT RIVER"),
 ("mtcabin", f(open=True, dark=True, prints=True, label="GONE", labelAt=.35, labelCol="#ff3b30", labelY=1190, labelSize=80, hush=True), ["wind"], "06:12:33 AM", "CAM 01 · RAT RIVER"),
 ("mttracks", f(reveal=.25, label2="CARIBOU TRACKS", label2At=0, label2Y=340, label="CONST. EDGAR MILLEN · KILLED", labelAt=.62, labelCol="#ff3b30", labelY=1190, labelSize=54), ["wind", "stinger@.6"], "01:20:07 PM", "CAM 04 · RICHARDSON MTNS"),
 ("mtmtns", f(day=True, plane=.45, tag="RICHARDSON MOUNTAINS", label="A PLANE JOINS THE HUNT", labelAt=.5, labelY=1190, labelSize=56), ["wind", "swell"], "11:15:40 AM", "CAM 05 · AERIAL"),
 ("mtmap", f(r0=0, r1=1, x=.6, tag="FEB 17, 1932", label="SHOT DEAD · EAGLE RIVER", labelAt=.6, labelCol="#ff3b30", labelY=1250, labelSize=56), ["paper@.05", "hit@.6"], "09:00:00 AM", "CASE ARCHIVE"),
 ("mtpocket", f(label="NO CLUE TO WHO HE WAS", labelAt=.66, labelCol="#ff3b30", labelY=1250, labelSize=58), ["paper@.02"], "10:30:00 AM", "CAM 06 · EVIDENCE"),
 ("btfile", f(head="CASE FILE · \"JOHNSON, A.\"", rows=[["EXHUMED", "2007"], ["DNA", "POINTS TO SWEDEN"], ["REAL NAME", "UNKNOWN"]], hot=2), ["paper@.05"], "09:00:00 AM", "CASE ARCHIVE"),
 ("btfile", f(head="CASE FILE · \"JOHNSON, A.\"", rows=[["EXHUMED", "2007"], ["DNA", "POINTS TO SWEDEN"], ["REAL NAME", "UNKNOWN"]], hot=2, stampTxt="UNIDENTIFIED", stampAt=.3, stampY=1010, stampSize=96), ["hit@.3"], "09:00:00 AM", "CASE ARCHIVE"),
 ("mtgrave", f(q=.55, tag="AKLAVIK", label="PROBABLY NOT HIS NAME", labelAt=.55, labelCol="#ff3b30", labelY=1250, labelSize=58, hush=True), ["wind", "heartbeat"], "02:13:00 AM", "CAM 07 · AKLAVIK"),
 ("mtgrave", f(follow=True, tag="THE MAD TRAPPER · TRUE STORY"), ["wind"], "02:14:00 AM", "CAM 07 · AKLAVIK"),
]}
