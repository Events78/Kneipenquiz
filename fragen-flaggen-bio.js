/* Zwei neue Kategorien: Flaggenrätsel und Biologie.
   Flaggen werden aus einer kurzen Beschreibung als Bild gezeichnet (300 x 200):
   h:/v: Streifen (Farbe*Gewicht), x: nordisches Kreuz, p: Schweizer Kreuz, d: Scheibe,
   s: Stern, t: Dreieck am Mast, r: Rechteck, c: Halbmond. */
window.FLAG=function(spec){
  const W=300,H=200;let o='';
  spec.split(';').forEach(seg=>{const i=seg.indexOf(':');const k=seg.slice(0,i),a=seg.slice(i+1).split(',');
    if(k==='h'||k==='v'){const parts=a.map(x=>{const [c,w]=x.split('*');return [c,+w||1]});const sum=parts.reduce((s,p)=>s+p[1],0);let pos=0;
      parts.forEach(([c,w])=>{const len=(k==='h'?H:W)*w/sum;o+=k==='h'?`<rect x="0" y="${pos}" width="${W}" height="${len+0.5}" fill="${c}"/>`:`<rect x="${pos}" y="0" width="${len+0.5}" height="${H}" fill="${c}"/>`;pos+=len})}
    else if(k==='x'){const [c1,c2]=a;o+=`<rect x="84" y="0" width="40" height="${H}" fill="${c1}"/><rect x="0" y="80" width="${W}" height="40" fill="${c1}"/>`;if(c2)o+=`<rect x="94" y="0" width="20" height="${H}" fill="${c2}"/><rect x="0" y="90" width="${W}" height="20" fill="${c2}"/>`}
    else if(k==='p'){o+=`<rect x="135" y="50" width="30" height="100" fill="${a[0]}"/><rect x="100" y="85" width="100" height="30" fill="${a[0]}"/>`}
    else if(k==='d'){o+=`<circle cx="${a[1]}" cy="${a[2]}" r="${a[3]}" fill="${a[0]}"/>`}
    else if(k==='c'){const [fg,bg,cx,cy,r,dx]=a;o+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fg}"/><circle cx="${+cx + +dx}" cy="${cy}" r="${r*0.8}" fill="${bg}"/>`}
    else if(k==='s'){const [c,cx,cy,r]=a.map((x,j)=>j?+x:x);let p=[];for(let j=0;j<10;j++){const ang=-Math.PI/2+j*Math.PI/5,rr=j%2?r*0.4:r;p.push((cx+rr*Math.cos(ang)).toFixed(1)+','+(cy+rr*Math.sin(ang)).toFixed(1))}o+=`<polygon points="${p.join(' ')}" fill="${c}"/>`}
    else if(k==='t'){o+=`<polygon points="0,0 ${a[1]},${H/2} 0,${H}" fill="${a[0]}"/>`}
    else if(k==='r'){o+=`<rect x="${a[1]}" y="${a[2]}" width="${a[3]}" height="${a[4]}" fill="${a[0]}"/>`}});
  return `<svg viewBox="0 0 300 200" role="img" aria-label="Flagge"><rect width="300" height="200" fill="#ddd"/>${o}<rect width="300" height="200" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/></svg>`};
