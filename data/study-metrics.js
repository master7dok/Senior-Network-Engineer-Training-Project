// Derive the vendor cards from the published topic durations. Extra lab time is separate.
for(const v of window.LEARNING_HUB.vendors){
 let minutes=0
 for(const c of v.categories){
   const topics=c.subcategories.flatMap(s=>s.topics)
   for(const t of topics){
     const n=parseFloat(t.studyTime)
     minutes+=n*(/min/i.test(t.studyTime)?1:60)
   }
   if(!c.id.startsWith('practice-'))continue
   for(const lang of ['pl','uk']){
     const overlay=LEARNING_I18N[lang].vendors[v.id]
     const count=topics.filter(t=>overlay.topics[t.id]).length
     if(!count)continue
     const copy=overlay.categories[c.id]
     copy.summary=lang==='pl'
       ?'Tematy po polsku — '+count+' z '+topics.length+'. Polecenia i dane laboratoryjne pozostają w języku źródłowym.'
       :'Теми українською — '+count+' із '+topics.length+'. Команди й дані лабораторій збережено мовою оригіналу.'
     overlay.subcategories['incident-labs'].name=lang==='pl'?'Ćwiczenia praktyczne':'Практичні вправи'
   }
 }
 if(Number.isFinite(minutes)&&minutes>0)v.estimatedHours=Math.round(minutes/60)
}
