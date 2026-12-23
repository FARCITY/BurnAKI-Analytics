function cohort(rows){
  unique(rows,'case_id');
  return rows.map(r=>{
    const a=num(r.age,0,120),area=num(r.tbsa_pct,0,100);
    const death=num(r.death_28d,0,1),hour=r.rrt_hour===''?null:num(r.rrt_hour,0,672);
    check(Number.isInteger(death),'death_28d 只能为 0 或 1');
    return {id:r.case_id,age:a,area,hour,death,cr:[0,1,2,3,7].map(d=>{
      const s=r['scr_d'+d];return s===''?null:num(s);
    })};
  });
}
function trajectory(a){
  const times=[0,1,2,3,7];
  const values=times.map((d,i)=>a.map(r=>r.cr[i]).filter(v=>v!==null));
  const ys=values.map(med);
  const top=Math.max(1,Math.ceil(Math.max(...ys)/50)*50);
  let lines='';
  for(let j=0;j<=4;j++){
    const y=210-45*j;
    lines+='<path d="M52 '+y+'H495" stroke="#dce5e9"/><text x="43" y="'+(y+4)+'" text-anchor="end">'+Number((top*j/4).toFixed(1))+'</text>';
  }
  let last=null;
  times.forEach((d,i)=>{
    const x=65+59*d,y=210-180*ys[i]/top;
    if(ys[i]!==null){
      if(last)lines+='<path d="M'+last+' L'+x+' '+y+'" stroke="var(--tone)" stroke-width="3"/>';
      lines+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="var(--tone)"/><text x="'+x+'" y="'+(y-11)+'" text-anchor="middle">'+Number(ys[i].toFixed(1))+'</text>';
      last=x+' '+y;
    }else last=null;
    lines+='<text x="'+x+'" y="233" text-anchor="middle">D'+d+'</text><text x="'+x+'" y="250" text-anchor="middle">n='+values[i].length+'</text>';
  });
  return '<svg role="img" aria-label="各日血肌酐中位数及有效例数" viewBox="0 0 520 260" fill="#405767" font-size="13">'+lines+'</svg>';
}
function render(rows){
  const min=+ $('area').value,limit=+ $('cut').value;
  const a=cohort(rows).filter(r=>r.area>=min);
  check(a.length,'筛选后没有病例，请调低面积下限');
  const group=r=>r.hour===null?'未记录启动':r.hour<=limit?'≤ '+limit+' h':'> '+limit+' h';
  const groups=['≤ '+limit+' h','> '+limit+' h','未记录启动'].map(label=>{
    const b=a.filter(r=>group(r)===label),n=count(b,r=>r.death);
    return [label,b.length,med(b.map(r=>r.age))??'—',n,percent(n,b.length)];
  });
  return {html:cards([['入组病例',a.length],['记录 RRT 启动',count(a,r=>r.hour!==null)],['28 天死亡比例',percent(count(a,r=>r.death),a.length)]])+
    '<div class="pair">'+panel('血肌酐中位数 · μmol/L',trajectory(a)+'<small>以入组日为 D0。各日按非缺失值计算，样本组成可能变化。</small>')+
    panel('首次 RRT 时间分布 · 例',bars(groups.map(g=>g.slice(0,2)))+
    '<p class="sub">时间从入组起算，分界点仅用于探索。按后续治疗分组存在时间偏倚和混杂，组间差异不能解释为疗效。</p>')+'</div>'+
    panel('28 天结局概览',table(['启动时间','人数','年龄中位数','死亡人数','死亡比例'],groups))+
    panel('入组明细',table(['研究编号','年龄','TBSA %','启动时间 / h','D0 肌酐','28 天死亡'],a.map(r=>[r.id,r.age,r.area,r.hour??'—',r.cr[0]??'—',r.death]))),
    rows:rows.filter(r=>+r.tbsa_pct>=min).map((r,i)=>({...r,rrt_group:group(a[i])}))};
}

