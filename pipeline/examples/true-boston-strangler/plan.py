# The Boston Strangler (1962-64) + 2013 water-bottle DNA. True case. Featureless silhouettes only; no victims shown.
F = {"cy": 760, "s": 1.0}
def f(**k): return dict(fit=F, **k)
PLAN = {"p1": [
 ("bsdoor", f(open=True, openAt=.55, tag="TRUE STORY · BOSTON · 1962", label="CONFESSED: THE BOSTON STRANGLER", labelAt=.05, labelCol="#ff3b30", labelY=1120, labelSize=56, label2="DECADES LATER: A WATER BOTTLE", label2At=.6, label2Y=560, label2Size=50), ["hit@.05", "door"], "11:42:10 PM", "CAM 01 · APT HALLWAY"),
 ("bsstreet", f(offAt=.35, tag="BOSTON · 1962–1964", label="STRANGLED AT HOME", labelAt=.45, labelCol="#ff3b30", labelY=1120, labelSize=70), [], "01:14:52 AM", "CAM 02 · BEACON HILL"),
 ("bsdoor", f(open=True, openAt=.6, tag="THE CRIME SCENES", stampTxt="NO FORCED ENTRY", stampAt=.15, stampY=620, stampSize=62, hush=True), ["paper@.15"], "07:02:33 PM", "CAM 01 · APT HALLWAY"),
 ("bshosp", f(tag="1965 · STATE MENTAL HOSPITAL", label="ALBERT DeSALVO CONFESSES", labelAt=.45, labelCol="#ff3b30", labelY=1120, labelSize=60), ["hit@.45"], "09:15:00 PM", "CAM 03 · HOSPITAL GATE"),
 ("btfile", f(head="CASE FILE · DeSALVO, A.", rows=[["CONFESSION", "YES · 1965"], ["PHYSICAL EVIDENCE", "NONE"], ["CHARGED WITH MURDER", "NEVER"]], hot=2, stampTxt="NOT CHARGED", stampAt=.7, stampY=1100, stampSize=90), ["paper@.05", "hit@.7"], "10:00:00 AM", "CASE ARCHIVE"),
 ("crnote", f(head="HIS STORY", rows=["CONFESSED · 1965", "RECANTED"], rowAt=[.05, .6], cross=[0], tag="LIFE SENTENCE · OTHER CRIMES"), ["paper@.05", "paper@.6"], "02:40:11 PM", "CASE ARCHIVE"),
 ("nscell", f(tag="WALPOLE STATE PRISON · 1973", big="1973", stampTxt="KILLED IN PRISON", stampAt=.45), ["hit@.45"], "03:06:27 AM", "CAM 04 · CELL BLOCK"),
 ("bsdna", f(tag="2001 · DNA TEST", left="LAST VICTIM", right="DeSALVO?", res="NO MATCH?", resAt=.6, resCol="#7cd8ff"), [], "11:20:05 AM", "LAB 01"),
 ("bsbottle", f(tag="2013 · BOSTON POLICE", bagAt=.55, label="THE NEPHEW'S BOTTLE", labelAt=.15, labelY=640, labelSize=56), [], "12:31:47 PM", "CAM 05 · SURVEILLANCE"),
 ("bsdna", f(tag="2013 · Y-DNA TEST", left="CRIME SCENE", right="NEPHEW", match=True, res="DeSALVO FAMILY LINE", resAt=.55), ["stinger@.55"], "04:12:20 PM", "LAB 01"),
 ("bsgrave", f(tag="JULY 2013 · EXHUMATION", label="IT MATCHES", labelAt=.4, labelCol="#ff3b30", labelY=1120, labelSize=80, label2="\"LEAVES NO DOUBT\"", label2At=.7, label2Y=600, label2Size=56), ["hit@.4"], "10:48:09 PM", "CAM 06 · CEMETERY"),
 ("btfile", f(head="CASE FILE · BOSTON STRANGLER", rows=[["LAST VICTIM · 1964", "DNA MATCH"], ["THE OTHER MURDERS", "NO ONE CHARGED"]], hot=1, stampTxt="UNRESOLVED", stampAt=.6, stampY=1080, stampSize=100), ["paper@.05", "hit@.6"], "09:00:00 AM", "CASE ARCHIVE"),
 ("bsstreet", f(dark=True, tag="EXPERTS STILL DOUBT IT", label="ONE MAN... OR MORE?", labelAt=.35, labelCol="#ff3b30", labelY=1120, labelSize=72, hush=True), ["heartbeat"], "03:13:00 AM", "CAM 02 · BEACON HILL"),
 ("bsstreet", f(dark=True, follow=True, tag="BOSTON STRANGLER · TRUE STORY"), [], "03:14:00 AM", "CAM 02 · BEACON HILL"),
]}
