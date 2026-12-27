/* תזמון פרסום מאמרים. לשינוי תאריך: לערוך את שדה d (פורמט שנה-חודש-יום) של המאמר הרצוי. */
(function(){
var items=[
{f:"article-stress-burnout-hrv-biofeedback.html",d:"2027-07-01",cat:"stress",p:"stress",lbl:"1 ביולי 2027",t:"כשהגוף לא מצליח להירגע: מה לחץ מתמשך עושה למוח ואיך אפשר לאמן את מערכת העצבים?",x:"פרסום: יולי 2027"},
{f:"article-adhd-girls-women.html",d:"2027-06-01",cat:"attention",p:"girls",lbl:"1 ביוני 2027",t:"הפרעת קשב אצל בנות ונשים: למה האבחון מתעכב?",x:"ילד שקם באמצע השיעור, מתקשה לשבת בשקט ומפריע למהלך השיעור עשוי לעורר חשד להפרעת קשב במהירות. ילדה שיושבת בשקט, חולמת בהקיץ, שוכחת להביא מחברת ומתקשה להתחיל משימות עלולה לקבל הערות כמו…"},
{f:"article-child-anxiety-biofeedback.html",d:"2027-05-01",cat:"stress",p:"anxiety",lbl:"1 במאי 2027",t:"חרדה אצל ילדים: מה קורה בגוף ובמוח ואיך אפשר לעזור?",x:"עודכן: מאי 2027"},
{f:"article-child-falls-apart-at-home.html",d:"2027-04-01",cat:"stress",p:"athome",lbl:"1 באפריל 2027",t:"למה הילד מתפרק דווקא בבית?",x:"עודכן באפריל 2027"},
{f:"article-neurofeedback-adhd-research.html",d:"2027-03-01",cat:"attention",p:"research",lbl:"1 במרץ 2027",t:"נוירופידבק לילדים עם הפרעת קשב: מה המחקר באמת מראה?",x:"כשילד מתמודד עם הפרעת קשב, ההשפעה מורגשת הרבה מעבר ליכולת להתרכז בשיעור. היא יכולה לבוא לידי ביטוי בהתארגנות בבוקר, בהכנת שיעורי בית, בהתמדה במשימות, בוויסות רגשי וביחסים עם הסביבה. לא פעם,…"},
{f:"article-nervous-system-regulation.html",d:"2027-02-01",cat:"stress",p:"nervous",lbl:"1 בפברואר 2027",t:"מערכת העצבים: מה היא עושה, ואיך אפשר ללמד אותה להתווסת?",x:"יש ילדים שכל בקשה קטנה מציתה אצלם אש. יש כאלה שמתקשים להירגע אחרי יום בבית הספר, מתלוננים על כאבי בטן לפני מבחן או מתקשים להירדם גם כשהם מותשים. לפעמים נדמה שהם נמצאים כל הזמן במתח, כאילו…"},
{f:"article-neurofeedback-when-do-you-see-results.html",d:"2027-01-01",cat:"attention",p:"results",lbl:"1 בינואר 2027",t:"מתי מתחילים לראות תוצאות מאימון נוירופידבק?",x:"\"אחרי כמה מפגשים נראה שינוי?\" זו כמעט תמיד אחת השאלות הראשונות שהורים שואלים אותי. ובצדק. כשמתחילים תהליך של אימון נוירופידבק, רוצים לדעת כמה זמן הוא צפוי להימשך, מתי אפשר לצפות לשינוי ואיך…"},
{f:"article-neurofeedback-biofeedback-heg.html",d:"2026-12-01",cat:"attention",p:"heg",lbl:"1 בדצמבר 2026",t:"נוירופידבק, ביופידבק ו-HEG: מה ההבדל ואיך בוחרים?",x:"במאמר הזה אספר על שלוש שיטות שעוזרות למערכת העצבים ללמוד לווסת את עצמה. בקליניקה אני עובדת בעיקר עם שלושתן: נוירופידבק (EEG), HEG וביופידבק HRV. כל שיטה מודדת משהו אחר - גלי מוח, זרימת דם…"}
];
var now=new Date(),page=location.pathname.split("/").pop()||"index.html";
var pv=/[?&]preview/.test(location.search);
function live(i){return pv||now>=new Date(i.d+"T00:00:00+02:00")}
for(var k=0;k<items.length;k++){if(items[k].f===page&&!live(items[k])){location.replace("articles.html");return}}
var pub=items.filter(live).reverse();
var bl=document.querySelector(".bl");
if(bl){pub.forEach(function(i){
var a=document.createElement("article");a.className="bp";a.setAttribute("data-cat",i.cat);
a.innerHTML='<a class="bpi" href="'+i.f+'"><video autoplay muted loop playsinline preload="metadata" poster="media/art/'+i.p+'.jpg" aria-label=""><source src="media/art/'+i.p+'.mp4" type="video/mp4"></video></a><div class="bpt"><div class="bpa"><img src="logo.png" alt=""><span>גל | הקליניקה לנוירופידבק</span><small>'+i.lbl+'</small></div><h2><a href="'+i.f+'">'+i.t+'</a></h2><p>'+i.x+'</p></div>';
bl.insertBefore(a,bl.firstChild)})}
document.querySelectorAll(".abar .dd").forEach(function(dd){
var h=dd.querySelector("a");var ul=dd.querySelector("ul");if(!h||!ul)return;
pub.forEach(function(i){if((h.getAttribute("href")||"").indexOf("#"+i.cat)<0)return;
var li=document.createElement("li"),a=document.createElement("a");a.href=i.f;a.textContent=i.t;
if(i.f===page)a.setAttribute("aria-current","page");li.appendChild(a);ul.insertBefore(li,ul.firstChild)})});
})();
