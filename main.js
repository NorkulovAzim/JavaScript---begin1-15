// begin - 1//

let a = Number(prompt("a tomonini kiriting (yuzani topish uchun): (begin - 1)"));
let b = Number(prompt("b tomonini kiriting (yuzani topish uchun): "));

let x = Number(prompt("a tomonini kiriting (perimetri topish uchun): "));
let y = Number(prompt("b tomonini kiriting (perimetri topish uchun): "));

alert("Yuzasi: " + (a * b));
alert("Perimetri: " + (2 * (x + y)));

document.writeln("Yuzasi: " + (a * b) + "<br>");
document.writeln("Perimetri: " + (2 * (x + y)) + "<br>");


// begin - 2//

let diametr = Number(prompt("Diametrini kiriting: (begin - 2)"));
let p = Number(3.14)
let l = Number(p * diametr);
let r = Number(diametr / 2);
let s = Number(p * r**2);

alert("L: " + l);
alert("r: " + r);
alert("S: " + s);

document.writeln("L: " + l + "<br>");
document.writeln("r: " + r + "<br>");
document.writeln("S: " + s  + "<br>");


// begin - 3//

let A_tomoni = Number (prompt("Kubning yon tomonini kiriting:  (begin - 3)"));
let Hajmi = Number (A_tomoni ** 3);
let Tola_sirti= Number(6 * A_tomoni**2);

alert("Hajmi: " + Hajmi);
alert("To'la sirti: " + Tola_sirti);

document.writeln("Hajmi: " + Hajmi + "<br>");
document.writeln("To'la sirti: " + Tola_sirti + "<br>");


// begin - 4//
let tomon_a = Number(prompt("Paralelepepidning a tomonini kiriting: (begin - 4)"));
let tomon_b = Number(prompt("Paralelepepidning b tomonini kiriting: "));
let tomon_c = Number(prompt("Paralelepepidning c tomonini kiriting: "));

let hajmi2 = Number(tomon_a**3);
let tola_sirti2 = Number((2 * (tomon_a * tomon_b + tomon_b * tomon_c  + tomon_a * tomon_c)));

alert(hajmi2);
alert(tola_sirti2);

document.writeln("Paralelepepidning hajmi: "+ hajmi2 + "<br>");
document.writeln("Paralelepepidning to'la sirti: " + tola_sirti2  + "<br>");


// begin - 5//
let son_a = Number(prompt("a sonini kiriting: (begin - 5)"));
let son_b = Number(prompt("b sonini kiriting: "));

let arifmetik = Number((son_a + son_b) / 2);

alert(arifmetik);
document.writeln(arifmetik  + "<br>");


// begin - 6//
let katet_a = Number(prompt("Katet a tomonini kiriting:  (begin - 6)"));
let katet_b = Number(prompt("Katet b tomonini kiriting: "));

let gipotenuza = Math.sqrt(katet_a ** 2 + katet_b ** 2);
let perimetri = katet_a + katet_b + gipotenuza;

alert("To'g'ri uchburchak gipotenuzasi: " + gipotenuza);
alert("To'g'ri uchburchak perimetri: " + perimetri);

document.writeln("To'g'ri uchburchak gipotenuzasi: " + gipotenuza + "<br>");
document.writeln("To'g'ri uchburchak perimetri: " + perimetri  + "<br>");


// begin - 7//
let radius1 = Number(prompt("Aylana radiusini kiriing: (r1) (begin - 7)"));
let radius2 = Number(prompt("Aylana radiusini kiriting: (r2)"));
let pi = Number(3.14);

if (radius1 > radius2) {
    let yuza1 = Number(pi * radius1 ** 2);
    let yuza2 = Number(pi * radius2 ** 2);
    let asosiy_yuza = Number(pi * (radius1 ** 2 - radius2 ** 2));

    alert("Yuza-1: " + yuza1);
    alert("Yuza-2: " + yuza2);
    alert("Asosiy yuza: " + asosiy_yuza);

    document.writeln("Yuza-1: " + yuza1 + "<br>");
    document.writeln("Yuza-2: " + yuza2 + "<br>");
    document.writeln("Asosiy yuza: " + asosiy_yuza + "<br>");
} else {
    alert("Radius-1 Radius-2 dan katta bo'lishi kerak");
}


//begin - 8//

let aylana_uzunligi = Number(prompt("Aylananing uzunligini (L) kiriting:  (begin - 8)"));
let pi1 = 3.14;

let aylana_radiusi = aylana_uzunligi / (2 * pi1);       
let aylana_yuzasi = pi1 * (aylana_radiusi ** 2);     

alert("Radius: " + aylana_radiusi);
alert("Yuzasi: " + aylana_yuzasi);

