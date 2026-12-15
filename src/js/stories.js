// Story data lives in data/stories.json (loaded with fetch)
const CAT={fairy:{e:'🧚',en:'Fairy Tales',km:'រឿងនិទាន',zh:'童话'},animals:{e:'🐾',en:'Animals',km:'សត្វ',zh:'动物'},adventure:{e:'🧭',en:'Adventure',km:'ដំណើរផ្សងព្រេង',zh:'冒险'},learning:{e:'🎓',en:'Learning',km:'ការរៀនសូត្រ',zh:'学习'},bedtime:{e:'🌙',en:'Bedtime',km:'មុនចូលដំណេក',zh:'睡前故事'}};
let ST=[];
async function loadStories(){
  const r=await fetch('data/stories.json');
  if(!r.ok)throw new Error('stories.json '+r.status);
  ST=await r.json();
}