(function(){
const GR='h:#0D5EAF,#fff,#0D5EAF,#fff,#0D5EAF,#fff,#0D5EAF,#fff,#0D5EAF;r:#0D5EAF,0,0,111,111;r:#fff,44,0,23,111;r:#fff,0,44,111,23';
const CU='h:#002A8F,#fff,#002A8F,#fff,#002A8F;t:#CF142B,170;s:#fff,52,100,26';
const PR='h:#ED0000,#fff,#ED0000,#fff,#ED0000;t:#0050F0,170;s:#fff,52,100,26';
const flags=[
["v:#002B7F,#FCD116,#CE1126","Rumänien","Tschad","Andorra","Moldau"],
["v:#002664,#FECB00,#C60C30","Tschad","Rumänien","Andorra","Moldau"],
["h:#CE1126,#fff","Indonesien","Polen","Singapur","Österreich"],
["h:#fff,#DC143C","Polen","Indonesien","Singapur","Lettland"],
["v:#169B62,#fff,#FF883E","Irland","Elfenbeinküste","Italien","Indien"],
["v:#F77F00,#fff,#009E60","Elfenbeinküste","Irland","Italien","Niger"],
["v:#009246,#fff,#CE2B37","Italien","Mexiko","Irland","Ungarn"],
["h:#CD2A3E,#fff,#436F4D","Ungarn","Bulgarien","Italien","Iran"],
["h:#fff,#00966E,#D62612","Bulgarien","Ungarn","Litauen","Slowenien"],
["h:#FDB913,#006A44,#C1272D","Litauen","Bolivien","Ghana","Äthiopien"],
["h:#D52B1E,#F9E300,#007934","Bolivien","Litauen","Ghana","Äthiopien"],
["h:#AE1C28,#fff,#21468B","Niederlande","Luxemburg","Kroatien","Frankreich"],
["h:#EF3340,#fff,#00A3E0","Luxemburg","Niederlande","Russland","Serbien"],
["h:#fff,#0039A6,#D52B1E","Russland","Slowakei","Slowenien","Serbien"],
["v:#000,#FDDA24,#EF3340","Belgien","Deutschland","Uganda","Rumänien"],
["h:#9E3039*2,#fff,#9E3039*2","Lettland","Österreich","Peru","Libanon"],
["h:#ED2939,#fff,#ED2939","Österreich","Lettland","Peru","Dänemark"],
["v:#D91023,#fff,#D91023","Peru","Kanada","Österreich","Lettland"],
["v:#008751,#fff,#008751","Nigeria","Elfenbeinküste","Pakistan","Sambia"],
["h:#0072CE,#000,#fff","Estland","Finnland","Lettland","Litauen"],
["h:#D90012,#0033A0,#F2A800","Armenien","Kolumbien","Venezuela","Bolivien"],
["h:#FCD116*2,#003893,#CE1126","Kolumbien","Ecuador","Venezuela","Armenien"],
["h:#009E60,#FCD116,#3A75C4","Gabun","Sierra Leone","Ruanda","Litauen"],
["h:#1EB53A,#fff,#0072C6","Sierra Leone","Gabun","Nigeria","Sambia"],
["h:#CE1126,#fff,#000","Jemen","Ägypten","Irak","Sudan"],
["h:#A51931,#F4F5F8,#2D2A4A*2,#F4F5F8,#A51931","Thailand","Costa Rica","Kambodscha","Laos"],
["h:#002B7F,#fff,#CE1126*2,#fff,#002B7F","Costa Rica","Thailand","Nordkorea","Panama"],
["h:#fff;d:#BC002D,150,100,60","Japan","Bangladesch","Palau","Südkorea"],
["h:#006A4E;d:#F42A41,135,100,60","Bangladesch","Japan","Palau","Laos"],
["h:#4AADD6;d:#FFDE00,125,100,60","Palau","Japan","Bangladesch","Kasachstan"],
["h:#CE1126,#002868*2,#CE1126;d:#fff,150,100,40","Laos","Thailand","Kambodscha","Palau"],
["h:#DA291C;p:#fff","Schweiz","Dänemark","Österreich","Malta"],
["h:#C8102E;x:#fff","Dänemark","Schweiz","Norwegen","England"],
["h:#BA0C2F;x:#fff,#00205B","Norwegen","Island","Dänemark","Finnland"],
["h:#02529C;x:#fff,#DC1E35","Island","Norwegen","Färöer","Finnland"],
["h:#fff;x:#002F6C","Finnland","Schweden","Estland","Griechenland"],
["h:#006AA7;x:#FECC02","Schweden","Finnland","Dänemark","Island"],
["h:#fff;x:#0065BD,#EF303E","Färöer","Island","Norwegen","Finnland"],
[GR,"Griechenland","Uruguay","Finnland","Israel"],
[CU,"Kuba","Puerto Rico","Philippinen","Tschechien"],
[PR,"Puerto Rico","Kuba","Philippinen","Chile"],
["h:#fff,#D7141A;t:#11457E,150","Tschechien","Philippinen","Slowakei","Polen"],
["h:#0038A8,#CE1126;t:#fff,150;d:#FCD116,48,100,18","Philippinen","Tschechien","Kuba","Puerto Rico"],
["h:#000,#fff,#007A3D;t:#CE1126,130;s:#fff,42,100,12","Jordanien","Palästina","Sudan","Kuwait"],
["h:#000,#fff,#007A3D;t:#CE1126,130","Palästina","Jordanien","Sudan","Kuwait"],
["h:#D21034,#fff,#000;t:#007229,120","Sudan","Jordanien","Palästina","Jemen"],
["h:#EA2839,#1A206D,#FFD500,#00A551","Mauritius","Seychellen","Gabun","Bolivien"],
["h:#CE1126,#FCD116,#006B3F;s:#000,150,100,28","Ghana","Bolivien","Litauen","Kamerun"],
["v:#007A5E,#CE1126,#FCD116;s:#FCD116,150,100,26","Kamerun","Senegal","Mali","Guinea"],
["v:#14B53A,#FCD116,#CE1126","Mali","Guinea","Senegal","Kamerun"],
["v:#CE1126,#FCD116,#009460","Guinea","Mali","Senegal","Bolivien"],
["v:#00853F,#FDEF42,#E31B23;s:#00853F,150,100,24","Senegal","Mali","Kamerun","Guinea"],
["h:#fff,#D52B1E;r:#0039A6,0,0,100,100;s:#fff,50,50,24","Chile","Puerto Rico","Kuba","Tschechien"],
["h:#0057B7,#FFD700","Ukraine","Schweden","Kasachstan","Rumänien"],
["h:#FCD116,#E8112D;r:#008751,0,0,120,200","Benin","Guinea-Bissau","Mali","Bolivien"],
["h:#FC3D32,#007E3A;r:#fff,0,0,100,200","Madagaskar","Benin","Polen","Ungarn"],
["h:#E30A17;c:#fff,#E30A17,118,100,50,13;s:#fff,178,100,20","Türkei","Tunesien","Aserbaidschan","Pakistan"],
["h:#E70013;d:#fff,150,100,52;c:#E70013,#fff,155,100,38,10;s:#E70013,164,100,16","Tunesien","Türkei","Algerien","Marokko"],
["h:#DA251D;s:#FFFF00,150,100,52","Vietnam","China","Marokko","Kirgisistan"],
["h:#4189DD;s:#fff,150,100,48","Somalia","Vietnam","Mikronesien","Kosovo"]
];
const bio=[
["Wie viele Herzkammern hat ein Krokodil?","4","3","2","5"],
["Welches Blutgefäß ist eine Arterie und führt trotzdem sauerstoffarmes Blut?","Lungenarterie","Aorta","Halsschlagader","Pfortader"],
["Welcher Knochen ist der längste im menschlichen Körper?","Oberschenkelknochen","Schienbein","Oberarmknochen","Wadenbein"],
["Wo werden beim Erwachsenen die roten Blutkörperchen gebildet?","Im roten Knochenmark","In der Milz","In der Leber","In der Thymusdrüse"],
["Welche Blutgruppe kann rote Blutkörperchen aller Blutgruppen empfangen?","AB positiv","0 negativ","A positiv","B negativ"],
["In welchem Zellbestandteil findet die Fotosynthese statt?","Chloroplast","Mitochondrium","Vakuole","Zellkern"],
["Welche Base kommt in der RNA vor, aber nicht in der DNA?","Uracil","Thymin","Cytosin","Guanin"],
["Wie heißt die Zellteilung, bei der Keimzellen entstehen?","Meiose","Mitose","Osmose","Symbiose"],
["Welches Tier hat drei Herzen?","Krake","Hai","Schnecke","Seestern"],
["Welches Vitamin bildet der Körper mithilfe von Sonnenlicht?","Vitamin D","Vitamin C","Vitamin B12","Vitamin K"],
["Welche Krankheit entsteht durch starken Vitamin-C-Mangel?","Skorbut","Rachitis","Beriberi","Pellagra"],
["Welche Krankheit entsteht bei Kindern durch Vitamin-D-Mangel?","Rachitis","Skorbut","Beriberi","Pellagra"],
["Welches ist das größte innere Organ des Menschen?","Leber","Lunge","Gehirn","Magen"],
["Wie heißt die Kontaktstelle zwischen zwei Nervenzellen?","Synapse","Axon","Dendrit","Myelinscheide"],
["Welches Hormon steuert vor allem den Schlaf-wach-Rhythmus?","Melatonin","Adrenalin","Insulin","Oxytocin"],
["Wer gilt als Vater der Vererbungslehre?","Gregor Mendel","Charles Darwin","Louis Pasteur","Robert Koch"],
["Wer entdeckte 1882 den Erreger der Tuberkulose?","Robert Koch","Alexander Fleming","Louis Pasteur","Rudolf Virchow"],
["Welche Struktur besitzen Pflanzenzellen, Tierzellen aber nicht?","Zellwand","Zellmembran","Zellkern","Mitochondrien"],
["Welches dieser Tiere ist kein Insekt?","Zecke","Marienkäfer","Libelle","Wanze"],
["Wie heißen die Spaltöffnungen der Blätter, über die Gase ausgetauscht werden?","Stomata","Lentizellen","Plasmodesmen","Tracheiden"],
["In welchem Magenabschnitt landet das Futter der Kuh zuerst?","Pansen","Labmagen","Blättermagen","Zwölffingerdarm"],
["Welcher ist der größte Fisch der Welt?","Walhai","Blauwal","Riesenhai","Weißer Hai"],
["Welcher Blutfarbstoff färbt das Blut von Tintenfischen blau?","Hämocyanin","Hämoglobin","Myoglobin","Chlorophyll"],
["Welches Element sitzt im Zentrum des Hämoglobins?","Eisen","Kupfer","Magnesium","Zink"],
["Welches Element sitzt im Zentrum des Chlorophylls?","Magnesium","Eisen","Kupfer","Calcium"],
["Wie heißen die Bausteine der DNA aus Zucker, Phosphat und Base?","Nukleotide","Aminosäuren","Fettsäuren","Peptide"],
["Aus wie vielen Standard-Aminosäuren baut der Mensch seine Proteine?","20","4","12","64"],
["Welcher Gehirnteil ist vor allem für Gleichgewicht und Bewegungskoordination zuständig?","Kleinhirn","Großhirn","Hypophyse","Hippocampus"],
["Welche Hirnregion ist entscheidend, um neue Erinnerungen zu speichern?","Hippocampus","Kleinhirn","Stammhirn","Zirbeldrüse"],
["Wie heißen die Sinneszellen im Auge, die Farben wahrnehmen?","Zapfen","Stäbchen","Ganglien","Glaskörper"],
["Wodurch entsteht der blinde Fleck im Auge?","Dort verlässt der Sehnerv das Auge","Die Linse ist dort trüb","Die Iris verdeckt die Netzhaut","Die Hornhaut ist dort dicker"],
["Welches Tier ist mit dem Elefanten am nächsten verwandt?","Seekuh","Nashorn","Flusspferd","Tapir"],
["Welches heute lebende Tier ist mit den Walen am nächsten verwandt?","Flusspferd","Seehund","Seekuh","Otter"],
["Wie nennt man kugelförmige Bakterien?","Kokken","Bazillen","Spirillen","Vibrionen"],
["Welcher Erregertyp verursacht Malaria?","Ein Einzeller","Ein Virus","Ein Bakterium","Ein Pilz"],
["Welche Mücke überträgt Malaria?","Anopheles-Mücke","Tigermücke","Stechfliege","Kriebelmücke"],
["Welches Säugetier legt außer dem Schnabeltier noch Eier?","Ameisenigel","Koala","Wombat","Nacktmull"],
["Welches Säugetier lebt in einem Staat mit Königin, ähnlich wie Ameisen?","Nacktmull","Erdmännchen","Biber","Präriehund"],
["Wie heißt der größte Muskel des Menschen?","Großer Gesäßmuskel","Vierköpfiger Oberschenkelmuskel","Großer Brustmuskel","Breiter Rückenmuskel"],
["Welches Organ speichert die Gallenflüssigkeit?","Gallenblase","Leber","Bauchspeicheldrüse","Milz"],
["Wo wird die Galle gebildet?","Leber","Gallenblase","Milz","Magen"],
["Wie heißt die Fachbezeichnung für Pflanzenfresser?","Herbivoren","Karnivoren","Omnivoren","Destruenten"],
["Welche Pflanze gilt als die am schnellsten wachsende der Welt?","Bambus","Efeu","Hopfen","Eukalyptus"],
["Was speichern Pflanzen vor allem als Reservestoff in Kartoffelknollen?","Stärke","Zellulose","Glykogen","Fett"],
["Welchen Speicherstoff nutzen Tiere und Menschen in Leber und Muskeln?","Glykogen","Stärke","Zellulose","Chitin"],
["Woraus besteht der Panzer von Insekten hauptsächlich?","Chitin","Keratin","Kalk","Zellulose"],
["Woraus bestehen Haare und Fingernägel hauptsächlich?","Keratin","Chitin","Kollagen","Kalk"],
["Wie heißt das Gelenk, das Ober- und Unterschenkel verbindet?","Kniegelenk","Sprunggelenk","Hüftgelenk","Ellenbogengelenk"],
["Wie viele Halswirbel hat eine Giraffe?","7","12","19","24"],
["Welches Tier kann verlorene Gliedmaßen und sogar Teile des Herzens nachwachsen lassen?","Axolotl","Feuersalamander","Laubfrosch","Zauneidechse"],
["Wie heißt der Prozess, bei dem Hefe Zucker ohne Sauerstoff zu Alkohol abbaut?","Alkoholische Gärung","Fotosynthese","Zellatmung","Osmose"],
["Wie nennt man Lebewesen ohne echten Zellkern?","Prokaryoten","Eukaryoten","Protisten","Viren"],
["Welcher Teil des Ohres ist für den Gleichgewichtssinn zuständig?","Innenohr","Mittelohr","Ohrmuschel","Trommelfell"]
];
window.QUIZ_NEU=[
 {id:"flaggen",name:"Flaggen-Detektiv",art:"flagge",frage:"Welches Land hat diese Flagge?",fragen:flags},
 {id:"bio",name:"Biologie knifflig",art:"mc",fragen:bio}
];
})();