document.writeln("Radius: " + aylana_radiusi + "<br>");
document.writeln("Yuzasi: " + aylana_yuzasi  + "<br>");


//begin - 9//
let x1 = Number(prompt("x1 sonini kiriting:  (begin - 9)"));
let y1 = Number(prompt("y1 sonini kiriting: "));

let x2 = Number(prompt("x2 sonini kiriting: "));
let y2 = Number(prompt("y2 sonini kiriting: "));

let orasidagiUzunligi = Math.sqrt((x1 - x2)**2 + (y1 - y2)**2);

alert("Ikki nuqta orasidagi uzunlik: " + orasidagiUzunligi);
document.writeln("Ikki nuqta orasidagi uzunlik: " + orasidagiUzunligi + "<br>");


//begin - 10//
prompt("(begin - 10)")
let A = 10;
let B = 7;
let C = 11;

alert("Birinchi qiymatlari: ");
alert("A: " + A + ", " + "B: " + B + ", " + "C: " + C);
document.writeln("Birinchi qiymatlari: " );
document.writeln("A: " + A + ", " + "B: " + B + ", " + "C: " + C + "<br>");

A = B;
B = C;
C = A;

alert("O'zgargandagi qiymatlar:" );
alert("A: " + A + ", " + "B: " + B + ", " + "C: " + C);
document.writeln("O'zgargandagi qiymatlar: ");
document.writeln("A: " + A + ", " + "B: " + B + ", " + "C: " + C + "<br>");


// begin - 11//
let x_qiymati = Number(prompt("x-ni qiymatini kiriting:  (begin - 11)"));
let y_qiymati = Number(4 * (x_qiymati-3)**6 - 7 * (x_qiymati-3)**3 + 2);

alert("y ning qiymati: " + y_qiymati);
document.writeln("y ning qiymati: " + y_qiymati + "<br>");


//begin - 12//
let a_darajasini_aniqlovchi = Number(prompt("A sonini kiriting va darajaga oshiring:  (begin - 12)"));

let daraja3 = Number(a_darajasini_aniqlovchi**3);
let daraja6 = Number(a_darajasini_aniqlovchi**6);
let daraja9 = Number(a_darajasini_aniqlovchi**9);
let daraja15 = Number(a_darajasini_aniqlovchi**15);

alert("daraja 3 bo'lganda: " + daraja3);
alert("daraja 6 bo'lganda: " + daraja6);
alert("daraja 9 bo'lganda: " + daraja9);
alert("daraja 15 bo'lganda: " + daraja15);


document.writeln("daraja 3 bo'lganda: " + daraja3 + "<br>");
document.writeln("daraja 6 bo'lganda: " + daraja6 + "<br>");
document.writeln("daraja 9 bo'lganda: " + daraja9 + "<br>");
document.writeln("daraja 15 bo'lganda: " + daraja15 + "<br>");


//begin - 13//
let farengeyt = Number(prompt("Temperaturani Farengeyt (Tf) da kiriting:  (begin - 13)"));
let gradus_selsiy = Number((farengeyt - 32) * 5/9);

alert("Selsiy bo'yicha temperatura: " + gradus_selsiy + " °C");
document.writeln("Selsiy bo'yicha temperatura: " + gradus_selsiy + " °C" + "<br>");

//begin - 14//

let sum_chocolate = Number(prompt("Bizda shirinlik narxi:  (begin - 14)"));
let kg_chocolate = Number(prompt("Necha kilo shirinlik olasiz?"));

let customer_sum = sum_chocolate * kg_chocolate;

alert("Hop bo'ladi, sizdan " + customer_sum + " so'm bo'ldi");
document.writeln("Sizdan " + customer_sum + " so'm bo'ldi" + "<br>");


//begin - 15//
let kg_olma = Number(prompt("Neymar shuncha kg olma oldi:  (begin - 15)"));
let sum_olma = Number(prompt("Olmaning narxi shuncha edi: "));
let kg_olma2 = Number(prompt("Neymar yana olma olmoqchi bo'ldi: "));
let sum_olma2 = Number(prompt("Bu Olmaning narxi esa shuncha edi: "));

alert("Shunda Neymar birinchi savdosidan " + kg_olma * sum_olma + " so'mga tushdi");
alert("Keyin Neymar ikkinchi savdosidan " + kg_olma2 * sum_olma2 + " so'mga tushdi");

document.writeln("Shunda Neymar birinchi savdosidan " + kg_olma * sum_olma + " so'mga tushdi" + "<br>");
document.writeln("Keyin Neymar ikkinchi savdosidan " + kg_olma2 * sum_olma2 + " so'mga tushdi" + "<br>");