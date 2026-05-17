export const meals = {
  preworkout: [
    { name:'Kwark + banaan', kcal:210, protein:22 },
    { name:'Rijstwafels + pindakaas', kcal:230, protein:8 },
    { name:'Proteïneshake + appel', kcal:200, protein:25 },
    { name:'3 hardgekookte eieren', kcal:210, protein:18 },
  ],
  dinner: [
    { name:'Kip + rijst + broccoli', kcal:680, protein:52, recipe:'200g kip, 120g rijst, 200g broccoli, knoflook + paprikapoeder' },
    { name:'Griekse bowl', kcal:710, protein:50, recipe:'200g gehakt, 80g bulgur, feta, komkommer, tomaat' },
    { name:'Pasta tonijn', kcal:680, protein:52, recipe:'100g volkoren pasta, 2 blikken tonijn, passata, spinazie' },
    { name:'Roerei + zoete aardappel', kcal:550, protein:38, recipe:'4 eieren, 1 zoete aardappel, spinazie, paprika' },
    { name:'Zalm + quinoa', kcal:620, protein:48, recipe:'150g zalm, 100g quinoa, courgette, citroen' },
  ],
  lunch_tips: [
    'Broodje kip naturel — geen saus, extra sla',
    'Salade met gegrilde kip + hardgekookt ei',
    'AH Proteine pasta salade',
    'Sushi — 2-3 rollen, geen sauzen',
    'Soep + brood + hardgekookt ei erbij',
  ],
}

export function getMealsForDay(dayIndex) {
  const pw = meals.preworkout[dayIndex % meals.preworkout.length]
  const dinner = meals.dinner[dayIndex % meals.dinner.length]
  const lunch = meals.lunch_tips[dayIndex % meals.lunch_tips.length]
  const totalKcal = pw.kcal + dinner.kcal + 450 // estimated lunch
  const totalProtein = pw.protein + dinner.protein + 20
  return { preworkout: pw, dinner, lunch, totalKcal, totalProtein }
}
