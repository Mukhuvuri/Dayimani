// DAYIMANI LMS - FULL SCRIPT FIXED v2 - Editable Period/Break Times + Friday Standalone + Login Bounce Fixed + No Header on Login - Image Upload in Noticeboard + Share to FB & WhatsApp + Login + Admin Top Right + All Borders + Grade 8-9 ALL 9 HSS=1 + Phone 10 ID 13 + Edit Promote Archive
let currentTimetableGrade = 'All Grades';
let currentTimetableClass = 'All Classes';
let CLASSES = ["8A","8B","9A","9B","10A","10B","11A","11B","12A","12B","12C"];
let ALL_SUBJECTS = ["CAT","Maths","Natural Sciences","English FAL","Xitsonga HL","Creative Arts","Technology","Life Sciences","Physical Sciences","Geography","History","Agricultural Sciences","Accounting","LO","Economic Management Sciences","Tourism","HSS(History)","HSS(Geography)"];
let SUBJECTS_BY_PHASE = {
  "GET Phase - Grade 8-9": ["Maths","English FAL","Xitsonga HL","Natural Sciences","Technology","Creative Arts","Economic Management Sciences","HSS(History)","HSS(Geography)","LO"],
  "FET Phase - Grade 10-12": ["CAT","Maths","English FAL","Xitsonga HL","Life Sciences","Physical Sciences","Geography","History","Agricultural Sciences","Accounting","LO","Tourism"]
};
let SUBJECTS = ["All Subjects"].concat(ALL_SUBJECTS);
let learners = JSON.parse(localStorage.getItem('dayimani_learners') || '[]');
let teachers = JSON.parse(localStorage.getItem('dayimani_teachers') || '[]');
let notices = JSON.parse(localStorage.getItem('dayimani_notices') || '[]');
let assessments = JSON.parse(localStorage.getItem('dayimani_assessments') || '[]');
let timetables = JSON.parse(localStorage.getItem('dayimani_timetables') || '[]');
let resources = JSON.parse(localStorage.getItem('dayimani_resources') || '[]');
let attendanceRecords = JSON.parse(localStorage.getItem('dayimani_attendance') || '{}');
let teacherAttendanceRecords = JSON.parse(localStorage.getItem('dayimani_t_attendance') || '{}');
let adminSettings = JSON.parse(localStorage.getItem('dayimani_admin') || '{"user":"admin","pass":"admin123","school":"Dayimani High School","facebook":"https://www.facebook.com/profile.php?id=61597942442070","whatsapp":""}');
let loggedInUser = localStorage.getItem('dayimani_loggedin') || sessionStorage.getItem('dayimani_loggedin') || '';
let periodTimes = JSON.parse(localStorage.getItem('dayimani_period_times') || '{"main":{"Period 1":["07:30","08:30"],"Period 2":["08:30","09:30"],"BREAK 1":["09:30","10:00"],"Period 3":["10:00","11:00"],"Period 4":["11:00","12:00"],"BREAK 2":["12:00","12:30"],"Period 5":["12:30","13:30"],"Period 6":["13:30","14:30"]},"friday":{"Period 1":["07:30","08:15"],"Period 2":["08:15","09:00"],"BREAK 1":["09:00","09:30"],"Period 3":["09:30","10:15"],"Period 4":["10:15","11:00"],"BREAK 2":["11:00","11:30"],"Period 5":["11:30","12:15"],"Period 6":["12:15","13:00"]}}');
function ttTime(group,row){let t=(periodTimes[group]||{})[row];return t?t[0]+' - '+t[1]:'';}
function savePeriodTimes(){let rows=["Period 1","Period 2","BREAK 1","Period 3","Period 4","BREAK 2","Period 5","Period 6"];for(let g of ['main','friday']){for(let r of rows){let a=document.getElementById('time_'+g+'_'+r.replace(/ /g,'_')+'_start');let b=document.getElementById('time_'+g+'_'+r.replace(/ /g,'_')+'_end');if(a&&b){periodTimes[g][r]=[a.value,b.value];}}}localStorage.setItem('dayimani_period_times',JSON.stringify(periodTimes));alert('Period & Break Times Saved!');showSection('timetable');}
function periodTimeInputs(group,title){let rows=["Period 1","Period 2","BREAK 1","Period 3","Period 4","BREAK 2","Period 5","Period 6"];let h='<div style="background:white;padding:12px;border-radius:12px;margin:10px 0;"><h3>'+title+'</h3>';for(let r of rows){let id=r.replace(/ /g,'_');let t=periodTimes[group][r]||['',''];h+='<p><b>'+r+':</b> <input type="time" id="time_'+group+'_'+id+'_start" value="'+t[0]+'"> to <input type="time" id="time_'+group+'_'+id+'_end" value="'+t[1]+'"></p>';}return h+'</div>';}
function timetableTable(days,group,title,color){let rows=["Period 1","Period 2","BREAK 1","Period 3","Period 4","BREAK 2","Period 5","Period 6"];let h='<h3 style="background:'+color+';color:white;padding:10px;border-radius:8px;">'+title+'</h3><div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;border:2px solid #000;background:white;text-align:center;font-size:13px;"><tr style="background:'+color+';color:white;"><th style="padding:8px;border:1px solid #000;">Period / Time</th>';for(let d of days){h+='<th style="padding:8px;border:1px solid #000;">'+d+'</th>';}h+='</tr>';for(let r of rows){if(r.indexOf('BREAK')===0){h+='<tr style="background:#FFECB3;"><td style="padding:12px;font-weight:bold;border:1px solid #000;">'+r+'<br><small>'+ttTime(group,r)+'</small></td><td colspan="'+days.length+'" style="padding:12px;font-weight:bold;border:1px solid #000;">BREAK TIME<br><small>'+ttTime(group,r)+'</small></td></tr>';}else{h+='<tr><td style="padding:8px;font-weight:bold;background:#FFF3E0;border:1px solid #000;">'+r+'<br><small>'+ttTime(group,r)+'</small></td>';for(let d of days){let found=null;for(let t of timetables){let gm=(currentTimetableGrade==="All Grades"||t.grade===currentTimetableGrade);let cm=(currentTimetableClass==="All Classes"||(t.className||t.class||'')===currentTimetableClass);if(t.day===d&&t.period===r&&gm&&cm){found=t;break;}}h+=found?'<td style="padding:8px;border:1px solid #000;"><b>'+found.subject+'</b><br><small>'+found.grade+' '+(found.className||'')+'</small><br><small>'+found.teacher+'</small></td>':'<td style="padding:8px;color:#ccc;border:1px solid #000;">-</td>';}h+='</tr>';}}return h+'</table></div><br>';}
function ensureHeader(){
  if(document.getElementById('topHeader')){ return; }
  let header=document.createElement('div');
  header.id='topHeader';
  header.style.cssText='display:none;justify-content:space-between;align-items:center;background:#333;color:white;padding:12px 15px;border-radius:12px;';
  header.innerHTML='<div><b style="font-size:18px;">🏫 <span id="schoolNameTitle">'+adminSettings.school+'</span></b><br><small>Learning Management System</small></div><div id="headerButtons" style="display:none;"><span id="loggedUserLabel" style="margin-right:8px;font-size:13px;">👤 admin</span><button onclick="showSection(\'admin\')" style="background:#FF9800;color:white;border:none;padding:8px 12px;border-radius:20px;">⚙️ Admin Settings</button><button onclick="doLogout()" style="background:#D32F2F;color:white;border:none;padding:8px 12px;border-radius:20px;margin-left:5px;">🚪 Logout</button></div><div id="headerLoginLabel"><span style="font-size:13px;">🔐 Please Login</span></div>';
  document.body.insertBefore(header, document.body.firstChild);
  let loginBox=document.createElement('div');
  loginBox.id='loginBox';
  loginBox.style.cssText='background:white;padding:20px;border-radius:15px;max-width:400px;margin:20px auto;text-align:center;box-shadow:0 2px 8px #ccc;';
  loginBox.innerHTML='<div style="font-size:50px;">🔐</div><h2>Login</h2><input id="loginUser" placeholder="Username" style="width:100%;padding:12px;margin:5px 0;"><br><input id="loginPass" type="password" placeholder="Password" style="width:100%;padding:12px;margin:5px 0;"><br><button onclick="doLogin()" style="background:#388E3C;color:white;border:none;padding:12px 30px;border-radius:20px;width:100%;">Login</button><p id="loginError" style="color:red;display:none;">❌ Wrong username or password!</p><p style="color:#999;font-size:12px;">Welcome to Dayimani High School</p>';
  let dash=document.getElementById('dashboard');
  if(dash){ document.body.insertBefore(loginBox, dash); } else { document.body.appendChild(loginBox); }
  let br=document.createElement('br'); document.body.insertBefore(br, loginBox);
}
function checkLogin(){
  ensureHeader();
  loggedInUser = localStorage.getItem('dayimani_loggedin') || loggedInUser || '';
  let hdr=document.getElementById('topHeader'); if(hdr){ hdr.style.display=loggedInUser?'flex':'none'; }
  let dash=document.getElementById('dashboard');
  let loginBox=document.getElementById('loginBox');
    let hb=document.getElementById('headerButtons');
  let hl=document.getElementById('headerLoginLabel');
  let title=document.getElementById('schoolNameTitle');
  if(title){ title.innerText=adminSettings.school; }
  if(loggedInUser){
    if(loginBox){ loginBox.style.display='none'; }
    if(dash){ dash.style.display='grid'; }
    if(hb){ hb.style.display='block'; }
    if(hl){ hl.style.display='none'; }
    let lbl=document.getElementById('loggedUserLabel'); if(lbl){ lbl.innerText='👤 '+loggedInUser; }
  } else {
    if(loginBox){ loginBox.style.display='block'; }
    if(dash){ dash.style.display='none'; }
    let pg=document.getElementById('page'); if(pg){ pg.style.display='none'; }
    if(hb){ hb.style.display='none'; }
    if(hl){ hl.style.display='block'; }
  }
}
function doLogout(){
  if(!confirm('Logout?')){ return; }
  loggedInUser=''; localStorage.removeItem('dayimani_loggedin'); sessionStorage.removeItem('dayimani_loggedin');
  document.getElementById('page').style.display='none';
  checkLogin();
  window.scrollTo(0,0);
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',checkLogin);}else{checkLogin();}
window.addEventListener('load', function(){ checkLogin(); });
function saveAll(){
  localStorage.setItem('dayimani_learners', JSON.stringify(learners));
  localStorage.setItem('dayimani_teachers', JSON.stringify(teachers));
  localStorage.setItem('dayimani_notices', JSON.stringify(notices));
  localStorage.setItem('dayimani_assessments', JSON.stringify(assessments));
  localStorage.setItem('dayimani_timetables', JSON.stringify(timetables));
  localStorage.setItem('dayimani_resources', JSON.stringify(resources));
  localStorage.setItem('dayimani_attendance', JSON.stringify(attendanceRecords));
  localStorage.setItem('dayimani_t_attendance', JSON.stringify(teacherAttendanceRecords));
}
function backBtn(){ return '<button onclick="goHome()" style="background:#ff4500;color:white;border:none;padding:10px 20px;border-radius:20px;margin-bottom:15px;">Back to Home</button>'; }
function goHome(){ document.getElementById('page').style.display='none'; if(!loggedInUser){ checkLogin(); return; } document.getElementById('dashboard').style.display='grid'; }
function setTimetableGrade(val){ currentTimetableGrade = val; showSection('timetable'); }
function setTimetableClass(val){ currentTimetableClass = val; showSection('timetable'); }
function getLearnerClass(l){ return l.className || l.class || l.grade; }
function getLearnerSubjects(l){ return l.subjects || []; }
function getTeacherClasses(ss){
  if(ss.classes && ss.classes.length>0){ return ss.classes.join(', '); }
  if(ss.className){ return ss.className; }
  return 'All Classes';
}
function getPhaseForGrade(grade){
  if(grade==="Grade 8"||grade==="Grade 9"){ return "GET Phase - Grade 8-9"; }
  return "FET Phase - Grade 10-12";
}
function getSubjectsForGrade(grade){
  return SUBJECTS_BY_PHASE[getPhaseForGrade(grade)] || ALL_SUBJECTS;
}
function getClassesForGrade(grade){
  if(grade==="Grade 8"){ return ["8A","8B"]; }
  if(grade==="Grade 9"){ return ["9A","9B"]; }
  if(grade==="Grade 10"){ return ["10A","10B"]; }
  if(grade==="Grade 11"){ return ["11A","11B"]; }
  if(grade==="Grade 12"){ return ["12A","12B","12C"]; }
  return CLASSES;
}
function classOptions(selected){
  let h='';
  for(let c of CLASSES){ h+='<option '+(c===selected?'selected':'')+'>'+c+'</option>'; }
  return h;
}
function classOptionsForGrade(grade, selected){
  let h='';
  for(let c of getClassesForGrade(grade)){ h+='<option '+(c===selected?'selected':'')+'>'+c+'</option>'; }
  return h;
}
function subjectOptions(selected){
  let h='<option '+(selected==='All Subjects'?'selected':'')+'>All Subjects</option>';
  for(let ph in SUBJECTS_BY_PHASE){
    h+='<optgroup label="'+ph+'">';
    for(let s of SUBJECTS_BY_PHASE[ph]){ h+='<option '+(s===selected?'selected':'')+'>'+s+'</option>'; }
    h+='</optgroup>';
  }
  return h;
}
function subjectDropdownForGrade(id, grade, onchange){
  let list = getSubjectsForGrade(grade);
  let ph = getPhaseForGrade(grade);
  let h='<select id="'+id+'" '+(onchange?'onchange="'+onchange+'"':'')+' style="width:100%;padding:10px;margin:5px 0;"><option value="">-- Select Subject - '+ph+' --</option>';
  h+='<optgroup label="'+ph+'">';
  for(let s of list){ h+='<option>'+s+'</option>'; }
  h+='</optgroup></select>';
  return h;
}
function learnerSubjectCheckboxes(grade){
  let ph = getPhaseForGrade(grade);
  if(grade==="Grade 8"||grade==="Grade 9"){
    let all9=["Maths","English FAL","Xitsonga HL","Natural Sciences","Technology","Creative Arts","Economic Management Sciences","LO","HSS(History)","HSS(Geography)"];
    let h='<p style="color:#388E3C;font-weight:bold;">'+grade+': All 9 subjects compulsory, added automatically.</p>';
    for(let s of all9){ h+='<input type="checkbox" class="lSub" value="'+s+'" checked style="display:none;">'; }
    return h;
  }
  let list = getSubjectsForGrade(grade);
  let h='<h4 style="background:#E3F2FD;padding:8px;border-radius:8px;margin:10px 0 5px 0;">'+ph+' ONLY - '+grade+' - Choose up to 9</h4>';
  for(let s of list){ h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="lSub" value="'+s+'" onchange="checkSubjectLimit(this)"> '+s+'</label>'; }
  return h;
}
function onLearnerGradeChange(){
  let g=document.getElementById('lGrade').value;
  let box=document.getElementById('lSubjectsBox');
  if(box){ box.innerHTML=learnerSubjectCheckboxes(g); }
  let lbl=document.getElementById('subCount');
  if(lbl){
    if(g==="Grade 8"||g==="Grade 9"){ lbl.innerText='9 / 9 subjects - ALL COMPULSORY (HSS = 1 subject)'; }
    else { lbl.innerText='0 / 9 subjects selected'; }
  }
  let classSel=document.getElementById('lClass');
  if(classSel){
    let list=getClassesForGrade(g);
    let h='';
    for(let c of list){ h+='<option>'+c+'</option>'; }
    classSel.innerHTML=h;
    classSel.value=list[0];
  }
}
function onTeacherGradeChange(i){
  let g=document.getElementById('tGrade_'+i).value;
  let sel=document.getElementById('tSub_'+i);
  if(sel){
    let old=sel.value;
    let list=getSubjectsForGrade(g);
    let ph=getPhaseForGrade(g);
    let h='<option value="">-- Select Subject - '+ph+' --</option><optgroup label="'+ph+'">';
    for(let s of list){ h+='<option '+(s===old?'selected':'')+'>'+s+'</option>'; }
    h+='</optgroup>';
    sel.innerHTML=h;
    if(list.indexOf(old)===-1){ sel.value=''; }
  }
  let classBox=document.getElementById('tClassBox_'+i);
  if(classBox){
    let list=getClassesForGrade(g);
    let h='Classes for '+g+' (tick 1 or more):<br>';
    for(let c of list){ h+='<label style="display:inline-block;padding:4px 8px;"><input type="checkbox" class="tClassChk_'+i+'" value="'+c+'"> '+c+'</label>'; }
    classBox.innerHTML=h;
  }
  updateTeacherCount();
}
function onTimetableGradeChange(){
  let g=document.getElementById('ttGrade').value;
  let sel=document.getElementById('ttSubject');
  if(sel){
    let old=sel.value;
    let list=getSubjectsForGrade(g);
    let ph=getPhaseForGrade(g);
    let h='<option value="">-- Select Subject - '+ph+' --</option><optgroup label="'+ph+'">';
    for(let s of list){ h+='<option '+(s===old?'selected':'')+'>'+s+'</option>'; }
    h+='</optgroup>';
    sel.innerHTML=h;
    if(list.indexOf(old)===-1){ sel.value=''; }
  }
  let classSel=document.getElementById('ttClass');
    if(classSel){
    let list=getClassesForGrade(g);
    let h='';
    for(let c of list){ h+='<option>'+c+'</option>'; }
    classSel.innerHTML=h;
  }
}
function onAssessmentGradeChange(){
  let g=document.getElementById('aGrade').value;
  let sel=document.getElementById('aSubject');
  if(sel && g){
    let old=sel.value;
    let list=getSubjectsForGrade(g);
    let ph=getPhaseForGrade(g);
    let h='<option value="">-- Select Subject - '+ph+' --</option><optgroup label="'+ph+'">';
    for(let s of list){ h+='<option '+(s===old?'selected':'')+'>'+s+'</option>'; }
    h+='</optgroup>';
    sel.innerHTML=h;
    if(list.indexOf(old)===-1){ sel.value=''; }
  }
  let classSel=document.getElementById('aClass');
  if(classSel){
    let list=getClassesForGrade(g);
    let h='<option>All Classes</option>';
    for(let c of list){ h+='<option>'+c+'</option>'; }
    classSel.innerHTML=h;
  }
}
function onResourceGradeChange(){
  let g=document.getElementById('rGrade').value;
  let sel=document.getElementById('rSubject');
  if(sel && g){
    let list=getSubjectsForGrade(g);
    let ph=getPhaseForGrade(g);
    let h='<option value="">-- Select Subject - '+ph+' --</option><optgroup label="'+ph+'">';
    for(let s of list){ h+='<option>'+s+'</option>'; }
    h+='</optgroup>';
    sel.innerHTML=h;
  }
}
function countLearnerSubjects(){
  let boxes=document.querySelectorAll('.lSub:checked');
  let count=0; let hasHSSHist=false; let hasHSSGeo=false;
  for(let b of boxes){
    if(b.value==="HSS(History)"){ hasHSSHist=true; }
    else if(b.value==="HSS(Geography)"){ hasHSSGeo=true; }
    else { count++; }
  }
  if(hasHSSHist||hasHSSGeo){ count+=1; }
  return count;
}
function checkSubjectLimit(el){
  let count=countLearnerSubjects();
  if(count > 9){ el.checked = false; alert('Max 9 subjects only! HSS History + HSS Geography = 1 Subject.'); return; }
  let lbl=document.getElementById('subCount');
  if(lbl){ lbl.innerText = count + ' / 9 subjects selected (HSS = 1)'; }
}
function getSelectedSubjects(){
  let arr=[]; let seen={};
  let boxes=document.querySelectorAll('.lSub:checked');
  for(let b of boxes){ if(!seen[b.value]){ seen[b.value]=true; arr.push(b.value); } }
  let g=document.getElementById('lGrade') ? document.getElementById('lGrade').value : '';
  if((g==="Grade 8"||g==="Grade 9") && arr.length===0){
    arr=["Maths","English FAL","Xitsonga HL","Natural Sciences","Technology","Creative Arts","Economic Management Sciences","LO","HSS(History)","HSS(Geography)"];
  }
  return arr;
}
function updateTeacherCount(){
  let count=0;
  for(let i=1;i<=5;i++){
    let v=document.getElementById('tSub_'+i);
    if(v && v.value!==""){ count++; }
  }
  let lbl=document.getElementById('tSubCount');
  if(lbl){ lbl.innerText=count+' / 5 filled'; }
}
function getTeacherSubjects(){
  let arr=[];
  for(let i=1;i<=5;i++){
    let s=document.getElementById('tSub_'+i);
    let g=document.getElementById('tGrade_'+i);
    if(s && s.value!==""){
      let classes=[];
      let boxes=document.querySelectorAll('.tClassChk_'+i+':checked');
      for(let b of boxes){ classes.push(b.value); }
      if(classes.length===0){ classes=['All Classes']; }
      arr.push({subject:s.value, grade:g?g.value:'Grade 8', className:classes.join(', '), classes:classes, phase:getPhaseForGrade(g?g.value:'Grade 8')});
    }
  }
  return arr;
}
function showSection(name){
  if(!loggedInUser && name!=='admin'){ checkLogin(); if(!loggedInUser){ return; } }
  document.getElementById('dashboard').style.display='none';
  let page=document.getElementById('page');
  page.style.display='block';
  window.scrollTo(0,0);
  if(name==='learners'||name==='profiles'){
    let html=backBtn()+'<h2>All Learners</h2><button onclick="printAllLearners()" style="background:#000;color:white;border:none;padding:10px 20px;border-radius:20px;">Print All Learners</button><br><br>';
    html+='<div style="background:#F3E5F5;padding:15px;border-radius:12px;"><h3>Add New Learner</h3>';
    html+='<input id="lName" placeholder="Name" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<input id="lSurname" placeholder="Surname" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<select id="lGrade" onchange="onLearnerGradeChange()" style="width:100%;padding:10px;"><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select><br><br>';
    html+='<select id="lClass" style="width:100%;padding:10px;">'+classOptionsForGrade('Grade 8','8A')+'</select><br><br>';
    html+='<select id="lGender" style="width:100%;padding:10px;"><option>Male</option><option>Female</option></select><br><br>';
    html+='<input id="lParent" placeholder="Parent Phone - 10 digits only e.g. 0821234567" maxlength="10" inputmode="numeric" oninput="this.value=this.value.replace(/[^0-9]/g,\'\').slice(0,10)" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<input id="lId" placeholder="ID / Learner Number - 13 digits only" maxlength="13" inputmode="numeric" oninput="this.value=this.value.replace(/[^0-9]/g,\'\').slice(0,13)" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<h3>Subjects Doing - <span id="subCount"></span></h3>';
    html+='<div id="lSubjectsBox" style="background:white;padding:10px;border-radius:10px;text-align:left;">'+learnerSubjectCheckboxes('Grade 8')+'</div><br>';
    html+='<button onclick="addLearner()" style="background:#7B1FA2;color:white;border:none;padding:12px 25px;border-radius:20px;">Save Learner</button></div><hr>';
    for(let c of CLASSES){
      let list=learners.filter(function(l){return getLearnerClass(l)===c && (l.status||'Active')==='Active';});
      html+='<h3 style="background:#7B1FA2;color:white;padding:8px;border-radius:8px;">Class '+c+' ('+list.length+' Active)</h3>';
      html+='<button onclick="printLearnersByClass(\''+c+'\')" style="background:#333;color:white;border:none;padding:8px 15px;border-radius:20px;margin-bottom:10px;">Print Class '+c+'</button> <button onclick="promoteClass(\''+c+'\')" style="background:#388E3C;color:white;border:none;padding:8px 15px;border-radius:20px;margin-bottom:10px;">Promote Whole Class '+c+' → Next Grade</button>';
      if(list.length===0){html+='<p>No active learners yet.</p>';}
      for(let l of list){
        let idx=learners.indexOf(l);
        let subs = getLearnerSubjects(l).join(', ') || 'No subjects';
        html+='<div style="background:white;padding:12px;margin:8px 0;border-radius:12px;"><b>'+l.surname+' '+l.name+'</b> - '+l.grade+' - Class '+getLearnerClass(l)+'<br><small>Subjects: '+subs+'</small><br><small>Parent: '+(l.parent||'-')+' | ID: '+(l.id||'-')+' | Status: '+(l.status||'Active')+'</small><br><button onclick="editLearner('+idx+')" style="background:#1976D2;color:white;border:none;padding:6px 15px;border-radius:15px;">Edit</button> <button onclick="promoteLearner('+idx+')" style="background:#388E3C;color:white;border:none;padding:6px 15px;border-radius:15px;">Next Grade →</button> <button onclick="setLearnerStatus('+idx+',\'Transferred\')" style="background:#F57C00;color:white;border:none;padding:6px 15px;border-radius:15px;">Transfer</button> <button onclick="setLearnerStatus('+idx+',\'Dropped Out\')" style="background:#D32F2F;color:white;border:none;padding:6px 15px;border-radius:15px;">Drop Out</button> <button onclick="setLearnerStatus('+idx+',\'Archived\')" style="background:#666;color:white;border:none;padding:6px 15px;border-radius:15px;">Archive</button> <button onclick="printSingleLearner('+idx+')">Print</button> <button onclick="deleteLearner('+idx+')">Delete</button></div>';
      }
    }
    let archived=learners.filter(function(l){return (l.status||'Active')!=='Active';});
    html+='<hr><h2 style="background:#666;color:white;padding:10px;border-radius:8px;">📦 Archived Learners - Transferred / Dropped Out / Graduated / Archived ('+archived.length+')</h2>';
    if(archived.length===0){html+='<p>No archived learners yet.</p>';}
        for(let l of archived){
      let idx=learners.indexOf(l);
      html+='<div style="background:#EEEEEE;padding:12px;margin:8px 0;border-radius:12px;"><b>'+l.surname+' '+l.name+'</b> - '+l.grade+' - Class '+getLearnerClass(l)+' - <b style="color:red;">'+l.status+'</b>'+(l.statusNote?'<br><small>Note: '+l.statusNote+'</small>':'')+'<br><small>Parent: '+(l.parent||'-')+' | ID: '+(l.id||'-')+'</small><br><button onclick="restoreLearner('+idx+')" style="background:#388E3C;color:white;border:none;padding:6px 15px;border-radius:15px;">Restore to Active</button> <button onclick="printSingleLearner('+idx+')">Print</button> <button onclick="deleteLearner('+idx+')">Delete Permanently</button></div>';
    }
    html+='<hr><h3>Print Per Grade</h3>';
    for(let gg of ["Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"]){ html+='<button onclick="printLearnersByGrade(\''+gg+'\')" style="background:#000;color:white;border:none;padding:8px 15px;border-radius:20px;margin:3px;">Print '+gg+'</button>'; }
    page.innerHTML=html;
  }
  else if(name==='attendance'){
    let html=backBtn()+'<h2>Learner Attendance</h2>';
    html+='<p>Date: <input type="date" id="attDate" value="'+new Date().toISOString().split('T')[0]+'"></p>';
    html+='<p>Grade: <select id="attGrade" onchange="filterAttendance()"><option>All Grades</option><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select></p>';
    html+='<p>Class: <select id="attClass" onchange="filterAttendance()"><option>All Classes</option>'+classOptions('')+'</select></p>';
    html+='<p>Subject: <select id="attSubject" onchange="filterAttendance()">'+subjectOptions('All Subjects')+'</select></p>';
    html+='<div id="attList"></div>';
    html+='<br><button onclick="saveAttendance()" style="background:#388E3C;color:white;border:none;padding:12px 25px;border-radius:20px;">Save Attendance</button> <button onclick="printAttendance()" style="background:#000;color:white;border:none;padding:12px 25px;border-radius:20px;">Print Attendance - Subject / Grade / Class</button>';
    page.innerHTML=html;
    filterAttendance();
  }
    else if(name==='tprofiles'){
    let html=backBtn()+'<h2>Teachers Profiles</h2>';
    html+='<div style="background:#E3F2FD;padding:15px;border-radius:12px;"><h3>Add Teacher</h3>';
    html+='<input id="tName" placeholder="Teacher Name" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<input id="tPhone" placeholder="Teacher Phone - 10 digits only e.g. 0821234567" maxlength="10" inputmode="numeric" oninput="this.value=this.value.replace(/[^0-9]/g,\'\').slice(0,10)" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<h3>Subjects Teaching (Max 5) - <span id="tSubCount">0 / 5 filled</span></h3>';
    html+='<p style="font-size:13px;color:#555;">Pick Grade FIRST, then Subject + Class change automatically to that Grade Phase!</p>';
    html+='<div style="background:white;padding:10px;border-radius:10px;">';
    for(let i=1;i<=5;i++){
      html+='<div style="padding:8px;border-bottom:1px solid #eee;"><b>Subject '+i+' '+(i===1?'(Required)':'(Optional)')+'</b><br>';
      html+='Grade: <select id="tGrade_'+i+'" onchange="onTeacherGradeChange('+i+')" style="padding:8px;"><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select><br>';
      html+=subjectDropdownForGrade('tSub_'+i, 'Grade 8', 'updateTeacherCount()');
      html+='<div id="tClassBox_'+i+'">Classes for Grade 8 (tick 1 or more):<br>';
      for(let c of getClassesForGrade('Grade 8')){ html+='<label style="display:inline-block;padding:4px 8px;"><input type="checkbox" class="tClassChk_'+i+'" value="'+c+'"> '+c+'</label>'; }
      html+='</div></div>';
    }
    html+='</div><br>';
    html+='<button onclick="addTeacher()" style="background:#1976D2;color:white;border:none;padding:12px 25px;border-radius:20px;">Save Teacher</button></div><hr>';
    if(teachers.length===0){html+='<p>No teachers yet.</p>';}
    for(let i=0;i<teachers.length;i++){
      let t=teachers[i];
      let subs='';
      if(t.subjects && t.subjects.length>0){ for(let ss of t.subjects){ subs+=ss.subject+' - '+ss.grade+' - '+getTeacherClasses(ss)+' <small>('+ (ss.phase||getPhaseForGrade(ss.grade)) +')</small><br>'; } }
      else { subs=(t.subject||'-')+' - '+(t.grade||''); }
      html+='<div style="background:white;padding:12px;margin:8px 0;border-radius:12px;"><b>'+t.name+'</b><br><small>Phone: '+(t.phone||'-')+'</small><br><b>Subjects:</b><br>'+subs+'<br><button onclick="deleteTeacher('+i+')">Delete</button></div>';
    }
    page.innerHTML=html;
  }
  else if(name==='tattendance'){
    let today = new Date().toISOString().split('T')[0];
    let html=backBtn()+'<h2>Teacher Attendance</h2>';
    html+='<p>Date: <input type="date" id="tAttDate" value="'+today+'" onchange="showSection(\'tattendance\')"></p>';
    if(teachers.length===0){html+='<p>No teachers yet. Add teachers first.</p>';}
    else {
      html+='<p style="color:#666;">Mark Present / Absent / Late for EACH teacher, then press Save!</p>';
      for(let i=0;i<teachers.length;i++){
        let t=teachers[i];
        let subs='';
        if(t.subjects && t.subjects.length>0){ subs=t.subjects.map(function(x){return x.subject+' '+x.grade+' '+getTeacherClasses(x);}).join(', '); }
        else { subs=(t.subject||''); }
        html+='<div style="background:white;padding:10px;margin:5px 0;border-radius:10px;"><b>'+t.name+'</b><br><small>'+subs+'</small><br>';
        html+='<select id="tAttStatus_'+i+'" data-idx="'+i+'" style="padding:8px;margin-top:5px;">';
        html+='<option>Present</option><option>Absent</option><option>Late</option>';
        html+='</select> <span id="tAttShow_'+i+'" style="font-weight:bold;color:green;"> - Present</span></div>';
      }
      html+='<br><button onclick="saveTeacherAttendance()" style="background:#388E3C;color:white;border:none;padding:12px 25px;border-radius:20px;">Save Teacher Attendance</button> <button onclick="printTeacherAttendance()" style="background:#000;color:white;border:none;padding:12px 25px;border-radius:20px;">Print Teacher Attendance</button>';
    }
    page.innerHTML=html;
    let d=document.getElementById('tAttDate').value;
    for(let i=0;i<teachers.length;i++){
      let key=d+'|teacher|'+i;
      let saved=teacherAttendanceRecords[key];
      if(saved){
        let el=document.getElementById('tAttStatus_'+i);
        let show=document.getElementById('tAttShow_'+i);
        if(el){ el.value=saved; }
        if(show){ show.innerText=' - '+saved; show.style.color=saved==='Present'?'green':saved==='Absent'?'red':'orange'; }
      }
      let el2=document.getElementById('tAttStatus_'+i);
      if(el2){
        el2.onchange=(function(ii, el){
          return function(){
            let show=document.getElementById('tAttShow_'+ii);
            show.innerText=' - '+el.value;
            show.style.color=el.value==='Present'?'green':el.value==='Absent'?'red':'orange';
          };
        })(i, el2);
      }
    }
  }
    else if(name==='timetable'){
    let html=backBtn()+'<h2>Weekly Timetable</h2>';
    html+='<p><b>Filter by Grade:</b> <select onchange="setTimetableGrade(this.value)" style="padding:10px;">';
    for(let g of ["All Grades","Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"]){ html+='<option '+(g===currentTimetableGrade?'selected':'')+'>'+g+'</option>'; }
    html+='</select> <b>Class:</b> <select onchange="setTimetableClass(this.value)" style="padding:10px;"><option '+(currentTimetableClass==='All Classes'?'selected':'')+'>All Classes</option>'+classOptions(currentTimetableClass)+'</select></p>';
    html+='<div style="background:#E8F5E9;padding:15px;border-radius:12px;"><h3>⏰ Set Period & Break Times</h3><p>Enter start and end time for each period and break. Friday has its OWN separate times.</p>';
    html+=periodTimeInputs('main','📅 Monday - Thursday Times');
        html+=periodTimeInputs('friday','📅 Friday Times - Standalone');
    html+='<button onclick="savePeriodTimes()" style="background:#388E3C;color:white;border:none;padding:12px 25px;border-radius:20px;">Save All Times</button></div><br>';
    html+='<div style="background:#FFF3E0;padding:15px;border-radius:12px;"><h3>Add Timetable Entry</h3>';
    html+='<select id="ttDay" style="width:100%;padding:10px;"><option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option></select><br><br>';
    html+='<select id="ttGrade" onchange="onTimetableGradeChange()" style="width:100%;padding:10px;"><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select><br><br>';
    html+='<select id="ttClass" style="width:100%;padding:10px;">'+classOptionsForGrade('Grade 8','8A')+'</select><br><br>';
    html+='<select id="ttPeriod" style="width:100%;padding:10px;"><option>Period 1</option><option>Period 2</option><option>Period 3</option><option>Period 4</option><option>Period 5</option><option>Period 6</option></select><br><br>';
    html+='<label><b>Subject Dropdown - ONLY for that Grade Phase:</b></label><br>'+subjectDropdownForGrade('ttSubject','Grade 8','');
    html+='<input id="ttTeacher" placeholder="Teacher" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<button onclick="addTimetable()" style="background:#F57C00;color:white;border:none;padding:12px 25px;border-radius:20px;">Save To Table</button></div><hr>';
    html+='<button onclick="printTimetable()" style="background:#000;color:white;border:none;padding:10px 20px;border-radius:20px;">Print Weekly Timetable + Friday - '+currentTimetableGrade+' - '+currentTimetableClass+'</button><br><br>';
    html+='<h3>Showing: '+currentTimetableGrade+' - '+currentTimetableClass+'</h3>';
    html+=timetableTable(["Monday","Tuesday","Wednesday","Thursday"],'main','📅 MAIN TIMETABLE - Monday to Thursday','#F57C00');
    html+=timetableTable(["Friday"],'friday','📅 FRIDAY TIMETABLE - Standalone','#6A1B9A');
    if(timetables.length>0){ html+='<h3>All Entries (to delete)</h3>'; for(let i=0;i<timetables.length;i++){ html+='<div style="background:white;padding:8px;margin:5px 0;border-radius:8px;">'+timetables[i].day+' - '+timetables[i].period+' - '+timetables[i].subject+' ('+timetables[i].grade+' '+(timetables[i].className||'')+') <button onclick="deleteTimetable('+i+')">Delete</button></div>'; } }
    page.innerHTML=html;
  }
    else if(name==='assessment'){
    let html=backBtn()+'<h2>Assessment & Invigilation</h2>';
    html+='<div style="background:#FFEBEE;padding:15px;border-radius:12px;"><h3>Add Assessment</h3>';
    html+='<label><b>Date:</b></label><br><input type="date" id="aDate" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<label><b>Time:</b></label><br><input type="time" id="aTime" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<label><b>Session:</b></label><br><select id="aSession" style="width:100%;padding:10px;"><option>Session 1</option><option>Session 2</option><option>Session 3</option></select><br><br>';
    html+='<label><b>Subject Dropdown:</b></label><br>'+subjectDropdownForGrade('aSubject','Grade 8','');
    html+='<label><b>Grade Dropdown:</b></label><br><select id="aGrade" onchange="onAssessmentGradeChange()" style="width:100%;padding:10px;"><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select><br><br>';
    html+='<label><b>Class:</b></label><br><select id="aClass" style="width:100%;padding:10px;"><option>All Classes</option>'+classOptionsForGrade('Grade 8','')+'</select><br><br>';
    html+='<label><b>Venue:</b></label><br><input id="aVenue" placeholder="Venue e.g. Hall" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<label><b>Invigilator:</b></label><br><input id="aInvigilator" placeholder="Invigilator Teacher Name" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<button onclick="addAssessment()" style="background:#D32F2F;color:white;border:none;padding:12px 25px;border-radius:20px;">Save</button></div><hr>';
    html+='<p><b>Print Per Grade:</b> <select id="printAssGrade" style="padding:10px;"><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select> <b>Class:</b> <select id="printAssClass" style="padding:10px;"><option>All Classes</option>'+classOptions('')+'</select> <button onclick="printAssessmentsByGrade(document.getElementById(\'printAssGrade\').value, document.getElementById(\'printAssClass\').value)" style="background:#000;color:white;border:none;padding:10px 20px;border-radius:20px;">Print Assessment Timetable</button> <button onclick="printInvigilationByGrade(document.getElementById(\'printAssGrade\').value, document.getElementById(\'printAssClass\').value)" style="background:#1976D2;color:white;border:none;padding:10px 20px;border-radius:20px;">Print Invigilation Timetable</button></p>';
    if(assessments.length===0){html+='<p>No assessments yet.</p>';}
    else{
      let sorted=[].concat(assessments).sort(function(a,b){ return (a.date+' '+(a.time||'')).localeCompare(b.date+' '+(b.time||'')); });
      html+='<h3 style="background:#D32F2F;color:white;padding:10px;border-radius:8px;">ASSESSMENT TIMETABLE</h3>';
      html+='<div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;border:2px solid #000;background:white;font-size:13px;text-align:center;"><tr style="background:#D32F2F;color:white;"><th style="padding:8px;border:1px solid #000;">Date</th><th style="padding:8px;border:1px solid #000;">Subject</th><th style="padding:8px;border:1px solid #000;">Grade</th><th style="padding:8px;border:1px solid #000;">Action</th></tr>';
      for(let i=0;i<sorted.length;i++){
        let a=sorted[i]; let realIdx=assessments.indexOf(a);
        html+='<tr><td style="padding:8px;border:1px solid #000;">'+a.date+'</td><td style="padding:8px;border:1px solid #000;"><b>'+a.subject+'</b></td><td style="padding:8px;border:1px solid #000;">'+a.grade+'</td><td style="padding:8px;border:1px solid #000;"><button onclick="deleteAssessment('+realIdx+')">Delete</button></td></tr>';
      }
      html+='</table></div><br>';
      html+='<h3 style="background:#1976D2;color:white;padding:10px;border-radius:8px;">INVIGILATION TIMETABLE</h3>';
      html+='<div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;border:2px solid #000;background:white;font-size:13px;text-align:center;"><tr style="background:#1976D2;color:white;"><th style="padding:8px;border:1px solid #000;">Date</th><th style="padding:8px;border:1px solid #000;">Time</th><th style="padding:8px;border:1px solid #000;">Session</th><th style="padding:8px;border:1px solid #000;">Subject</th><th style="padding:8px;border:1px solid #000;">Class</th><th style="padding:8px;border:1px solid #000;">Venue</th><th style="padding:8px;border:1px solid #000;">Invigilator</th><th style="padding:8px;border:1px solid #000;">Action</th></tr>';
      for(let i=0;i<sorted.length;i++){
        let a=sorted[i]; let realIdx=assessments.indexOf(a);
        html+='<tr><td style="padding:8px;border:1px solid #000;">'+a.date+'</td><td style="padding:8px;border:1px solid #000;"><b>'+(a.time||'-')+'</b></td><td style="padding:8px;border:1px solid #000;">'+(a.session||'Session 1')+'</td><td style="padding:8px;border:1px solid #000;"><b>'+a.subject+'</b></td><td style="padding:8px;border:1px solid #000;">'+(a.className||'')+'</td><td style="padding:8px;border:1px solid #000;">'+(a.venue||'-')+'</td><td style="padding:8px;border:1px solid #000;">'+(a.invigilator||'-')+'</td><td style="padding:8px;border:1px solid #000;"><button onclick="deleteAssessment('+realIdx+')">Delete</button></td></tr>';
      }
      html+='</table></div>';
    }
        page.innerHTML=html;
  }
  else if(name==='admin'){
    let html=backBtn()+'<h2>⚙️ Admin Settings</h2>';
    html+='<div style="background:#FFF3E0;padding:15px;border-radius:12px;"><h3>School & Login Settings</h3>';
    html+='<label><b>School Name:</b></label><br><input id="setSchool" value="'+adminSettings.school+'" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<label><b>Username:</b></label><br><input id="setUser" value="'+adminSettings.user+'" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<label><b>New Password:</b></label><br><input id="setPass" type="password" placeholder="Type new password (leave empty to keep old)" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<label><b>Confirm New Password:</b></label><br><input id="setPass2" type="password" placeholder="Confirm new password" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<label><b>📘 School Facebook Page Link:</b></label><br><input id="setFacebook" value="'+(adminSettings.facebook||'')+'" placeholder="e.g. https://facebook.com/dayimanisecondary" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<label><b>💚 School WhatsApp Group / Channel Link:</b></label><br><input id="setWhatsapp" value="'+(adminSettings.whatsapp||'')+'" placeholder="e.g. https://chat.whatsapp.com/xxxx OR 0821234567" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<button onclick="saveAdminSettings()" style="background:#FF9800;color:white;border:none;padding:12px 25px;border-radius:20px;">Save Settings</button></div><hr>';
    html+='<div style="background:#FFEBEE;padding:15px;border-radius:12px;"><h3>Data</h3>';
    html+='<p>Learners: '+learners.length+' | Teachers: '+teachers.length+' | Assessments: '+assessments.length+' | Notices: '+notices.length+' | Resources: '+resources.length+'</p>';
    html+='<button onclick="exportData()" style="background:#1976D2;color:white;border:none;padding:10px 20px;border-radius:20px;">📥 Backup / Download Data</button> ';
    html+='<button onclick="clearAllData()" style="background:#D32F2F;color:white;border:none;padding:10px 20px;border-radius:20px;">🗑️ Clear ALL Data</button></div>';
    page.innerHTML=html;
  }
    else if(name==='notices'){
    let fbLink=adminSettings.facebook||'';
    let waLink=adminSettings.whatsapp||'';
    let html=backBtn()+'<h2>📢 Noticeboard</h2><p style="color:#666;">Announcements For All Learners</p>';
    html+='<div style="background:white;padding:12px;border-radius:12px;margin-bottom:10px;text-align:center;">';
    if(fbLink){ html+='<a href="'+fbLink+'" target="_blank" style="display:inline-block;background:#1877F2;color:white;text-decoration:none;padding:10px 20px;border-radius:20px;margin:3px;">📘 Follow us on Facebook</a>'; }
    if(waLink){ let waHref=waLink.indexOf('http')===0?waLink:'https://wa.me/'+waLink.replace(/[^0-9]/g,''); html+='<a href="'+waHref+'" target="_blank" style="display:inline-block;background:#25D366;color:white;text-decoration:none;padding:10px 20px;border-radius:20px;margin:3px;">💚 Join us on WhatsApp</a>'; }
    if(!fbLink && !waLink){ html+='<p style="color:#999;font-size:13px;">Add your Facebook + WhatsApp links in ⚙️ Admin Settings to show Follow buttons here!</p>'; }
    html+='</div>';
    html+='<div style="background:#EDE7F6;padding:15px;border-radius:12px;"><h3>Post Announcement</h3>';
    html+='<input id="nTitle" placeholder="Title e.g. School Closed Tomorrow" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<textarea id="nText" placeholder="Message - Type announcement here..." style="width:100%;padding:10px;height:100px;"></textarea><br>';
    html+='<label><b>📸 Add Photo / Image (optional):</b></label><br><input type="file" id="nImage" accept="image/*" onchange="previewNoticeImage(this)" style="margin:5px 0;"><br><img id="nImagePreview" style="display:none;max-width:100%;max-height:200px;border-radius:10px;margin:5px 0;border:2px solid #512DA8;"><br>';
    html+='<button onclick="addNotice()" style="background:#512DA8;color:white;border:none;padding:12px 25px;border-radius:20px;">Post Announcement</button></div><hr>';
    if(notices.length===0){html+='<p>No announcements yet.</p>';}
    for(let i=0;i<notices.length;i++){let imgHtml=notices[i].image?'<br><img src="'+notices[i].image+'" style="max-width:100%;max-height:300px;border-radius:10px;border:2px solid #000;cursor:pointer;" onclick="window.open(this.src,\'_blank\')"><br><small>Click image to view full</small><br>':'';html+='<div style="background:#FFF3E0;padding:15px;margin:10px 0;border-radius:12px;"><b>📢 '+notices[i].title+'</b><p>'+notices[i].text+'</p>'+imgHtml+'<br><button onclick="shareNoticeWhatsApp('+i+')" style="background:#25D366;color:white;border:none;padding:8px 15px;border-radius:20px;">💚 Share on WhatsApp</button> <button onclick="shareNoticeFacebook('+i+')" style="background:#1877F2;color:white;border:none;padding:8px 15px;border-radius:20px;">📘 Post to Facebook</button> <button onclick="deleteNotice('+i+')">Delete</button></div>';}
    page.innerHTML=html;
  }
  else if(name==='resources'){
    let html=backBtn()+'<h2>📚 Resources</h2><p style="color:#666;">Study Notes, Past Papers, PDF / Word / Video - For Learners to Download / Study</p>';
    html+='<div style="background:#E0F2F1;padding:15px;border-radius:12px;"><h3>Upload Study Material</h3>';
    html+='<input id="rTitle" placeholder="Title e.g. Maths Grade 12 - Trigonometry Notes" style="width:100%;padding:10px;margin:5px 0;"><br>';
    html+='<label><b>Grade:</b></label><br><select id="rGrade" onchange="onResourceGradeChange()" style="width:100%;padding:10px;"><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select><br><br>';
    html+='<label><b>Subject:</b></label><br>'+subjectDropdownForGrade('rSubject','Grade 8','')+'<br>';
    html+='<label><b>Choose File (PDF / Word / PowerPoint / Video / Image):</b></label><br><input type="file" id="rFile"><br><br>';
    html+='<button onclick="addResource()" style="background:#009688;color:white;border:none;padding:12px 25px;border-radius:20px;">Save Resource</button></div><hr>';
    if(resources.length===0){html+='<p>No resources yet. Upload study notes, past papers, etc.</p>';}
    for(let i=0;i<resources.length;i++){html+='<div style="background:white;padding:12px;margin:8px 0;border-radius:12px;"><b>📚 '+resources[i].title+'</b><br>'+resources[i].grade+' | '+(resources[i].subject||'')+' | File: '+resources[i].file+'<br><button onclick="deleteResource('+i+')">Delete</button></div>';}
    page.innerHTML=html;
  }
}
function filterAttendance(){
  let sel=document.getElementById('attGrade').value;
  let cls=document.getElementById('attClass').value;
  let subj=document.getElementById('attSubject').value;
  let date=document.getElementById('attDate').value || new Date().toISOString().split('T')[0];
  let div=document.getElementById('attList');
  let list=learners.filter(function(l){
    let gm = (sel==='All Grades' || l.grade===sel);
    let cm = (cls==='All Classes' || getLearnerClass(l)===cls);
    let sm = (subj==='All Subjects' || getLearnerSubjects(l).indexOf(subj)!==-1);
    return gm && cm && sm;
  });
  if(list.length===0){div.innerHTML='<p>No learners in '+sel+' - '+cls+' doing '+subj+' yet.</p>';return;}
  let h='<p><b>Showing:</b> '+sel+' - '+cls+' - Subject: '+subj+' ('+list.length+' learners) - Date: '+date+'</p>';
  h+='<p style="color:#666;">Tick Present / Absent / Late for EACH learner, then press Save Attendance!</p>';
  for(let i=0;i<list.length;i++){
    let l=list[i];
    let idx=learners.indexOf(l);
    let key = date+'|'+subj+'|'+idx;
    let saved = attendanceRecords[key] || 'Present';
    h+='<div style="background:white;padding:10px;margin:5px 0;border-radius:10px;"><b>'+l.surname+' '+l.name+'</b> - '+l.grade+' '+getLearnerClass(l)+' - '+subj+'<br>';
        h+='<select id="attStatus_'+i+'" data-idx="'+idx+'" style="padding:8px;margin-top:5px;">';
    h+='<option '+(saved==='Present'?'selected':'')+'>Present</option>';
    h+='<option '+(saved==='Absent'?'selected':'')+'>Absent</option>';
    h+='<option '+(saved==='Late'?'selected':'')+'>Late</option>';
    h+='</select> <span id="attShow_'+i+'" style="font-weight:bold;color:'+(saved==='Present'?'green':saved==='Absent'?'red':'orange')+'"> - '+saved+'</span></div>';
  }
  div.innerHTML=h;
  for(let i=0;i<list.length;i++){
    let selEl=document.getElementById('attStatus_'+i);
    if(selEl){
      selEl.onchange=(function(ii, el){
        return function(){
          let show=document.getElementById('attShow_'+ii);
          show.innerText=' - '+el.value;
          show.style.color = el.value==='Present'?'green':el.value==='Absent'?'red':'orange';
        };
      })(i, selEl);
    }
  }
}
function saveAttendance(){
  let date=document.getElementById('attDate').value || new Date().toISOString().split('T')[0];
  let subj=document.getElementById('attSubject').value;
  let count=0; let i=0;
  while(document.getElementById('attStatus_'+i)){
    let el=document.getElementById('attStatus_'+i);
    let idx=el.getAttribute('data-idx');
    let key=date+'|'+subj+'|'+idx;
    attendanceRecords[key]=el.value;
    count++; i++;
  }
  localStorage.setItem('dayimani_attendance', JSON.stringify(attendanceRecords));
  alert('Attendance Saved! '+count+' learners marked for '+subj+' on '+date);
}
function saveTeacherAttendance(){
  let date=document.getElementById('tAttDate').value || new Date().toISOString().split('T')[0];
  let count=0; let i=0;
  while(document.getElementById('tAttStatus_'+i)){
    let el=document.getElementById('tAttStatus_'+i);
    let idx=el.getAttribute('data-idx');
    let key=date+'|teacher|'+idx;
    teacherAttendanceRecords[key]=el.value;
    count++; i++;
  }
  localStorage.setItem('dayimani_t_attendance', JSON.stringify(teacherAttendanceRecords));
  alert('Teacher Attendance Saved! '+count+' teachers marked for '+date);
}
function addLearner(){
  let n=document.getElementById('lName').value.trim();
  let s=document.getElementById('lSurname').value.trim();
  if(!n||!s){alert('Type Name and Surname');return;}
  let parent=document.getElementById('lParent').value.trim();
  let idNum=document.getElementById('lId').value.trim();
  if(parent!=="" && !/^[0-9]{10}$/.test(parent)){alert('Parent Phone must be EXACTLY 10 digits! You typed '+parent.length+' digits. Example: 0821234567');return;}
  if(idNum!=="" && !/^[0-9]{13}$/.test(idNum)){alert('ID / Learner Number must be EXACTLY 13 digits! You typed '+idNum.length+' digits.');return;}
  let subs=getSelectedSubjects();
  if(subs.length===0){alert('Select at least 1 subject');return;}
  if(countLearnerSubjects()>9){alert('Max 9 subjects - HSS counts as 1');return;}
  learners.push({name:n,surname:s,grade:document.getElementById('lGrade').value,className:document.getElementById('lClass').value,subjects:subs,gender:document.getElementById('lGender').value,parent:parent,id:idNum,status:'Active'});
  saveAll();alert('Learner Saved!');showSection('learners');
}
function editLearner(idx){
  let l=learners[idx];
  document.getElementById('dashboard').style.display='none';
  let page=document.getElementById('page');
  page.style.display='block';
  window.scrollTo(0,0);
  let grade=l.grade;
  let subs=getLearnerSubjects(l);
  let h=backBtn()+'<h2>Edit Learner - '+l.surname+' '+l.name+'</h2>';
  h+='<div style="background:#FFF3E0;padding:15px;border-radius:12px;">';
  h+='<input id="eName" value="'+l.name+'" placeholder="Name" style="width:100%;padding:10px;margin:5px 0;"><br>';
  h+='<input id="eSurname" value="'+l.surname+'" placeholder="Surname" style="width:100%;padding:10px;margin:5px 0;"><br>';
  h+='<label><b>Grade:</b></label><br><select id="eGrade" onchange="onEditLearnerGradeChange()" style="width:100%;padding:10px;"><option '+(grade==='Grade 8'?'selected':'')+'>Grade 8</option><option '+(grade==='Grade 9'?'selected':'')+'>Grade 9</option><option '+(grade==='Grade 10'?'selected':'')+'>Grade 10</option><option '+(grade==='Grade 11'?'selected':'')+'>Grade 11</option><option '+(grade==='Grade 12'?'selected':'')+'>Grade 12</option></select><br><br>';
  h+='<label><b>Class:</b></label><br><select id="eClass" style="width:100%;padding:10px;">';
  for(let c of getClassesForGrade(grade)){ h+='<option '+(c===getLearnerClass(l)?'selected':'')+'>'+c+'</option>'; }
  h+='</select><br><br>';
  h+='<label><b>Gender:</b></label><br><select id="eGender" style="width:100%;padding:10px;"><option '+(l.gender==='Male'?'selected':'')+'>Male</option><option '+(l.gender==='Female'?'selected':'')+'>Female</option></select><br><br>';
  h+='<input id="eParent" value="'+(l.parent||'')+'" placeholder="Parent Phone - 10 digits" maxlength="10" inputmode="numeric" oninput="this.value=this.value.replace(/[^0-9]/g,\'\').slice(0,10)" style="width:100%;padding:10px;margin:5px 0;"><br>';
  h+='<input id="eId" value="'+(l.id||'')+'" placeholder="ID - 13 digits" maxlength="13" inputmode="numeric" oninput="this.value=this.value.replace(/[^0-9]/g,\'\').slice(0,13)" style="width:100%;padding:10px;margin:5px 0;"><br>';
  if(grade==="Grade 8"||grade==="Grade 9"){
    h+='<h3>Subjects - 9 / 9 ALL COMPULSORY (HSS = 1)</h3>';
    h+='<div id="eSubjectsBox" style="background:white;padding:10px;border-radius:10px;text-align:left;">';
    h+='<p style="color:#388E3C;font-weight:bold;">Grade 8-9: All learners take ALL 9. HSS History + HSS Geography = 1 Subject.</p>';
    let all9=["Maths","English FAL","Xitsonga HL","Natural Sciences","Technology","Creative Arts","Economic Management Sciences","LO"];
    for(let s of all9){ h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="eSub" value="'+s+'" checked disabled> '+s+' ✅</label>'; }
    h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="eSub" value="HSS(History)" checked disabled> HSS (History) ✅</label>';
    h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="eSub" value="HSS(Geography)" checked disabled> HSS (Geography) ✅</label>';
    h+='</div><br>';
    h+='<span id="eSubCount" style="display:none;">9</span>';
  } else {
    let list=getSubjectsForGrade(grade);
    let ph=getPhaseForGrade(grade);
    h+='<h3>Subjects (Max 9) - <span id="eSubCount">'+subs.length+' / 9 subjects selected</span></h3>';
    h+='<div id="eSubjectsBox" style="background:white;padding:10px;border-radius:10px;text-align:left;">';
    h+='<h4 style="background:#E3F2FD;padding:8px;border-radius:8px;">'+ph+' ONLY - '+grade+'</h4>';
    for(let s of list){ let checked=subs.indexOf(s)!==-1?'checked':''; h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="eSub" value="'+s+'" '+checked+' onchange="checkEditSubjectLimit(this)"> '+s+'</label>'; }
    h+='</div><br>';
  }
  h+='<button onclick="updateLearner('+idx+')" style="background:#388E3C;color:white;border:none;padding:12px 25px;border-radius:20px;">Save Changes</button> <button onclick="showSection(\'learners\')" style="background:#666;color:white;border:none;padding:12px 25px;border-radius:20px;">Cancel</button></div>';
  page.innerHTML=h;
}
function onEditLearnerGradeChange(){
  let g=document.getElementById('eGrade').value;
  let box=document.getElementById('eSubjectsBox');
  if(g==="Grade 8"||g==="Grade 9"){
    if(box){
      let h='<p style="color:#388E3C;font-weight:bold;">Grade 8-9: All learners take ALL 9. HSS History + HSS Geography = 1 Subject.</p>';
      let all9=["Maths","English FAL","Xitsonga HL","Natural Sciences","Technology","Creative Arts","Economic Management Sciences","LO"];
      for(let s of all9){ h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="eSub" value="'+s+'" checked disabled> '+s+' ✅</label>'; }
            h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="eSub" value="HSS(History)" checked disabled> HSS (History) ✅</label>';
      h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="eSub" value="HSS(Geography)" checked disabled> HSS (Geography) ✅</label>';
      box.innerHTML=h;
    }
    let cnt=document.getElementById('eSubCount'); if(cnt){ cnt.innerText='9'; }
  } else {
    if(box){
      let list=getSubjectsForGrade(g);
      let ph=getPhaseForGrade(g);
      let h='<h4 style="background:#E3F2FD;padding:8px;border-radius:8px;">'+ph+' ONLY - '+g+'</h4>';
      for(let s of list){ h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="eSub" value="'+s+'" onchange="checkEditSubjectLimit(this)"> '+s+'</label>'; }
      box.innerHTML=h;
    }
    let cnt=document.getElementById('eSubCount'); if(cnt){ cnt.innerText='0 / 9 subjects selected'; }
  }
  let classSel=document.getElementById('eClass');
  if(classSel){
    let list=getClassesForGrade(g);
    let h='';
    for(let c of list){ h+='<option>'+c+'</option>'; }
    classSel.innerHTML=h;
  }
}
function checkEditSubjectLimit(el){
  let checked=document.querySelectorAll('.eSub:checked');
  if(checked.length>9){ el.checked=false; alert('Max 9 subjects only!'); return; }
  let cnt=document.getElementById('eSubCount'); if(cnt){ cnt.innerText=document.querySelectorAll('.eSub:checked').length+' / 9 subjects selected'; }
}
function updateLearner(idx){
  let n=document.getElementById('eName').value.trim();
  let s=document.getElementById('eSurname').value.trim();
  if(!n||!s){alert('Type Name and Surname');return;}
  let parent=document.getElementById('eParent').value.trim();
  let idNum=document.getElementById('eId').value.trim();
  if(parent!=="" && !/^[0-9]{10}$/.test(parent)){alert('Parent Phone must be EXACTLY 10 digits!');return;}
  if(idNum!=="" && !/^[0-9]{13}$/.test(idNum)){alert('ID must be EXACTLY 13 digits!');return;}
  let newGrade=document.getElementById('eGrade').value;
  let subs=[];
  if(newGrade==="Grade 8"||newGrade==="Grade 9"){
    subs=["Maths","English FAL","Xitsonga HL","Natural Sciences","Technology","Creative Arts","Economic Management Sciences","LO","HSS(History)","HSS(Geography)"];
  } else {
    let seen={};
    let boxes=document.querySelectorAll('.eSub:checked');
    for(let b of boxes){ if(!seen[b.value]){ seen[b.value]=true; subs.push(b.value); } }
  }
  if(subs.length===0){alert('Select at least 1 subject');return;}
  learners[idx]={name:n,surname:s,grade:newGrade,className:document.getElementById('eClass').value,subjects:subs,gender:document.getElementById('eGender').value,parent:parent,id:idNum,status:learners[idx].status||'Active',statusNote:learners[idx].statusNote||''};
  saveAll();alert('Learner Updated!');showSection('learners');
}
function promoteLearner(idx){
  let l=learners[idx];
  let order=["Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"];
  let pos=order.indexOf(l.grade);
  if(pos===-1){alert('Unknown grade');return;}
  if(pos===4){
    if(!confirm(l.surname+' '+l.name+' is in Grade 12. Move to Graduated + ARCHIVED?')){return;}
    l.status='Archived - Graduated'; saveAll(); alert(l.surname+' '+l.name+' moved to ARCHIVE as Graduated!'); showSection('learners'); return;
  }
  let nextGrade=order[pos+1];
  let nextClasses=getClassesForGrade(nextGrade);
  let newClass=nextClasses[0];
  let oldClass=getLearnerClass(l);
  let suffix=oldClass.slice(-1);
  for(let c of nextClasses){ if(c.slice(-1)===suffix){ newClass=c; } }
  if(!confirm('Move '+l.surname+' '+l.name+' from '+l.grade+' '+oldClass+' → '+nextGrade+' '+newClass+' ?')){return;}
  l.grade=nextGrade; l.className=newClass;
  if(nextGrade==="Grade 8"||nextGrade==="Grade 9"){ l.subjects=["Maths","English FAL","Xitsonga HL","Natural Sciences","Technology","Creative Arts","Economic Management Sciences","LO","HSS(History)","HSS(Geography)"]; }
  else { l.subjects=[]; }
  saveAll(); alert(l.surname+' '+l.name+' moved to '+nextGrade+' '+newClass+'!'); showSection('learners');
}
function promoteClass(cls){
  let list=learners.filter(function(l){return getLearnerClass(l)===cls && (l.status||'Active')==='Active';});
  if(list.length===0){alert('No active learners in '+cls);return;}
  if(!confirm('Promote ALL '+list.length+' learners in Class '+cls+' to next grade?')){return;}
  let count=0;
  for(let l of list){
    let order=["Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"];
    let pos=order.indexOf(l.grade);
    if(pos===4){ l.status='Archived - Graduated'; }
    else{
      let nextGrade=order[pos+1];
      let nextClasses=getClassesForGrade(nextGrade);
      let newClass=nextClasses[0];
      let suffix=getLearnerClass(l).slice(-1);
      for(let c of nextClasses){ if(c.slice(-1)===suffix){ newClass=c; } }
      l.grade=nextGrade; l.className=newClass;
      if(nextGrade==="Grade 8"||nextGrade==="Grade 9"){ l.subjects=["Maths","English FAL","Xitsonga HL","Natural Sciences","Technology","Creative Arts","Economic Management Sciences","LO","HSS(History)","HSS(Geography)"]; }
      else { l.subjects=[]; }
    }
    count++;
  }
  saveAll(); alert(count+' learners promoted!'); showSection('learners');
}
function setLearnerStatus(idx, status){
  let l=learners[idx];
  let reason=prompt('Reason / New School for '+l.surname+' '+l.name+' - '+status+'? (optional)', 'None');
  if(reason===null){return;}
  if(!confirm('Move '+l.surname+' '+l.name+' to '+status+' / Archive? They will NOT show in Active class list anymore.')){return;}
  l.status=status;
  if(reason){ l.statusNote=reason; }
  saveAll(); alert(l.surname+' '+l.name+' moved to '+status+' / Archive.'); showSection('learners');
}
function restoreLearner(idx){
  let l=learners[idx];
  if(!confirm('Restore '+l.surname+' '+l.name+' back to Active?')){return;}
  l.status='Active';
  saveAll(); alert(l.surname+' '+l.name+' restored to Active!'); showSection('learners');
}
function deleteLearner(i){if(confirm('Delete?')){learners.splice(i,1);saveAll();showSection('learners');}}
function deleteTeacher(i){if(confirm('Delete?')){teachers.splice(i,1);saveAll();showSection('tprofiles');}}
function addTimetable(){
  let g=document.getElementById('ttGrade').value.trim();
  let s=document.getElementById('ttSubject').value.trim();
  if(!g||!s){alert('Pick Grade and Subject from dropdown');return;}
  timetables.push({day:document.getElementById('ttDay').value,grade:g,className:document.getElementById('ttClass').value,period:document.getElementById('ttPeriod').value,subject:s,teacher:document.getElementById('ttTeacher').value});
  saveAll();alert('Saved!');showSection('timetable');
}
function deleteTimetable(i){if(confirm('Delete?')){timetables.splice(i,1);saveAll();showSection('timetable');}}
function addAssessment(){
  let d=document.getElementById('aDate').value;
  let tm=document.getElementById('aTime').value;
  let sess=document.getElementById('aSession').value;
  let s=document.getElementById('aSubject').value.trim();
  let inv=document.getElementById('aInvigilator').value.trim();
  if(!d||!tm||!s){alert('Pick Date, Time and Subject from dropdown');return;}
  assessments.push({date:d, time:tm, session:sess, subject:s, grade:document.getElementById('aGrade').value, className:document.getElementById('aClass').value, venue:document.getElementById('aVenue').value, invigilator:inv||'-'});
  saveAll();alert('Saved!');showSection('assessment');
}
function deleteAssessment(i){if(confirm('Delete?')){assessments.splice(i,1);saveAll();showSection('assessment');}}
function previewNoticeImage(input){
  let file=input.files[0];
  if(!file){ return; }
  let reader=new FileReader();
  reader.onload=function(e){
    let prev=document.getElementById('nImagePreview');
    prev.src=e.target.result;
    prev.style.display='block';
  };
  reader.readAsDataURL(file);
}
function shareNoticeWhatsApp(idx){
  let n=notices[idx];
    let text='🏫 '+adminSettings.school+' - 📢 '+n.title+'\n\n'+n.text+'\n\n- Dayimani LMS';
  let url='https://wa.me/?text='+encodeURIComponent(text);
  if(navigator.clipboard){ navigator.clipboard.writeText(text); }
  alert('Opening WhatsApp... Your announcement is already typed! Just choose Parent / Group and press SEND ✅');
  window.open(url,'_blank');
}
function shareNoticeFacebook(idx){
  let n=notices[idx];
  let text='🏫 '+adminSettings.school+' - 📢 '+n.title+'\n\n'+n.text;
  if(navigator.clipboard){
    navigator.clipboard.writeText(text).then(function(){
      alert('Announcement COPIED! ✅\n\nFacebook will now open your Page.\n\n1. Click CREATE POST\n2. Press PASTE (Ctrl+V)\n3. Press POST ✅');
    });
  } else {
    prompt('Copy this and paste on Facebook:', text);
  }
  let fbPage=adminSettings.facebook||'https://www.facebook.com/profile.php?id=61597942442070';
  window.open(fbPage,'_blank');
}
function addNotice(){
  let t=document.getElementById('nTitle').value.trim();
  let x=document.getElementById('nText').value.trim();
  if(!t||!x){alert('Type Title and Message');return;}
  let fileInput=document.getElementById('nImage');
  let file=fileInput && fileInput.files.length>0 ? fileInput.files[0] : null;
  if(file){
    let reader=new FileReader();
    reader.onload=function(e){
      notices.unshift({title:t,text:x,image:e.target.result});saveAll();alert('Posted with Image!');showSection('notices');
    };
    reader.readAsDataURL(file);
  } else {
    notices.unshift({title:t,text:x,image:''});saveAll();alert('Posted!');showSection('notices');
  }
}
function deleteNotice(i){if(confirm('Delete?')){notices.splice(i,1);saveAll();showSection('notices');}}
function addResource(){
  let t=document.getElementById('rTitle').value.trim();
  if(!t){alert('Type Title');return;}
  let f=document.getElementById('rFile');
  let fn=f.files.length>0?f.files[0].name:'No file';
  let subj=document.getElementById('rSubject') ? document.getElementById('rSubject').value : '';
  resources.push({title:t,grade:document.getElementById('rGrade').value,subject:subj,file:fn});
  saveAll();alert('Resource Saved!');showSection('resources');
}
function deleteResource(i){if(confirm('Delete?')){resources.splice(i,1);saveAll();showSection('resources');}}
function togglePasswordEye(input, eye){
  if(input.type==='password'){ input.type='text'; eye.innerText='🙈 Hide'; }
  else { input.type='password'; eye.innerText='👁️ Show'; }
}
function addPasswordEyes(){
  let boxes=document.querySelectorAll('input[type="password"]');
  for(let i=0;i<boxes.length;i++){
    let input=boxes[i];
    if(input.getAttribute('data-eye-added')){ continue; }
    input.setAttribute('data-eye-added','1');
    let eye=document.createElement('button');
    eye.type='button';
    eye.innerText='👁️ Show';
    eye.style.cssText='background:#eee;border:1px solid #ccc;border-radius:20px;padding:6px 14px;margin:4px 0;cursor:pointer;font-size:14px;';
    eye.onclick=(function(inp,ey){ return function(){ togglePasswordEye(inp,ey); }; })(input,eye);
    if(input.nextSibling){ input.parentNode.insertBefore(eye, input.nextSibling); }
    else { input.parentNode.appendChild(eye); }
  }
}
setInterval(addPasswordEyes, 500);
function saveAdminSettings(){
  let school=document.getElementById('setSchool').value.trim();
  let user=document.getElementById('setUser').value.trim();
  let p1=document.getElementById('setPass').value;
  let p2=document.getElementById('setPass2').value;
  if(!school||!user){alert('School Name and Username cannot be empty!');return;}
  if(p1!=="" && p1!==p2){alert('Passwords do not match!');return;}
  if(p1!=="" && p1.length<4){alert('Password must be at least 4 characters!');return;}
  adminSettings.school=school; adminSettings.user=user;
  adminSettings.facebook=document.getElementById('setFacebook').value.trim();
  adminSettings.whatsapp=document.getElementById('setWhatsapp').value.trim();
  if(p1!==""){ adminSettings.pass=p1; }
  localStorage.setItem('dayimani_admin', JSON.stringify(adminSettings));
  let title=document.getElementById('schoolNameTitle'); if(title){ title.innerText=school; }
  alert('Admin Settings Saved! New login: '+user+' / '+(p1!==""?'new password':'old password'));
  showSection('admin');
}
function exportData(){
  let data={learners:learners,teachers:teachers,assessments:assessments,notices:notices,timetables:timetables,resources:resources,attendance:attendanceRecords,teacherAttendance:teacherAttendanceRecords,admin:adminSettings};
  let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  let a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='dayimani-backup-'+new Date().toISOString().split('T')[0]+'.json'; a.click();
  alert('Backup downloaded!');
}
function clearAllData(){
  if(!confirm('DELETE ALL learners, teachers, assessments, everything? This cannot be undone!')){return;}
  let confirm2=prompt('Type DELETE to confirm clearing ALL data:', 'DELETE');
  if(confirm2!=='DELETE'){alert('Cancelled.');return;}
  localStorage.removeItem('dayimani_learners'); localStorage.removeItem('dayimani_teachers'); localStorage.removeItem('dayimani_notices'); localStorage.removeItem('dayimani_assessments'); localStorage.removeItem('dayimani_timetables'); localStorage.removeItem('dayimani_resources'); localStorage.removeItem('dayimani_attendance'); localStorage.removeItem('dayimani_t_attendance');
  learners=[]; teachers=[]; notices=[]; assessments=[]; timetables=[]; resources=[]; attendanceRecords={}; teacherAttendanceRecords={};
  alert('All data cleared!'); showSection('admin');
}
function openPrint(title, bodyHtml){
  let w = window.open('', '_blank');
  w.document.write('<html><head><title>'+title+'</title><style>body{font-family:Arial;padding:20px} table{width:100%;border-collapse:collapse;border:2px solid #000 !important;} th,td{border:1px solid #000 !important;padding:8px;text-align:left;} th{background:#DDD !important;border:1px solid #000 !important;} tr{border:1px solid #000 !important;} h1{color:#333}</style></head><body><h1>Dayimani High School - '+title+' '+bodyHtml+'<br><br><p>Signature: ______________________</p></body></html>');
  w.document.close(); w.focus(); setTimeout(function(){ w.print(); }, 500);
}
function printAllLearners(){
  let h='<h2>All Learners ('+learners.length+')</h2><table><tr><th>Surname</th><th>Name</th><th>Grade</th><th>Class</th><th>Subjects</th><th>Parent</th></tr>';
  for(let l of learners){ h+='<tr><td>'+l.surname+'</td><td>'+l.name+'</td><td>'+l.grade+'</td><td>'+getLearnerClass(l)+'</td><td>'+getLearnerSubjects(l).join(', ')+'</td><td>'+(l.parent||'-')+'</td></tr>'; }
  h+='</table>'; openPrint('All Learners', h);
}
function printLearnersByGrade(grade){
  let list=learners.filter(function(l){return l.grade===grade;});
  let h='<h2>'+grade+' Learners ('+list.length+')</h2><table><tr><th>Surname</th><th>Name</th><th>Class</th><th>Subjects</th><th>Parent</th></tr>';
  for(let l of list){ h+='<tr><td>'+l.surname+'</td><td>'+l.name+'</td><td>'+getLearnerClass(l)+'</td><td>'+getLearnerSubjects(l).join(', ')+'</td><td>'+(l.parent||'-')+'</td></tr>'; }
  h+='</table>'; openPrint(grade+' Learners', h);
}
function printLearnersByClass(cls){
  let list=learners.filter(function(l){return getLearnerClass(l)===cls;});
  let h='<h2>Class '+cls+' Learners ('+list.length+')</h2><table><tr><th>Surname</th><th>Name</th><th>Grade</th><th>Subjects</th><th>Parent</th></tr>';
  for(let l of list){ h+='<tr><td>'+l.surname+'</td><td>'+l.name+'</td><td>'+l.grade+'</td><td>'+getLearnerSubjects(l).join(', ')+'</td><td>'+(l.parent||'-')+'</td></tr>'; }
  h+='</table>'; openPrint('Class '+cls+' Learners', h);
}
function printSingleLearner(idx){
  let l=learners[idx];
    let h='<div><h2>'+l.surname+' '+l.name+'</h2><p><b>Grade:</b> '+l.grade+'</p><p><b>Class:</b> '+getLearnerClass(l)+'</p><p><b>Status:</b> '+(l.status||'Active')+'</p><p><b>Subjects ('+getLearnerSubjects(l).length+'):</b> '+getLearnerSubjects(l).join(', ')+'</p><p><b>Gender:</b> '+l.gender+'</p><p><b>Parent Phone:</b> '+(l.parent||'-')+'</p><p><b>ID:</b> '+(l.id||'-')+'</p></div>';
  openPrint('Learner - '+l.surname+' '+l.name, h);
}
function printAttendance(){
  let grade=document.getElementById('attGrade').value;
  let cls=document.getElementById('attClass').value;
  let subj=document.getElementById('attSubject').value;
  let date=document.getElementById('attDate').value||'';
  let list=learners.filter(function(l){
    let gm=(grade==='All Grades'||l.grade===grade);
    let cm=(cls==='All Classes'||getLearnerClass(l)===cls);
    let sm=(subj==='All Subjects'||getLearnerSubjects(l).indexOf(subj)!==-1);
    return gm&&cm&&sm;
  });
  let h='<table><tr><th>No.</th><th>Surname</th><th>Name</th><th>Grade</th><th>Class</th><th>Present</th><th>Absent</th><th>Late</th><th>Signature</th></tr>';
  for(let i=0;i<list.length;i++){
    let l=list[i];
    let idx=learners.indexOf(l);
    let status='Present';
    let el=document.getElementById('attStatus_'+i);
    if(el){ status=el.value; }
    else { let key=date+'|'+subj+'|'+idx; if(attendanceRecords[key]){ status=attendanceRecords[key]; } }
    let p = status==='Present' ? '✓' : '';
    let a = status==='Absent' ? '✓' : '';
    let la = status==='Late' ? '✓' : '';
    h+='<tr><td>'+(i+1)+'</td><td>'+l.surname+'</td><td>'+l.name+'</td><td>'+l.grade+'</td><td>'+getLearnerClass(l)+'</td><td style="text-align:center;font-size:18px;"><b>'+p+'</b></td><td style="text-align:center;font-size:18px;"><b>'+a+'</b></td><td style="text-align:center;font-size:18px;"><b>'+la+'</b></td><td></td></tr>';
  }
  h+='</table>'; openPrint('Attendance - '+subj+' - '+grade+' - '+cls, h);
}
function printTeacherAttendance(){
  let date=document.getElementById('tAttDate') ? document.getElementById('tAttDate').value : '';
  let h='<h2>Teacher Attendance - Date: '+date+'</h2><table><tr><th>No.</th><th>Teacher Name</th><th>Subjects</th><th>Present</th><th>Absent</th><th>Late</th><th>Signature</th></tr>';
  for(let i=0;i<teachers.length;i++){
    let t=teachers[i];
    let status='Present';
    let el=document.getElementById('tAttStatus_'+i);
    if(el){ status=el.value; }
    else { let key=date+'|teacher|'+i; if(teacherAttendanceRecords[key]){ status=teacherAttendanceRecords[key]; } }
    let subs='';
    if(t.subjects && t.subjects.length>0){ subs=t.subjects.map(function(x){return x.subject+' '+x.grade+' '+getTeacherClasses(x);}).join(', '); }
    else { subs=(t.subject||''); }
    let p = status==='Present' ? '✓' : '';
    let a = status==='Absent' ? '✓' : '';
    let la = status==='Late' ? '✓' : '';
    h+='<tr><td>'+(i+1)+'</td><td>'+t.name+'</td><td>'+subs+'</td><td style="text-align:center;font-size:18px;"><b>'+p+'</b></td><td style="text-align:center;font-size:18px;"><b>'+a+'</b></td><td style="text-align:center;font-size:18px;"><b>'+la+'</b></td><td></td></tr>';
  }
  h+='</table>'; openPrint('Teacher Attendance - '+date, h);
}
function printTimetable(){
  let grade=currentTimetableGrade; let cls=currentTimetableClass;
  function tbl(days,group,title){let rows=["Period 1","Period 2","BREAK 1","Period 3","Period 4","BREAK 2","Period 5","Period 6"];let h='<h2>'+title+' - '+grade+' - Class: '+cls+'</h2><table><tr><th>Period / Time</th>';for(let d of days){h+='<th>'+d+'</th>';}h+='</tr>';for(let r of rows){if(r.indexOf('BREAK')===0){h+='<tr><td><b>'+r+'<br>'+ttTime(group,r)+'</b></td><td colspan="'+days.length+'" style="text-align:center;"><b>BREAK TIME '+ttTime(group,r)+'</b></td></tr>';}else{h+='<tr><td><b>'+r+'<br>'+ttTime(group,r)+'</b></td>';for(let d of days){let found=null;for(let t of timetables){if(t.day===d&&t.period===r&&(grade==="All Grades"||t.grade===grade)&&(cls==="All Classes"||(t.className||'')===cls)){found=t;break;}}h+='<td>'+(found?'<b>'+found.subject+'</b><br>'+found.teacher+'<br>'+found.grade+' '+(found.className||''):'-')+'</td>';}h+='</tr>';}}return h+'</table>';}
  let h=tbl(["Monday","Tuesday","Wednesday","Thursday"],'main','Weekly Timetable Monday-Thursday')+'<br><br>'+tbl(["Friday"],'friday','Friday Timetable - Standalone');
  openPrint('Timetable - '+grade+' - '+cls, h);
}
function printAssessmentsByGrade(grade, cls){
  let list=assessments.filter(function(a){
    let gm=(a.grade===grade);
    let cm=(cls==='All Classes'||(a.className||'All Classes')===cls);
    return gm&&cm;
  }).sort(function(a,b){ return (a.date+' '+(a.time||'')).localeCompare(b.date+' '+(b.time||'')); });
  let h='<h2>ASSESSMENT TIMETABLE - '+grade+' - Class: '+cls+' ('+list.length+')</h2><table><tr><th>Date</th><th>Subject</th><th>Grade</th></tr>';
  for(let a of list){ h+='<tr><td>'+a.date+'</td><td>'+a.subject+'</td><td>'+a.grade+'</td></tr>'; }
  h+='</table>'; openPrint('Assessment Timetable - '+grade+' - '+cls, h);
}
function printInvigilationByGrade(grade, cls){
  let list=assessments.filter(function(a){
    let gm=(a.grade===grade);
    let cm=(cls==='All Classes'||(a.className||'All Classes')===cls);
    return gm&&cm;
  }).sort(function(a,b){ return (a.date+' '+(a.time||'')).localeCompare(b.date+' '+(b.time||'')); });
  let h='<h2>INVIGILATION TIMETABLE - '+grade+' - Class: '+cls+' ('+list.length+')</h2><table><tr><th>Date</th><th>Time</th><th>Session</th><th>Subject</th><th>Class</th><th>Venue</th><th>Invigilator</th></tr>';
  for(let a of list){ h+='<tr><td>'+a.date+'</td><td><b>'+(a.time||'-')+'</b></td><td>'+(a.session||'Session 1')+'</td><td>'+a.subject+'</td><td>'+(a.className||'All')+'</td><td>'+(a.venue||'-')+'</td><td>'+(a.invigilator||'-')+'</td></tr>'; }
  h+='</table>'; openPrint('Invigilation Timetable - '+grade+' - '+cls, h);
}
// TEACHER USERNAME + PASSWORD LOGIN
function saveTeacherLogin(i){
  let u=document.getElementById('allocUser_'+i).value.trim();
  let p=document.getElementById('allocPass_'+i).value.trim();
  if(!u||!p){alert('Type Username and Password for '+teachers[i].name);return;}
  if(u===adminSettings.user){alert('That username is for Admin. Choose another.');return;}
  for(let j=0;j<teachers.length;j++){ if(j!==i && teachers[j].username===u){alert('Username already used by '+teachers[j].name+'. Choose another.');return;} }
  teachers[i].username=u; teachers[i].password=p;
  saveAll(); alert('Login saved for '+teachers[i].name+'\nUsername: '+u+'\nPassword: '+p);
  showSection('tprofiles');
}
function addTeacherLoginFields(){
  let phone=document.getElementById('tPhone');
  if(phone && !document.getElementById('tUser')){
    let div=document.createElement('div');
    div.innerHTML='<h3>🔐 Teacher Login</h3><input id="tUser" placeholder="Teacher Username e.g. j.maseko" style="width:100%;padding:10px;margin:5px 0;"><br><input id="tPass" type="password" placeholder="Teacher Password" style="width:100%;padding:10px;margin:5px 0;"><br>';
    phone.parentNode.insertBefore(div, phone.nextSibling);
  }
  let btns=document.querySelectorAll('button');
  for(let b of btns){
    let oc=b.getAttribute('onclick')||'';
    if(oc.indexOf('deleteTeacher(')===0 && !b.getAttribute('data-login-added')){
      let i=parseInt(oc.replace('deleteTeacher(','').replace(')',''));
      if(isNaN(i)||!teachers[i]){ continue; }
      b.setAttribute('data-login-added','1');
      let div=document.createElement('div');
      div.style.cssText='background:#FFF3E0;padding:10px;border-radius:10px;margin-top:10px;';
            div.innerHTML='<b>🔐 Allocate Username & Password</b><br><input id="allocUser_'+i+'" value="'+(teachers[i].username||'')+'" placeholder="Username e.g. j.maseko" style="width:100%;padding:10px;margin:5px 0;"><br><input id="allocPass_'+i+'" type="password" value="'+(teachers[i].password||'')+'" placeholder="Password" style="width:100%;padding:10px;margin:5px 0;"><br><button onclick="saveTeacherLogin('+i+')" style="background:#F57C00;color:white;border:none;padding:10px 20px;border-radius:20px;">Save Teacher Login</button>'+(teachers[i].username?'<br><small style="color:green;">✅ Login active: '+teachers[i].username+'</small>':'<br><small style="color:red;">❌ No login allocated yet</small>');
      b.parentNode.appendChild(div);
    }
    if(b.innerText.indexOf('Admin Settings')!==-1){
      b.style.display=(loggedInUser && loggedInUser!==adminSettings.user)?'none':'';
    }
  }
}
setInterval(addTeacherLoginFields, 500);
function addTeacher(){
  let n=document.getElementById('tName').value.trim();
  if(!n){alert('Type Teacher Name');return;}
  let ph=document.getElementById('tPhone').value.trim();
  if(ph!=="" && !/^[0-9]{10}$/.test(ph)){alert('Teacher Phone must be EXACTLY 10 digits! You typed '+ph.length+' digits. Example: 0821234567');return;}
  let u=document.getElementById('tUser')?document.getElementById('tUser').value.trim():'';
  let p=document.getElementById('tPass')?document.getElementById('tPass').value.trim():'';
  if(!u||!p){alert('Allocate a Username and Password for this teacher!');return;}
  if(u===adminSettings.user){alert('That username is for Admin. Choose another.');return;}
  for(let t of teachers){ if(t.username===u){alert('Username already used by '+t.name+'. Choose another.');return;} }
  let subs=getTeacherSubjects();
  if(subs.length < 1){alert('Teacher must select at least 1 subject!');return;}
  if(subs.length > 5){alert('Max 5 subjects only!');return;}
  for(let i=0;i<subs.length;i++){
    for(let j=i+1;j<subs.length;j++){
      if(subs[i].subject===subs[j].subject && subs[i].grade===subs[j].grade){
        let overlap=false; let overlapName='';
        for(let a of subs[i].classes){ for(let b of subs[j].classes){ if(a===b){ overlap=true; overlapName=a; } } }
        if(overlap){ alert('Duplicate! '+subs[i].subject+' - '+subs[i].grade+' - '+overlapName+' is selected twice. Remove one or change Class.'); return; }
      }
    }
  }
  teachers.push({name:n,phone:ph,username:u,password:p,subjects:subs,subject:subs.map(function(x){return x.subject;}).join(', ')});
  saveAll();alert('Teacher Saved!\nLogin Username: '+u);showSection('tprofiles');
}
function doLogin(){
  let u=document.getElementById('loginUser').value.trim();
  let p=document.getElementById('loginPass').value.trim();
  let teacher=null;
  for(let t of teachers){ if(t.username===u && t.password===p){ teacher=t; break; } }
  if((u===adminSettings.user && p===adminSettings.pass) || teacher){
    loggedInUser=teacher?teacher.name+' ('+u+')':u;
    localStorage.setItem('dayimani_loggedin', loggedInUser); sessionStorage.setItem('dayimani_loggedin', loggedInUser);
    document.getElementById('loginError').style.display='none';
    document.getElementById('loginPass').value='';
    checkLogin();
  } else {
    document.getElementById('loginError').style.display='block';
  }
}
// TEACHER ONLY SEES OWN LEARNERS + OWN TIMETABLE GRADES
function currentTeacher(){
  let tu=localStorage.getItem('dayimani_teacher_user')||'';
  for(let t of teachers){ if(tu && t.username===tu){ return t; } }
  for(let t of teachers){ if(t.username && loggedInUser.indexOf('('+t.username+')')!==-1){ return t; } }
  return null;
}
function teacherSubjectEntries(t){ return (t && t.subjects) ? t.subjects : []; }
function learnerMatchesTeacher(l,t){
  let subs=getLearnerSubjects(l);
  for(let e of teacherSubjectEntries(t)){
    let classOk=(!e.classes||e.classes.length===0||e.classes.indexOf('All Classes')!==-1||e.classes.indexOf(getLearnerClass(l))!==-1);
    if(l.grade===e.grade && subs.indexOf(e.subject)!==-1 && classOk){ return true; }
  }
  return false;
}
function showTeacherLearners(){
  let t=currentTeacher();
  document.getElementById('dashboard').style.display='none';
  let page=document.getElementById('page'); page.style.display='block'; window.scrollTo(0,0);
  let mySubjects=teacherSubjectEntries(t).map(function(e){return e.subject+' - '+e.grade+' - '+getTeacherClasses(e);}).join('<br>');
  let html=backBtn()+'<h2>My Learners - '+t.name+'</h2><div style="background:#E3F2FD;padding:12px;border-radius:12px;"><b>My Subjects:</b><br>'+mySubjects+'</div><br>';
  let mine=learners.filter(function(l){ return (l.status||'Active')==='Active' && learnerMatchesTeacher(l,t); });
  html+='<h3>Learners registered for my subjects ('+mine.length+')</h3>';
  if(mine.length===0){ html+='<p>No learners registered for your subjects yet.</p>'; }
  for(let e of teacherSubjectEntries(t)){
    let classes=(!e.classes||e.classes.indexOf('All Classes')!==-1)?getClassesForGrade(e.grade):e.classes;
    for(let c of classes){
      let list=mine.filter(function(l){ return l.grade===e.grade && getLearnerClass(l)===c && getLearnerSubjects(l).indexOf(e.subject)!==-1; });
      html+='<h3 style="background:#1976D2;color:white;padding:8px;border-radius:8px;">'+e.subject+' - '+e.grade+' - Class '+c+' ('+list.length+')</h3>';
      if(list.length===0){ html+='<p>No learners yet.</p>'; }
      for(let l of list){
        html+='<div style="background:white;padding:12px;margin:8px 0;border-radius:12px;"><b>'+l.surname+' '+l.name+'</b> - '+l.grade+' - Class '+getLearnerClass(l)+'<br><small>Subject: '+e.subject+' | Parent: '+(l.parent||'-')+' | ID: '+(l.id||'-')+'</small></div>';
      }
    }
  }
  page.innerHTML=html;
}
function printTeacherTimetable(grade,cls){
  currentTimetableGrade=grade; currentTimetableClass=cls; printTimetable();
}
function showTeacherTimetable(){
  let t=currentTeacher();
  document.getElementById('dashboard').style.display='none';
  let page=document.getElementById('page'); page.style.display='block'; window.scrollTo(0,0);
  let html=backBtn()+'<h2>My Timetable - '+t.name+'</h2>';
  let combos=[]; let seen={};
  for(let e of teacherSubjectEntries(t)){
    let classes=(!e.classes||e.classes.indexOf('All Classes')!==-1)?getClassesForGrade(e.grade):e.classes;
    for(let c of classes){
      let key=e.grade+'|'+c;
      if(!seen[key]){ seen[key]=true; combos.push({grade:e.grade,cls:c}); }
    }
  }
  if(combos.length===0){ html+='<p>No grades allocated to your subjects yet. Ask Admin to check your Teacher Profile.</p>'; }
  let oldGrade=currentTimetableGrade; let oldClass=currentTimetableClass;
  for(let combo of combos){
    currentTimetableGrade=combo.grade; currentTimetableClass=combo.cls;
    html+='<h2 style="background:#333;color:white;padding:10px;border-radius:8px;">'+combo.grade+' - Class '+combo.cls+'</h2>';
    html+='<button onclick="printTeacherTimetable(\''+combo.grade+'\',\''+combo.cls+'\')" style="background:#000;color:white;border:none;padding:10px 20px;border-radius:20px;">Print '+combo.grade+' '+combo.cls+' Timetable + Friday</button><br><br>';
    html+=timetableTable(["Monday","Tuesday","Wednesday","Thursday"],'main','📅 MAIN TIMETABLE - Monday to Thursday - '+combo.grade+' '+combo.cls,'#F57C00');
    html+=timetableTable(["Friday"],'friday','📅 FRIDAY TIMETABLE - Standalone - '+combo.grade+' '+combo.cls,'#6A1B9A');
  }
  currentTimetableGrade=oldGrade; currentTimetableClass=oldClass;
  page.innerHTML=html;
}
let originalShowSection = showSection;
showSection = function(name){
  let t=currentTeacher();
  if(t && loggedInUser!==adminSettings.user){
    if(name==='learners'||name==='profiles'){ showTeacherLearners(); return; }
    if(name==='timetable'){ showTeacherTimetable(); return; }
  }
  originalShowSection(name);
};
function doLogin(){
  let u=document.getElementById('loginUser').value.trim();
  let p=document.getElementById('loginPass').value.trim();
  let teacher=null;
    for(let t of teachers){ if(t.username===u && t.password===p){ teacher=t; break; } }
  if((u===adminSettings.user && p===adminSettings.pass) || teacher){
    loggedInUser=teacher?teacher.name+' ('+u+')':u;
    if(teacher){ localStorage.setItem('dayimani_teacher_user', u); } else { localStorage.removeItem('dayimani_teacher_user'); }
    localStorage.setItem('dayimani_loggedin', loggedInUser); sessionStorage.setItem('dayimani_loggedin', loggedInUser);
    document.getElementById('loginError').style.display='none';
    document.getElementById('loginPass').value='';
    checkLogin();
  } else {
    document.getElementById('loginError').style.display='block';
  }
}
// TEACHER RESTRICTIONS - OWN ATTENDANCE + OWN PROFILE ONLY
let myAttDate = new Date().toISOString().split('T')[0];
function showMyAttendance(){
  let t=currentTeacher();
  if(!window.myAttType){ window.myAttType='Class'; }
  let isExtra = window.myAttType==='Extra';
  document.getElementById('dashboard').style.display='none';
  let page=document.getElementById('page'); page.style.display='block'; window.scrollTo(0,0);
  let niceDate=new Date(myAttDate+'T00:00:00').toLocaleDateString('en-ZA',{day:'numeric',month:'long',year:'numeric'});
  let html=backBtn()+'<h2>My Learners Attendance - '+t.name+'</h2>';
  html+='<p>Date: <input type="date" id="myAttDate" value="'+myAttDate+'" onchange="myAttDate=this.value;showSection(\'attendance\')"> ';
  html+='<b>Register Type:</b> <select onchange="window.myAttType=this.value;showSection(\'attendance\')" style="padding:8px;">'
    +'<option value="Class"'+(!isExtra?' selected':'')+'>Class Lesson</option>'
    +'<option value="Extra"'+(isExtra?' selected':'')+'>Extra Lesson (Whole Grade)</option></select></p>';
  let groups={}, order=[];
  for(let e of teacherSubjectEntries(t)){
    let key=e.subject+'|'+e.grade;
    if(!groups[key]){ groups[key]={subject:e.subject,grade:e.grade,classes:[]}; order.push(key); }
    let classes=(!e.classes||e.classes.indexOf('All Classes')!==-1)?getClassesForGrade(e.grade):e.classes;
    for(let c of classes){ if(groups[key].classes.indexOf(c)===-1){ groups[key].classes.push(c); } }
  }
  function attTable(g,list){
    let h='<div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;background:white;text-align:center;">';
    h+='<tr style="background:#E8F5E9;"><th style="padding:8px;">No.</th><th style="padding:8px;text-align:left;">Surname</th><th style="padding:8px;text-align:left;">Name</th><th style="padding:8px;">Class</th><th style="padding:8px;color:green;">Present</th><th style="padding:8px;color:red;">Absent</th><th style="padding:8px;color:orange;">Late</th></tr>';
    list.forEach(function(l,i){
      let idx=learners.indexOf(l);
      let savedKey=isExtra ? myAttDate+'|'+g.subject+'|Extra|'+idx : myAttDate+'|'+g.subject+'|'+idx;
      let saved=attendanceRecords[savedKey]||'Present';
      let radioName='att_'+g.subject.replace(/[^A-Za-z0-9]/g,'')+'_'+idx;
      h+='<tr><td style="padding:8px;">'+(i+1)+'</td>'
        +'<td style="padding:8px;text-align:left;"><b>'+l.surname+'</b></td>'
        +'<td style="padding:8px;text-align:left;">'+l.name+'</td>'
        +'<td style="padding:8px;">'+getLearnerClass(l)+'</td>';
      ['Present','Absent','Late'].forEach(function(status){
        h+='<td style="padding:8px;"><input type="radio" class="myAtt" name="'+radioName+'" value="'+status+'" data-subject="'+g.subject+'" data-idx="'+idx+'"'+(saved===status?' checked':'')+' style="width:22px;height:22px;cursor:pointer;"></td>';
      });
      h+='</tr>';
    });
    return h+'</table></div>';
  }
  for(let key of order){
    let g=groups[key];
    html+='<div class="attGradeGroup">';
    if(isExtra){
      let list=learners.filter(function(l){
        return (l.status||'Active')==='Active' && l.grade===g.grade &&
          g.classes.indexOf(getLearnerClass(l))!==-1 &&
          getLearnerSubjects(l).indexOf(g.subject)!==-1;
      }).sort(function(a,b){ return (a.surname+' '+a.name).localeCompare(b.surname+' '+b.name); });
      html+='<h3 style="background:#6A1B9A;color:white;padding:10px;border-radius:8px;">'+g.subject+' - '+g.grade+' - Extra Lesson (Whole Grade) - '+niceDate+' ('+list.length+')</h3>';
      if(list.length===0){ html+='<p>No learners registered for this subject yet.</p>'; }
      else{
        html+=attTable(g,list);
        html+='<br><button class="attPrintBtn" onclick="printGradeAttendance(this)" style="background:#000;color:white;border:none;padding:10px 22px;border-radius:20px;">Print Extra Lesson - '+g.subject+' '+g.grade+'</button>';
      }
    } else {
      html+='<h3 style="background:#1B5E20;color:white;padding:10px;border-radius:8px;">'+g.subject+' - '+g.grade+' - '+niceDate+'</h3>';
      html+='<button class="attPrintBtn" onclick="printGradeAttendance(this)" style="background:#512DA8;color:white;border:none;padding:10px 22px;border-radius:20px;margin-bottom:10px;">Print All '+g.grade+' Classes - '+g.subject+'</button>';
      for(let c of g.classes){
        let list=learners.filter(function(l){
          return (l.status||'Active')==='Active' && l.grade===g.grade &&
            getLearnerClass(l)===c &&
            getLearnerSubjects(l).indexOf(g.subject)!==-1;
        }).sort(function(a,b){ return (a.surname+' '+a.name).localeCompare(b.surname+' '+b.name); });
        html+='<div class="attGroup">';
        html+='<h4 style="background:#2E7D32;color:white;padding:8px;border-radius:8px;">'+g.subject+' - '+g.grade+' - Class '+c+' - '+niceDate+' ('+list.length+')</h4>';
        if(list.length===0){
          html+='<p>No learners registered for this class yet.</p></div>';
          continue;
        }
        html+=attTable(g,list);
        html+='<br><button class="attPrintBtn" onclick="printClassAttendance(this)" style="background:#000;color:white;border:none;padding:10px 22px;border-radius:20px;">Print Class '+c+' - '+g.subject+'</button>';
        html+='</div><br>';
      }
    }
    html+='</div><hr>';
  }
  html+='<button onclick="saveMyAttendance()" style="background:#388E3C;color:white;border:none;padding:12px 25px;border-radius:20px;">Save My Attendance</button>';
  page.innerHTML=html;
}
function saveMyAttendance(){
  let isExtra = window.myAttType==='Extra';
  let boxes=document.querySelectorAll('.myAtt:checked'); let count=0;
  for(let b of boxes){
    let key=isExtra
      ? myAttDate+'|'+b.getAttribute('data-subject')+'|Extra|'+b.getAttribute('data-idx')
      : myAttDate+'|'+b.getAttribute('data-subject')+'|'+b.getAttribute('data-idx');
    attendanceRecords[key]=b.value; count++;
  }
  localStorage.setItem('dayimani_attendance', JSON.stringify(attendanceRecords));
  alert((isExtra?'Extra Lesson ':'')+'Attendance Saved! '+count+' learners marked on '+myAttDate);
  showSection('attendance');
}
function printAttendanceBlock(block){
  let clone=block.cloneNode(true);
  clone.querySelectorAll('.attPrintBtn').forEach(function(b){ b.remove(); });
  let content='<h2>My Learners Attendance - '+currentTeacher().name+'</h2>'+clone.innerHTML;
  let w=window.open('','_blank');
  w.document.write('<html><head><title>Attendance</title><style>table{width:100%;border-collapse:collapse;}th,td{border:1px solid #000;padding:6px;text-align:center;}h3{background:#1B5E20;color:white;padding:8px;}h4{background:#2E7D32;color:white;padding:8px;}</style></head><body>'+content+'</body></html>');
  w.document.close();
  w.focus();
  w.print();
}
function printClassAttendance(btn){
  printAttendanceBlock(btn.closest('.attGroup'));
}
function printGradeAttendance(btn){
  printAttendanceBlock(btn.closest('.attGradeGroup'));
}
function showMyProfile(){
  let t=currentTeacher();
  document.getElementById('dashboard').style.display='none';
  let page=document.getElementById('page'); page.style.display='block'; window.scrollTo(0,0);
  let subs='';
  for(let e of teacherSubjectEntries(t)){ subs+=e.subject+' - '+e.grade+' - '+getTeacherClasses(e)+'<br>'; }
  let html=backBtn()+'<h2>👤 My Profile</h2>';
  html+='<div style="background:white;padding:15px;border-radius:12px;"><b style="font-size:20px;">'+t.name+'</b><br><br>';
  html+='<b>Phone:</b> '+(t.phone||'-')+'<br><b>Username:</b> '+(t.username||'-')+'<br><br><b>My Subjects:</b><br>'+subs+'</div><br>';
  html+='<div style="background:#FFF3E0;padding:15px;border-radius:12px;"><h3>🔐 Change My Password</h3>';
  html+='<input id="myNewPass" type="password" placeholder="New Password" style="width:100%;padding:10px;margin:5px 0;"><br>';
  html+='<input id="myNewPass2" type="password" placeholder="Confirm New Password" style="width:100%;padding:10px;margin:5px 0;"><br>';
  html+='<button onclick="changeMyPassword()" style="background:#F57C00;color:white;border:none;padding:12px 25px;border-radius:20px;">Save New Password</button></div>';
  page.innerHTML=html;
}
function changeMyPassword(){
  let t=currentTeacher();
  let p1=document.getElementById('myNewPass').value.trim();
  let p2=document.getElementById('myNewPass2').value.trim();
  if(!p1){alert('Type new password');return;}
  if(p1!==p2){alert('Passwords do not match!');return;}
  if(p1.length<4){alert('Password must be at least 4 characters!');return;}
  t.password=p1; saveAll(); alert('Your password has been changed ✅');
  showSection('tprofiles');
}
function hideTeacherForbiddenCards(){
  let t=currentTeacher();
  if(!t || loggedInUser===adminSettings.user){ return; }
  let els=document.querySelectorAll('[onclick]');
  for(let el of els){
    let oc=el.getAttribute('onclick')||'';
    if(oc.indexOf("showSection('tattendance')")!==-1 || oc.indexOf('showSection("tattendance")')!==-1){ el.style.display='none'; }
    if(oc.indexOf("showSection('admin')")!==-1 || oc.indexOf('showSection("admin")')!==-1){ el.style.display='none'; }
  }
}
setInterval(hideTeacherForbiddenCards, 500);
let prevShowSection = showSection;
showSection = function(name){
  let t=currentTeacher();
  if(t && loggedInUser!==adminSettings.user){
    if(name==='attendance'){ showMyAttendance(); return; }
    if(name==='tprofiles'){ showMyProfile(); return; }
    if(name==='tattendance' || name==='admin'){ alert('⛔ Only Admin can open this section.'); goHome(); return; }
  }
  prevShowSection(name);
};
// TEACHER VIEW ONLY - BOTH TIMETABLES, NO EDITING
function showMyAssessmentTimetable(){
  let t=currentTeacher();
  document.getElementById('dashboard').style.display='none';
  let page=document.getElementById('page'); page.style.display='block'; window.scrollTo(0,0);
  let mine=assessments.filter(function(a){
    for(let e of teacherSubjectEntries(t)){
      let classOk=(!e.classes||e.classes.length===0||e.classes.indexOf('All Classes')!==-1||!a.className||a.className==='All Classes'||e.classes.indexOf(a.className)!==-1);
      if(a.subject===e.subject && a.grade===e.grade && classOk){ return true; }
    }
    return false;
  }).sort(function(a,b){ return (a.date+' '+(a.time||'')).localeCompare(b.date+' '+(b.time||'')); });
  let html=backBtn()+'<h2>Assessment & Invigilation - View Only</h2><p style="color:#666;">👁️ You can view and print only. Only Admin can add, edit or delete.</p>';
  if(mine.length===0){ html+='<p>No assessments for your subjects yet.</p>'; }
  else{
    html+='<h3 style="background:#D32F2F;color:white;padding:10px;border-radius:8px;">ASSESSMENT TIMETABLE - My Subjects ('+mine.length+')</h3>';
    html+='<div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;border:2px solid #000;background:white;font-size:13px;text-align:center;"><tr style="background:#D32F2F;color:white;"><th style="padding:8px;border:1px solid #000;">Date</th><th style="padding:8px;border:1px solid #000;">Time</th><th style="padding:8px;border:1px solid #000;">Subject</th><th style="padding:8px;border:1px solid #000;">Grade</th><th style="padding:8px;border:1px solid #000;">Class</th></tr>';
    for(let a of mine){ html+='<tr><td style="padding:8px;border:1px solid #000;">'+a.date+'</td><td style="padding:8px;border:1px solid #000;">'+(a.time||'-')+'</td><td style="padding:8px;border:1px solid #000;"><b>'+a.subject+'</b></td><td style="padding:8px;border:1px solid #000;">'+a.grade+'</td><td style="padding:8px;border:1px solid #000;">'+(a.className||'')+'</td></tr>'; }
    html+='</table></div><br>';
        html+='<h3 style="background:#1976D2;color:white;padding:10px;border-radius:8px;">INVIGILATION TIMETABLE - My Subjects</h3>';
    html+='<div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;border:2px solid #000;background:white;font-size:13px;text-align:center;"><tr style="background:#1976D2;color:white;"><th style="padding:8px;border:1px solid #000;">Date</th><th style="padding:8px;border:1px solid #000;">Time</th><th style="padding:8px;border:1px solid #000;">Session</th><th style="padding:8px;border:1px solid #000;">Subject</th><th style="padding:8px;border:1px solid #000;">Grade</th><th style="padding:8px;border:1px solid #000;">Class</th><th style="padding:8px;border:1px solid #000;">Venue</th><th style="padding:8px;border:1px solid #000;">Invigilator</th></tr>';
    for(let a of mine){ html+='<tr><td style="padding:8px;border:1px solid #000;">'+a.date+'</td><td style="padding:8px;border:1px solid #000;"><b>'+(a.time||'-')+'</b></td><td style="padding:8px;border:1px solid #000;">'+(a.session||'Session 1')+'</td><td style="padding:8px;border:1px solid #000;"><b>'+a.subject+'</b></td><td style="padding:8px;border:1px solid #000;">'+a.grade+'</td><td style="padding:8px;border:1px solid #000;">'+(a.className||'')+'</td><td style="padding:8px;border:1px solid #000;">'+(a.venue||'-')+'</td><td style="padding:8px;border:1px solid #000;">'+(a.invigilator||'-')+'</td></tr>'; }
    html+='</table></div>';
  }
  page.innerHTML=html;
}
let prevShowSection2 = showSection;
showSection = function(name){
  let t=currentTeacher();
  if(t && loggedInUser!==adminSettings.user && name==='assessment'){ showMyAssessmentTimetable(); return; }
  prevShowSection2(name);
};
// Extra lock: even if a button appears, teacher cannot edit
let origAddTimetable=addTimetable, origDeleteTimetable=deleteTimetable, origSavePeriodTimes=savePeriodTimes, origAddAssessment=addAssessment, origDeleteAssessment=deleteAssessment;
function teacherEditBlocked(){ let t=currentTeacher(); if(t && loggedInUser!==adminSettings.user){ alert('⛔ View only. Only Admin can edit the timetable.'); return true; } return false; }
addTimetable=function(){ if(teacherEditBlocked()){return;} origAddTimetable(); };
deleteTimetable=function(i){ if(teacherEditBlocked()){return;} origDeleteTimetable(i); };
savePeriodTimes=function(){ if(teacherEditBlocked()){return;} origSavePeriodTimes(); };
addAssessment=function(){ if(teacherEditBlocked()){return;} origAddAssessment(); };
deleteAssessment=function(i){ if(teacherEditBlocked()){return;} origDeleteAssessment(i); };

// FIREBASE SYNC - DAYIMANI LMS
let fbDb=null, fbReady=false, fbApplying=false, fbLastHash='', fbClientId=Math.random().toString(36).slice(2);
let firebaseConfig={apiKey:"AIzaSyBSjL5v2k4CJYiZw4GczYTQJoeEdRukQyU",authDomain:"dayimani.firebaseapp.com",projectId:"dayimani",storageBucket:"dayimani.firebasestorage.app",messagingSenderId:"524275000109",appId:"1:524275000109:web:887a9e918632880455e9a4"};
function fbStatus(msg,color){
  let el=document.getElementById('fbStatus');
  if(!el){ el=document.createElement('div'); el.id='fbStatus'; el.style.cssText='position:fixed;bottom:10px;right:10px;z-index:9999;color:white;padding:8px 14px;border-radius:20px;font-size:13px;box-shadow:0 2px 8px #999;'; document.body.appendChild(el); }
  el.innerText=msg; el.style.background=color||'#666';
}
function fbCollect(){
  return {learners:JSON.stringify(learners),teachers:JSON.stringify(teachers),notices:JSON.stringify(notices),assessments:JSON.stringify(assessments),timetables:JSON.stringify(timetables),resources:JSON.stringify(resources),attendance:JSON.stringify(attendanceRecords),teacherAttendance:JSON.stringify(teacherAttendanceRecords),admin:JSON.stringify(adminSettings),periodTimes:JSON.stringify(periodTimes)};
}
function fbApply(d){
  if(!d){ return; }
  fbApplying=true;
  try{
    if(d.learners) learners=JSON.parse(d.learners);
    if(d.teachers) teachers=JSON.parse(d.teachers);
    if(d.notices) notices=JSON.parse(d.notices);
    if(d.assessments) assessments=JSON.parse(d.assessments);
    if(d.timetables) timetables=JSON.parse(d.timetables);
    if(d.resources) resources=JSON.parse(d.resources);
    if(d.attendance) attendanceRecords=JSON.parse(d.attendance);
    if(d.teacherAttendance) teacherAttendanceRecords=JSON.parse(d.teacherAttendance);
    if(d.admin) adminSettings=JSON.parse(d.admin);
    if(d.periodTimes) periodTimes=JSON.parse(d.periodTimes);
    localStorage.setItem('dayimani_learners',JSON.stringify(learners));
    localStorage.setItem('dayimani_teachers',JSON.stringify(teachers));
    localStorage.setItem('dayimani_notices',JSON.stringify(notices));
    localStorage.setItem('dayimani_assessments',JSON.stringify(assessments));
    localStorage.setItem('dayimani_timetables',JSON.stringify(timetables));
    localStorage.setItem('dayimani_resources',JSON.stringify(resources));
    localStorage.setItem('dayimani_attendance',JSON.stringify(attendanceRecords));
    localStorage.setItem('dayimani_t_attendance',JSON.stringify(teacherAttendanceRecords));
    localStorage.setItem('dayimani_admin',JSON.stringify(adminSettings));
    localStorage.setItem('dayimani_period_times',JSON.stringify(periodTimes));
    fbLastHash=JSON.stringify(fbCollect());
    checkLogin();
  }catch(e){ console.log('Firebase apply error',e); }
  fbApplying=false;
}
function fbPush(){
  if(!fbReady||fbApplying){ return; }
  let data=fbCollect(); let hash=JSON.stringify(data);
  if(hash===fbLastHash){ return; }
  fbLastHash=hash; fbStatus('☁️ Saving to Firebase...','#F57C00');
  data.updatedAt=new Date().toISOString(); data.updatedBy=fbClientId;
  fbDb.collection('dayimani_data').doc('main').set(data).then(function(){ fbStatus('☁️ Firebase Synced ✅','#388E3C'); }).catch(function(e){ fbStatus('☁️ Firebase Error ❌','#D32F2F'); console.log(e); alert('Firebase save error: '+e.message); });
}
function fbInit(){
  try{
    if(!firebase.apps.length){ firebase.initializeApp(firebaseConfig); }
    fbDb=firebase.firestore(); fbReady=true;
    fbStatus('☁️ Connecting Firebase...','#F57C00');
    fbDb.collection('dayimani_data').doc('main').onSnapshot(function(doc){
      if(doc.exists){
        let d=doc.data();
        if(d.updatedBy!==fbClientId){ fbApply(d); }
        fbStatus('☁️ Firebase Synced ✅','#388E3C');
      } else {
        fbLastHash=''; fbPush();
      }
    },function(e){ fbStatus('☁️ Firebase Error ❌','#D32F2F'); alert('Firebase error: '+e.message+'\nCheck Firestore Rules / Test Mode'); });
    setInterval(fbPush,4000);
  }catch(e){ fbStatus('☁️ Firebase Error ❌','#D32F2F'); alert('Firebase init error: '+e.message); }
}
(function(){
  fbStatus('☁️ Loading Firebase...','#666');
  let s1=document.createElement('script'); s1.src='https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js';
  s1.onload=function(){ let s2=document.createElement('script'); s2.src='https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'; s2.onload=fbInit; s2.onerror=function(){fbStatus('☁️ No Internet ❌','#D32F2F');}; document.head.appendChild(s2); };
  s1.onerror=function(){ fbStatus('☁️ No Internet ❌','#D32F2F'); };
  document.head.appendChild(s1);
})();
// LEARNER FILTER DROPDOWNS
let learnerFilterGrade='All', learnerFilterClass='All';
function getClassSections(){
  let headers=[];
  document.querySelectorAll('#page *').forEach(function(el){
    let t=el.innerText?el.innerText.trim():'';
    if(/^Class \d+[A-Z]? \(\d+ Active\)$/.test(t) && el.children.length===0){ headers.push(el); }
  });
  return headers.map(function(h){
    let cls=h.innerText.trim().match(/^Class (\d+[A-Z]?)/)[1];
    let section=h;
    let p=h.parentElement;
    while(p && p.id!=='page' && p.innerText && p.innerText.indexOf('Print Class '+cls)>-1){
      let count=(p.innerText.match(/Class \d+[A-Z]? \(\d+ Active\)/g)||[]).length;
      if(count!==1){ break; }
      section=p; p=p.parentElement;
    }
        return {cls:cls, grade:cls.replace(/[A-Z]/g,''), header:h, section:section};
  });
}
function applyLearnerFilter(){
  getClassSections().forEach(function(s){
    let show=(learnerFilterGrade==='All'||s.grade===learnerFilterGrade) && (learnerFilterClass==='All'||s.cls===learnerFilterClass);
    if(s.section!==s.header){
      s.section.style.display=show?'':'none';
    } else {
      let el=s.header;
      while(el){
        let t=el.innerText?el.innerText.trim():'';
        if(el!==s.header && /^Class \d+[A-Z]? \(\d+ Active\)$/.test(t)){ break; }
        el.style.display=show?'':'none';
        el=el.nextElementSibling;
      }
    }
  });
}
function buildLearnerFilter(){
  let sections=getClassSections();
  if(!sections.length){ return; }
  if(document.getElementById('learnerFilterBar')){ return; }
  let classes=sections.map(function(s){return s.cls;});
  let bar=document.createElement('div');
  bar.id='learnerFilterBar';
  bar.style.cssText='background:#F3E5F5;padding:15px;border-radius:12px;margin:15px 0;display:flex;gap:10px;flex-wrap:wrap;align-items:center;';
  bar.innerHTML='<b>🔍 Show Learners:</b>'
    +'<select id="learnerGradeSelect" style="padding:10px;border-radius:8px;font-size:16px;">'
    +'<option value="All">All Grades</option><option value="8">Grade 8</option><option value="9">Grade 9</option><option value="10">Grade 10</option><option value="11">Grade 11</option><option value="12">Grade 12</option></select>'
    +'<select id="learnerClassSelect" style="padding:10px;border-radius:8px;font-size:16px;"><option value="All">All Classes</option></select>';
  let first=sections[0].section;
  first.parentNode.insertBefore(bar,first);
  let gradeSel=document.getElementById('learnerGradeSelect');
  let classSel=document.getElementById('learnerClassSelect');
  gradeSel.value=learnerFilterGrade;
  function fillClasses(){
    classSel.innerHTML='<option value="All">All Classes</option>';
    classes.forEach(function(c){
      if(learnerFilterGrade==='All'||c.replace(/[A-Z]/g,'')===learnerFilterGrade){
        classSel.innerHTML+='<option value="'+c+'">Class '+c+'</option>';
      }
    });
    classSel.value=learnerFilterClass;
    if(classSel.value!==learnerFilterClass){ learnerFilterClass='All'; classSel.value='All'; }
  }
  fillClasses();
  gradeSel.onchange=function(){ learnerFilterGrade=this.value; learnerFilterClass='All'; fillClasses(); applyLearnerFilter(); };
  classSel.onchange=function(){ learnerFilterClass=this.value; applyLearnerFilter(); };
  applyLearnerFilter();
}
setInterval(buildLearnerFilter,800);
// LEARNERS: SHOW NOTHING UNTIL GRADE PICKED
learnerFilterGrade='None';
learnerFilterClass='All';
setInterval(function(){
  let gradeSel=document.getElementById('learnerGradeSelect');
  let classSel=document.getElementById('learnerClassSelect');
  if(!gradeSel){ return; }
  if(!gradeSel.querySelector('option[value="None"]')){
    let opt=document.createElement('option');
    opt.value='None'; opt.innerText='👆 Select Grade First';
    gradeSel.insertBefore(opt,gradeSel.firstChild);
    gradeSel.value=learnerFilterGrade;
  }
  if(classSel){ classSel.disabled=(learnerFilterGrade==='None'); }
  applyLearnerFilter();
},500);

// TEACHER ATTENDANCE: SURNAME + INITIALS ONLY
setInterval(function(){
  let heading='';
  document.querySelectorAll('#page h1,#page h2,#page h3').forEach(function(h){
    if(h.textContent.trim()==='Teacher Attendance'){ heading=h; }
  });
  if(!heading){ return; }
  document.querySelectorAll('#page div,#page p,#page small,#page span').forEach(function(el){
    let t=el.textContent.trim();
    if(/Grade\s*(8|9|10|11|12)\s+\d+[A-Z]/.test(t) && t.indexOf('Mark Present')===-1){
      let childHas=false;
      el.querySelectorAll('div,p,small,span').forEach(function(c){
        if(/Grade\s*(8|9|10|11|12)\s+\d+[A-Z]/.test(c.textContent)){ childHas=true; }
      });
      if(!childHas){ el.style.display='none'; }
    }
  });
},600);
// PRINT FIX: SUBJECTS -> DATE, REMOVE TOP DATES
(function(){
  let oldOpen=window.open;
  window.open=function(){
    let win=oldOpen.apply(window,arguments);
    if(!win){ return win; }
    let tries=0;
    let timer=setInterval(function(){
      tries++;
      try{
        let doc=win.document;
        if(!doc || !doc.body || doc.body.innerHTML.indexOf('Teacher Attendance')===-1){
          if(tries>30){ clearInterval(timer); }
          return;
        }
        // Get date from heading before removing it
        let dateMatch=doc.body.innerText.match(/\d{4}-\d{2}-\d{2}/);
        let dateStr=dateMatch?dateMatch[0]:new Date().toISOString().slice(0,10);

        // Remove dates at top
        doc.querySelectorAll('h1,h2,h3,p,div').forEach(function(el){
          let t=el.textContent.trim();
          if(/^Dayimani High School - Teacher Attendance/.test(t)){
            el.textContent='Dayimani High School - Teacher Attendance';
          }
          if(/^Teacher Attendance - Date:/.test(t)){
            el.textContent='Teacher Attendance';
          }
          if(/^Date:\s*\d{4}[\/-]\d{2}[\/-]\d{2}$/.test(t)){
            el.style.display='none';
          }
        });

        // Subjects column -> Date
        doc.querySelectorAll('table').forEach(function(table){
          let headers=table.querySelectorAll('th');
                    headers.forEach(function(th,i){
            if(th.textContent.trim()==='Subjects'){
              th.textContent='Date';
              table.querySelectorAll('tr').forEach(function(row){
                let cell=row.children[i];
                if(cell && cell.tagName==='TD'){ cell.textContent=dateStr; }
              });
            }
          });
        });
        if(tries>10){ clearInterval(timer); }
      }catch(e){ clearInterval(timer); }
    },300);
    return win;
  };
})();
// PRINT FIX: ALL BORDERS
(function(){
  let oldOpen2=window.open;
  window.open=function(){
    let win=oldOpen2.apply(window,arguments);
    if(!win){ return win; }
    let tries=0;
    let timer=setInterval(function(){
      tries++;
      try{
        let doc=win.document;
        if(!doc || !doc.body || doc.body.innerHTML.indexOf('Teacher Attendance')===-1){
          if(tries>30){ clearInterval(timer); }
          return;
        }
        if(!doc.getElementById('allBordersStyle')){
          let style=doc.createElement('style');
          style.id='allBordersStyle';
          style.innerHTML='table{border-collapse:collapse !important;width:100% !important;}'
            +'th,td{border:1px solid black !important;padding:8px !important;text-align:left !important;}';
          doc.head.appendChild(style);
        }
        // Add missing cells so every column gets its border
        doc.querySelectorAll('table').forEach(function(table){
          let cols=table.querySelectorAll('th').length;
          table.querySelectorAll('tr').forEach(function(row){
            while(row.children.length<cols){
              row.appendChild(doc.createElement('td'));
            }
            for(let i=0;i<row.children.length;i++){
              row.children[i].style.border='1px solid black';
              row.children[i].removeAttribute('colspan');
            }
          });
        });
        if(tries>10){ clearInterval(timer); }
      }catch(e){ clearInterval(timer); }
    },300);
    return win;
  };
})();
// LEARNER ATTENDANCE PRINT: REMOVE GRADE COLUMN + ALL CLASSES
(function(){
  let oldOpen3=window.open;
  window.open=function(){
    let win=oldOpen3.apply(window,arguments);
    if(!win){ return win; }
    let tries=0;
    let timer=setInterval(function(){
      tries++;
      try{
        let doc=win.document;
        if(!doc || !doc.body || doc.body.innerHTML.indexOf('Attendance')===-1 || doc.body.innerHTML.indexOf('Surname')===-1){
          if(tries>30){ clearInterval(timer); }
          return;
        }
        // Top heading: remove All Classes
        doc.querySelectorAll('h1,h2,h3').forEach(function(el){
          el.textContent=el.textContent.replace(/\s*-\s*All Classes\s*/,'').trim();
        });
        doc.title=doc.title.replace(/\s*-\s*All Classes\s*/,'').trim();

        // Borders
        if(!doc.getElementById('learnerBordersStyle')){
          let style=doc.createElement('style');
          style.id='learnerBordersStyle';
          style.innerHTML='table{border-collapse:collapse !important;width:100% !important;}'
            +'th,td{border:1px solid black !important;padding:8px !important;text-align:left !important;}';
          doc.head.appendChild(style);
        }

        // Remove Grade column
        doc.querySelectorAll('table').forEach(function(table){
          let gradeIndex=-1;
          table.querySelectorAll('th').forEach(function(th,i){
            if(th.textContent.trim()==='Grade'){ gradeIndex=i; }
          });
          if(gradeIndex>-1){
            table.querySelectorAll('tr').forEach(function(row){
              if(row.children[gradeIndex]){ row.removeChild(row.children[gradeIndex]); }
            });
          }
          // Pad missing cells for borders
          let cols=table.querySelectorAll('th').length;
          table.querySelectorAll('tr').forEach(function(row){
            while(row.children.length<cols){ row.appendChild(doc.createElement('td')); }
            for(let i=0;i<row.children.length;i++){
              row.children[i].style.border='1px solid black';
              row.children[i].removeAttribute('colspan');
            }
          });
        });
        if(tries>10){ clearInterval(timer); }
      }catch(e){ clearInterval(timer); }
    },300);
    return win;
  };
})();
// TEACHER TIMETABLE PRINT: MERGE ALL CLASSES INTO ONE
(function(){
  let oldOpen4=window.open;
  window.open=function(){
    let win=oldOpen4.apply(window,arguments);
    if(!win){ return win; }
    let tries=0, done=false;
    let timer=setInterval(function(){
      tries++;
      try{
        let doc=win.document;
        if(done || !doc || !doc.body){ if(tries>30){clearInterval(timer);} return; }
        let heads=[];
        doc.querySelectorAll('h1,h2,h3,div').forEach(function(el){
          let t=el.textContent.trim();
          if(/^(MAIN|FRIDAY) TIMETABLE/.test(t) && el.children.length===0){ heads.push(t); }
        });
        let tables=doc.querySelectorAll('table');
        if(heads.length<3 || tables.length<3){ if(tries>30){clearInterval(timer);} return; }
        done=true; clearInterval(timer);

        function classOf(head){
          let m=head.match(/Grade\s*\d+\s+(\d+[A-Z])/);
          return m?m[1]:'';
        }
        function merge(list){
          let base=list[0].table.cloneNode(true);
          list.forEach(function(item,idx){
            if(idx===0){
              // label first class cells too
              item.table.querySelectorAll('tr').forEach(function(row,r){
                row.querySelectorAll('td').forEach(function(cell,c){
                  let t=cell.textContent.trim();
                  if(c>0 && t && t!=='-' && t.indexOf('BREAK')===-1){
                    base.rows[r].cells[c].textContent=item.cls+': '+t;
                  }
                });
              });
              return;
            }
            item.table.querySelectorAll('tr').forEach(function(row,r){
              if(!base.rows[r]){ return; }
              row.querySelectorAll('td').forEach(function(cell,c){
                let t=cell.textContent.trim();
                if(c===0 || !t || t==='-' || t.indexOf('BREAK')>-1){ return; }
                let target=base.rows[r].cells[c];
                if(!target){ return; }
                let cur=target.textContent.trim();
                target.textContent=(cur && cur!=='-' ? cur+' | ' : '')+item.cls+': '+t;
              });
            });
          });
          return base;
        }

        let mains=[], fridays=[];
        heads.forEach(function(h,i){
          if(!tables[i]){ return; }
          let item={table:tables[i], cls:classOf(h)};
          if(h.indexOf('MAIN')===0){ mains.push(item); } else { fridays.push(item); }
        });

        let title=doc.title || 'Teacher Timetable';
        let styleHtml='';
        doc.querySelectorAll('style').forEach(function(s){ styleHtml+=s.outerHTML; });
        doc.body.innerHTML=styleHtml
          +'<h1 style="text-align:center;">'+title+'</h1>'
          +'<h2 style="background:#e4572e;color:white;padding:10px;">MAIN TIMETABLE - Monday to Thursday</h2>'
          +'<div id="mergedMain"></div>'
          +'<h2 style="background:#7b2d8b;color:white;padding:10px;">FRIDAY TIMETABLE - Standalone</h2>'
          +'<div id="mergedFriday"></div>';
        if(mains.length){ doc.getElementById('mergedMain').appendChild(merge(mains)); }
        if(fridays.length){ doc.getElementById('mergedFriday').appendChild(merge(fridays)); }
        doc.querySelectorAll('table').forEach(function(t){
          t.style.width='100%'; t.style.borderCollapse='collapse';
        });
        doc.querySelectorAll('th,td').forEach(function(c){ c.style.border='1px solid black'; });
      }catch(e){ clearInterval(timer); }
    },300);
    return win;
  };
})();
// TEACHER TIMETABLE MERGE FIX
(function(){
  let oldOpen5=window.open;
  window.open=function(){
    let win=oldOpen5.apply(window,arguments);
    if(!win){ return win; }
    let tries=0, done=false;
    let timer=setInterval(function(){
      tries++;
      try{
        let doc=win.document;
        if(done || !doc || !doc.body){ if(tries>40){clearInterval(timer);} return; }
        let heads=[];
        doc.querySelectorAll('h1,h2,h3,div').forEach(function(el){
          let t=el.textContent.trim().replace(/\s+/g,' ');
          if(/^(📅\s*)?(MAIN|FRIDAY) TIMETABLE/.test(t) && t.length<80){
            if(heads.indexOf(t)===-1){ heads.push(t); }
          }
        });
        let tables=doc.querySelectorAll('table');
        if(heads.length<3 || tables.length<3){ if(tries>40){clearInterval(timer);} return; }
        done=true; clearInterval(timer);

        function classOf(h){ let m=h.match(/Grade\s*\d+\s+(\d+[A-Z])/); return m?m[1]:''; }
        function merge(list){
          let base=list[0].table.cloneNode(true);
          list.forEach(function(item){
            item.table.querySelectorAll('tr').forEach(function(row,r){
              if(!base.rows[r]){ return; }
              row.querySelectorAll('td').forEach(function(cell,c){
                let t=cell.textContent.trim();
                if(c===0 || !t || t==='-' || t.indexOf('BREAK')>-1){ return; }
                let target=base.rows[r].cells[c];
                if(!target){ return; }
                let cur=target.textContent.trim();
                if(item===list[0]){ target.textContent=item.cls+': '+t; }
                else{ target.textContent=(cur && cur!=='-' ? cur+' | ' : '')+item.cls+': '+t; }
              });
            });
          });
          return base;
        }
        let mains=[], fridays=[];
        heads.forEach(function(h,i){
          if(!tables[i]){ return; }
          let item={table:tables[i], cls:classOf(h)};
          if(h.indexOf('MAIN')>-1){ mains.push(item); } else { fridays.push(item); }
        });
        let title=doc.title||'Teacher Timetable';
        let styleHtml='';
        doc.querySelectorAll('style').forEach(function(s){ styleHtml+=s.outerHTML; });
        doc.body.innerHTML=styleHtml
          +'<h1 style="text-align:center;">'+title+'</h1>'
          +'<h2 style="background:#e4572e;color:white;padding:10px;">📅 MAIN TIMETABLE - Monday to Thursday</h2><div id="mMain"></div>'
          +'<h2 style="background:#7b2d8b;color:white;padding:10px;">📅 FRIDAY TIMETABLE - Standalone</h2><div id="mFriday"></div>';
        if(mains.length){ doc.getElementById('mMain').appendChild(merge(mains)); }
        if(fridays.length){ doc.getElementById('mFriday').appendChild(merge(fridays)); }
        doc.querySelectorAll('table').forEach(function(t){ t.style.width='100%'; t.style.borderCollapse='collapse'; });
        doc.querySelectorAll('th,td').forEach(function(c){ c.style.border='1px solid black'; });
      }catch(e){ clearInterval(timer); }
    },300);
    return win;
  };
})();
// SUBJECT ALLOCATION PER CLASS - 5 MAJORS + 1 PER GROUP = 7
let MAJORS=["Xitsonga HL","English FAL","Maths","LO","Physical Sciences"];
let CLASS_ALLOCATION={
  "10A":[["CAT","Geography","Agricultural Sciences"],["Life Sciences","Accounting"]],
  "10B":[["Life Sciences"],["Agricultural Sciences"]],
  "11A":[["Accounting","Tourism"],["CAT","Geography"]],
  "11B":[["Life Sciences"],["CAT","Agricultural Sciences"]],
  "12A":[["Life Sciences"],["CAT","Agricultural Sciences"]],
   "12B":[["CAT","Geography"],["Accounting","Tourism","History"]],
  "12C":[["Life Sciences"],["Agricultural Sciences"]]
};
function allocationHtml(cls,prefix,existing){
  existing=existing||[];
  if(!CLASS_ALLOCATION[cls]){
    return '<p style="color:#D32F2F;font-weight:bold;">⚠️ No subject allocation for Class '+cls+' yet. Learner cannot be saved.</p>';
  }
  let h='<h4 style="background:#E3F2FD;padding:8px;border-radius:8px;">Class '+cls+' - 5 Majors 🔒 + Choose 1 per group = 7 Subjects</h4>';
  h+='<b>5 Compulsory Majors:</b><br>';
  for(let s of MAJORS){
    h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="'+prefix+'Sub" value="'+s+'" checked disabled> '+s+' 🔒</label>';
  }
  CLASS_ALLOCATION[cls].forEach(function(group,gi){
    let locked=group.length===1;
    h+='<br><b>Choice '+(gi+1)+(locked?' 🔒 Compulsory for '+cls:' - Pick ONLY 1')+':</b><br>';
    for(let s of group){
      let checked=(locked||existing.indexOf(s)>-1)?'checked':'';
      let dis=locked?'disabled':'';
      h+='<label style="display:inline-block;width:48%;padding:5px;"><input type="checkbox" class="'+prefix+'Sub allocChoice" data-group="'+gi+'" value="'+s+'" '+checked+' '+dis+' onchange="allocPick(this,\''+prefix+'\')"> '+s+(locked?' 🔒':'')+'</label>';
    }
  });
  return h;
}
function allocPick(el,prefix){
  if(el.checked){
    document.querySelectorAll('.'+prefix+'Sub.allocChoice[data-group="'+el.dataset.group+'"]').forEach(function(c){
      if(c!==el){ c.checked=false; }
    });
  }
  allocCount(prefix);
}
function allocCount(prefix){
  let n=document.querySelectorAll('.'+prefix+'Sub:checked').length;
  let lbl=document.getElementById(prefix==='l'?'subCount':'eSubCount');
  if(lbl){ lbl.innerText=n+' / 7 subjects selected'; }
  return n;
}
function allocValid(cls,prefix){
  if(!CLASS_ALLOCATION[cls]){ alert('⚠️ No subject allocation for Class '+cls+' yet.'); return false; }
  for(let gi=0;gi<2;gi++){
    let n=document.querySelectorAll('.'+prefix+'Sub.allocChoice[data-group="'+gi+'"]:checked').length;
    if(n!==1){ alert('⚠️ Class '+cls+': Pick exactly 1 subject in Choice '+(gi+1)+'.'); return false; }
  }
  if(allocCount(prefix)!==7){ alert('⚠️ Learner must have exactly 7 subjects: 5 majors + Choice 1 + Choice 2.'); return false; }
  return true;
}
function renderAlloc(prefix){
  let gradeEl=document.getElementById(prefix+'Grade');
  let classEl=document.getElementById(prefix+'Class');
  let box=document.getElementById(prefix+'SubjectsBox');
  if(!gradeEl||!classEl||!box){ return; }
  let grade=gradeEl.value, cls=classEl.value;
  if(grade==='Grade 8'||grade==='Grade 9'){ box.dataset.allocCls=''; return; }
  if(box.dataset.allocCls===cls){ return; }
  let existing=[];
  box.querySelectorAll('input:checked').forEach(function(c){ existing.push(c.value); });
  box.innerHTML=allocationHtml(cls,prefix,existing);
  box.dataset.allocCls=cls;
  allocCount(prefix);
}
setInterval(function(){
  ['l','e'].forEach(function(prefix){
    let classEl=document.getElementById(prefix+'Class');
    if(classEl && !classEl.dataset.allocHook){
      classEl.dataset.allocHook='1';
      classEl.addEventListener('change',function(){
        let box=document.getElementById(prefix+'SubjectsBox');
        if(box){ box.dataset.allocCls=''; box.innerHTML=''; }
        renderAlloc(prefix);
      });
    }
    renderAlloc(prefix);
  });
},500);
let origAddLearnerAlloc=addLearner;
addLearner=function(){
  let g=document.getElementById('lGrade').value;
  if(g!=='Grade 8'&&g!=='Grade 9'){
    renderAlloc('l');
    if(!allocValid(document.getElementById('lClass').value,'l')){ return; }
  }
  origAddLearnerAlloc();
};
let origUpdateLearnerAlloc=updateLearner;
updateLearner=function(idx){
  let g=document.getElementById('eGrade').value;
  if(g!=='Grade 8'&&g!=='Grade 9'){
    renderAlloc('e');
    if(!allocValid(document.getElementById('eClass').value,'e')){ return; }
  }
  origUpdateLearnerAlloc(idx);
};
// TIMETABLE SUBJECT DROPDOWN - GROUPED PER CLASS
function groupedTimetableSubjects(){
  let classEl=document.getElementById('ttClass');
  let gradeEl=document.getElementById('ttGrade');
  let subjEl=document.getElementById('ttSubject');
  if(!classEl||!subjEl){ return; }
  let cls=classEl.value;
  if(subjEl.dataset.groupedFor===cls){ return; }

  // Class decides the grade, e.g. 10A = Grade 10
  if(gradeEl){ gradeEl.value='Grade '+cls.replace(/[A-Z]/g,''); }

  let old=subjEl.value;
  let h='<option value="">-- Select Subject - Class '+cls+' --</option>';

  if(CLASS_ALLOCATION[cls]){
    h+='<optgroup label="5 Majors - Whole Class">';
    for(let s of MAJORS){ h+='<option>'+s+'</option>'; }
    h+='</optgroup>';
    CLASS_ALLOCATION[cls].forEach(function(group,gi){
      let line=group.join(' / ');
      h+='<optgroup label="Choice '+(gi+1)+(group.length>1?' - Same Period, Learners Split':' - Compulsory')+'">';
      h+='<option>'+line+'</option>';
      h+='</optgroup>';
    });
  } else {
    h+='<optgroup label="GET Phase - Grade 8-9">';
    for(let s of SUBJECTS_BY_PHASE["GET Phase - Grade 8-9"]){ h+='<option>'+s+'</option>'; }
    h+='</optgroup>';
  }

  subjEl.innerHTML=h;
  subjEl.dataset.groupedFor=cls;
  // Keep old pick only if it still exists in the new list
  for(let o of subjEl.options){ if(o.value===old){ subjEl.value=old; } }
}
setInterval(function(){
  let classEl=document.getElementById('ttClass');
  if(classEl && !classEl.dataset.groupHook){
    classEl.dataset.groupHook='1';
    classEl.addEventListener('change',function(){
      let subjEl=document.getElementById('ttSubject');
      if(subjEl){ subjEl.dataset.groupedFor=''; }
      groupedTimetableSubjects();
    });
  }
  groupedTimetableSubjects();
},500);
// ASSESSMENT TABLES: MERGED CELLS + DURATION AFTER SUBJECT
function deleteAssessmentGroup(date,subject,grade,session,time){
  if(!confirm('Delete '+subject+' - '+grade+' - '+date+' for ALL classes?')){ return; }
  for(let i=assessments.length-1;i>=0;i--){
    let a=assessments[i];
    if(a.date===date && a.subject===subject && a.grade===grade &&
       (a.session||'Session 1')===session && (a.time||'')===time){
      assessments.splice(i,1);
    }
  }
  saveAll();
  showSection('assessment');
}
function assessmentOfRow(row){
  let btn=row.querySelector('button[onclick*="deleteAssessment("]');
  if(!btn){ return null; }
  let m=(btn.getAttribute('onclick')||'').match(/deleteAssessment\((\d+)\)/);
  return m ? assessments[parseInt(m[1])] : null;
}
function groupDeleteBtn(row,a){
  let btn=row.querySelector('button');
  if(btn && !btn.dataset.groupDelete){
    btn.dataset.groupDelete='1';
    btn.setAttribute('onclick',"deleteAssessmentGroup('"+a.date+"','"+a.subject.replace(/'/g,"\\'")+"','"+a.grade+"','"+(a.session||'Session 1')+"','"+(a.time||'')+"')");
  }
}
function findTableAfter(headingText){
  let found=null;
  document.querySelectorAll('#page h1,#page h2,#page h3').forEach(function(h){
    if(found || h.textContent.trim().indexOf(headingText)!==0){ return; }
    let el=h.nextElementSibling;
    while(el){
      if(el.tagName==='TABLE'){ found=el; break; }
      let t=el.querySelector ? el.querySelector('table') : null;
      if(t){ found=t; break; }
      el=el.nextElementSibling;
    }
  });
  return found;
}
function assessmentKey(a){
  return a.date+'|'+(a.time||'')+'|'+(a.session||'Session 1')+'|'+a.subject+'|'+a.grade;
}
setInterval(function(){
  let subj=document.getElementById('aSubject');
  if(subj && !document.getElementById('aDuration')){
    let inp=document.createElement('input');
    inp.id='aDuration';
    inp.placeholder='Duration e.g. 1 hour 30 min';
    inp.style.cssText='width:100%;padding:10px;margin:5px 0;';
    subj.parentNode.insertBefore(inp, subj.nextSibling);
  }

  // TOP TABLE: one grade + one subject + one session = one line
  let top=findTableAfter('ASSESSMENT TIMETABLE');
  if(top && top.dataset.mergedFor!==String(assessments.length)){
    top.dataset.mergedFor=String(assessments.length);
    let seen={};
    top.querySelectorAll('tr').forEach(function(row){
      let a=assessmentOfRow(row);
      if(!a){ return; }
      groupDeleteBtn(row,a);
      let key=assessmentKey(a);
      if(seen[key]){ row.style.display='none'; return; }
      seen[key]=true;
      row.style.display='';
      let cells=row.querySelectorAll('td');
      if(cells[1]){
        cells[1].innerHTML='<b>'+a.subject+'</b><br><small>'+(a.session||'Session 1')+(a.time?' - '+a.time:'')+(a.duration?' - '+a.duration:'')+'</small>';
      }
    });
  }

  // BOTTOM TABLE: merged Date/Time/Session/Subject/Duration cells
  let bottom=findTableAfter('INVIGILATION TIMETABLE');
  if(bottom && bottom.dataset.mergedFor!==String(assessments.length)){
    bottom.dataset.mergedFor=String(assessments.length);

    // Duration column after Subject
    bottom.querySelectorAll('tr').forEach(function(row){
      if(row.dataset.durationAdded){ return; }
      row.dataset.durationAdded='1';
      let a=assessmentOfRow(row);
      let cell=document.createElement(row.querySelector('th')?'th':'td');
      cell.textContent=row.querySelector('th')?'Duration':((a&&a.duration)||'-');
      cell.style.cssText='padding:8px;border:1px solid #000;vertical-align:middle;';
      let ref=row.children[4];
      if(ref){ row.insertBefore(cell,ref); } else { row.appendChild(cell); }
    });

    // Put rows of the same sitting next to each other, classes in order
    let rows=[];
    bottom.querySelectorAll('tr').forEach(function(row){
      let a=assessmentOfRow(row);
      if(a){ groupDeleteBtn(row,a); rows.push({row:row,a:a}); }
    });
    rows.sort(function(x,y){
      let k=assessmentKey(x.a).localeCompare(assessmentKey(y.a));
      return k!==0 ? k : (x.a.className||'').localeCompare(y.a.className||'');
    });
    rows.forEach(function(r){ bottom.appendChild(r.row); });

    // Merge: first row cells stretch down, repeat cells hidden
    let i=0;
    while(i<rows.length){
      let j=i;
      while(j<rows.length && assessmentKey(rows[j].a)===assessmentKey(rows[i].a)){ j++; }
      let count=j-i;
      if(count>1){
        let firstCells=rows[i].row.children;
        // 0 Date,1 Time,2 Session,3 Subject,4 Duration, last = Delete
        [0,1,2,3,4,firstCells.length-1].forEach(function(c){
          if(firstCells[c]){
            firstCells[c].rowSpan=count;
            firstCells[c].style.verticalAlign='middle';
          }
        });
        for(let k=i+1;k<j;k++){
          let cells=rows[k].row.children;
          [0,1,2,3,4,cells.length-1].forEach(function(c){
            if(cells[c]){ cells[c].style.display='none'; }
          });
        }
      }
      i=j;
    }
  }
},500);
let origAddAssessmentDur=addAssessment;
addAssessment=function(){
  let before=assessments.length;
  origAddAssessmentDur();
  let dur=document.getElementById('aDuration');
  if(assessments.length>before && dur && dur.value.trim()){
    assessments[assessments.length-1].duration=dur.value.trim();
    saveAll();
  }
};
function mergedAssessments(grade,cls){
  let groups={}, order=[];
  assessments.filter(function(a){
    return a.grade===grade && (cls==='All Classes'||(a.className||'All Classes')===cls);
  }).sort(function(a,b){
    let k=(a.date+' '+(a.time||'')).localeCompare(b.date+' '+(b.time||''));
    return k!==0 ? k : (a.className||'').localeCompare(b.className||'');
  }).forEach(function(a){
    let key=assessmentKey(a);
    if(!groups[key]){ groups[key]=[]; order.push(key); }
    groups[key].push(a);
  });
  return order.map(function(k){ return groups[k]; });
}
function printAssessmentsByGrade(grade, cls){
  let groups=mergedAssessments(grade,cls);
  let h='<h2>ASSESSMENT TIMETABLE - '+grade+' ('+groups.length+')</h2><table><tr><th>Date</th><th>Time</th><th>Session</th><th>Subject</th><th>Duration</th><th>Grade</th></tr>';
  for(let g of groups){ let a=g[0];
    h+='<tr><td>'+a.date+'</td><td><b>'+(a.time||'-')+'</b></td><td>'+(a.session||'Session 1')+'</td><td>'+a.subject+'</td><td>'+(a.duration||'-')+'</td><td>'+a.grade+'</td></tr>';
  }
  h+='</table>'; openPrint('Assessment Timetable - '+grade, h);
}
function printInvigilationByGrade(grade, cls){
  let groups=mergedAssessments(grade,cls);
  let h='<h2>INVIGILATION TIMETABLE - '+grade+'</h2><table><tr><th>Date</th><th>Time</th><th>Session</th><th>Subject</th><th>Duration</th><th>Class</th><th>Venue</th><th>Invigilator</th></tr>';
  for(let g of groups){
    g.forEach(function(a,idx){
      h+='<tr>';
      if(idx===0){
        let rs=g.length>1?' rowspan="'+g.length+'" style="vertical-align:middle;"':'';
        h+='<td'+rs+'>'+a.date+'</td><td'+rs+'><b>'+(a.time||'-')+'</b></td><td'+rs+'>'+(a.session||'Session 1')+'</td><td'+rs+'>'+a.subject+'</td><td'+rs+'>'+(a.duration||'-')+'</td>';
      }
      h+='<td>'+(a.className||'All')+'</td><td>'+(a.venue||'-')+'</td><td>'+(a.invigilator||'-')+'</td></tr>';
    });
  }
  h+='</table>'; openPrint('Invigilation Timetable - '+grade, h);
}
// TEACHER TIMETABLE: ONE TABLE, SUBJECT + CLASS IN ONE CELL
function teacherTimetableEntries(t){
  return timetables.filter(function(e){
    let teacherField=(e.teacher||'').toLowerCase();
    let nameMatch=teacherField && (teacherField.indexOf(t.name.toLowerCase())!==-1 ||
      t.name.toLowerCase().indexOf(teacherField)!==-1);
    let subjectMatch=false;
    for(let s of teacherSubjectEntries(t)){
      let classes=(!s.classes||s.classes.indexOf('All Classes')!==-1)?getClassesForGrade(s.grade):s.classes;
      let subjOk=(e.subject===s.subject || (e.subject||'').split(' / ').indexOf(s.subject)!==-1);
      if(subjOk && e.grade===s.grade && classes.indexOf(e.className)!==-1){ subjectMatch=true; }
    }
    return nameMatch || subjectMatch;
  });
}
function teacherOneTimetableHtml(t){
  let days=["Monday","Tuesday","Wednesday","Thursday","Friday"];
  let mine=teacherTimetableEntries(t);
  let periods=[];
  mine.forEach(function(e){ if(periods.indexOf(e.period)===-1){ periods.push(e.period); } });
  periods.sort(function(a,b){
    return parseInt((a.match(/\d+/)||[99])[0])-parseInt((b.match(/\d+/)||[99])[0]);
  });
  if(periods.length===0){ periods=["Period 1","Period 2","Period 3","Period 4","Period 5","Period 6"]; }

  let h='<div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;background:white;text-align:center;font-size:13px;">';
  h+='<tr style="background:#F57C00;color:white;"><th style="padding:8px;">Period</th>';
  for(let d of days){ h+='<th style="padding:8px;">'+d+'</th>'; }
  h+='</tr>';

  periods.forEach(function(p){
    h+='<tr><td style="padding:8px;font-weight:bold;background:#FFF3E0;">'+p+'</td>';
    for(let d of days){
      let found=mine.filter(function(e){ return e.day===d && e.period===p; });
      if(found.length===0){
        h+='<td style="padding:8px;color:#ccc;">-</td>';
      } else {
        h+='<td style="padding:8px;">'+found.map(function(e){
          return '<b>'+e.subject+'</b><br><small>'+(e.className||'')+'</small>'
            +(e.time?'<br><small>'+e.time+'</small>':'');
        }).join('<hr style="border:none;border-top:1px solid #FFCDD2;">')
        +(found.length>1?'<br><small style="color:#D32F2F;font-weight:bold;">⚠️ CLASH</small>':'')
        +'</td>';
      }
    }
    h+='</tr>';
    if(p==="Period 2" || p==="Period 4"){
      h+='<tr style="background:#FFECB3;"><td style="padding:10px;font-weight:bold;">'+(p==="Period 2"?"BREAK 1":"BREAK 2")+'</td><td colspan="5" style="padding:10px;font-weight:bold;">BREAK TIME</td></tr>';
    }
  });
  h+='</table></div>';
  return h;
}
function showTeacherTimetable(){
  let t=currentTeacher();
  if(!t){ return; }
  document.getElementById('dashboard').style.display='none';
  let page=document.getElementById('page'); page.style.display='block'; window.scrollTo(0,0);
  let mySubjects=teacherSubjectEntries(t).map(function(e){
    return e.subject+' - '+e.grade+' - '+getTeacherClasses(e);
  }).join('<br>');
  let html=backBtn()+'<h2>My Timetable - '+t.name+'</h2>';
  html+='<div style="background:#E3F2FD;padding:12px;border-radius:12px;"><b>My Subjects:</b><br>'+mySubjects+'</div><br>';
  html+='<button onclick="printTeacherOneTimetable()" style="background:#000;color:white;border:none;padding:10px 20px;border-radius:20px;">Print My Timetable</button><br><br>';
  html+='<h3 style="background:#F57C00;color:white;padding:10px;border-radius:8px;">📅 MY TIMETABLE - Monday to Friday - '+t.name+'</h3>';
  html+=teacherOneTimetableHtml(t);
  page.innerHTML=html;
}
function printTeacherOneTimetable(){
  let t=currentTeacher();
  if(!t){ return; }
  openPrint('My Timetable - '+t.name,
    '<h2>My Timetable - '+t.name+'</h2>'+teacherOneTimetableHtml(t));
}
// TEACHERS MARKSHEET: TASKS CONVERTED TO 100, COMBINED = TERM MARK
let markTasks=JSON.parse(localStorage.getItem('dayimani_mark_tasks')||'{}');
let taskMarks=JSON.parse(localStorage.getItem('dayimani_task_marks')||'{}');
let markTerm='Term 1';
let markCombo='';
function saveMarkData(){
  localStorage.setItem('dayimani_mark_tasks',JSON.stringify(markTasks));
  localStorage.setItem('dayimani_task_marks',JSON.stringify(taskMarks));
}
function markSheetKey(term,subject,cls){ return term+'|'+subject+'|'+cls; }
function learnerMarkKey(term,subject,cls,l){
  return markSheetKey(term,subject,cls)+'|'+(l.id||(l.surname+' '+l.name));
}
function markLevel(m){
  if(m===''||m===null||m===undefined||isNaN(m)){ return '-'; }
  m=Number(m);
  if(m>=80){ return 7; } if(m>=70){ return 6; } if(m>=60){ return 5; }
  if(m>=50){ return 4; } if(m>=40){ return 3; } if(m>=30){ return 2; }
  return 1;
}
function tasksFor(term,subject,cls){
  return markTasks[markSheetKey(term,subject,cls)]||[];
}
// FINAL TERM MARK /100 - this is what transfers to the schedule
function termMark(term,subject,cls,l){
  let tasks=tasksFor(term,subject,cls);
  let got=0, possible=0;
  for(let t of tasks){
    let raw=taskMarks[learnerMarkKey(term,subject,cls,l)+'|'+t.id];
    if(raw!==undefined && raw!==''){ got+=Number(raw); possible+=Number(t.outOf); }
  }
  if(possible===0){ return ''; }
  return Math.round(got/possible*100);
}
function markCombos(){
  let t=(typeof currentTeacher==='function')?currentTeacher():null;
  let combos=[], seen={};
  function add(subject,grade,cls){
    let key=subject+'|'+grade+'|'+cls;
    if(!seen[key]){ seen[key]=true; combos.push({subject:subject,grade:grade,cls:cls,key:key}); }
  }
  if(t){
    for(let e of teacherSubjectEntries(t)){
      let classes=(!e.classes||e.classes.indexOf('All Classes')!==-1)?getClassesForGrade(e.grade):e.classes;
      for(let c of classes){ add(e.subject,e.grade,c); }
    }
  } else {
    for(let cls in CLASS_ALLOCATION){
      let grade='Grade '+cls.replace(/[A-Z]/g,'');
      MAJORS.forEach(function(s){ add(s,grade,cls); });
      CLASS_ALLOCATION[cls].forEach(function(group){
        group.forEach(function(s){ add(s,grade,cls); });
      });
    }
    ['8A','8B','9A','9B'].forEach(function(cls){
      let grade='Grade '+cls.replace(/[A-Z]/g,'');
      SUBJECTS_BY_PHASE["GET Phase - Grade 8-9"].forEach(function(s){ add(s,grade,cls); });
    });
  }
  return combos;
}
function markLearners(combo){
  return learners.filter(function(l){
    return (l.status||'Active')==='Active' && getLearnerClass(l)===combo.cls &&
      getLearnerSubjects(l).indexOf(combo.subject)!==-1;
  }).sort(function(a,b){ return (a.surname+' '+a.name).localeCompare(b.surname+' '+b.name); });
}
function currentCombo(){
  return markCombos().filter(function(c){return c.key===markCombo;})[0];
}
function showMarksheet(){
  let combos=markCombos();
  if(!markCombo || !combos.some(function(c){return c.key===markCombo;})){
    markCombo=combos.length?combos[0].key:'';
  }
  let combo=currentCombo();
  document.getElementById('dashboard').style.display='none';
  let page=document.getElementById('page'); page.style.display='block'; window.scrollTo(0,0);

  let html=backBtn()+'<h2>📝 Teachers Marksheet</h2>';
  html+='<div style="background:#E8F5E9;padding:15px;border-radius:12px;">';
  html+='<label><b>Term:</b></label><br><select onchange="markTerm=this.value;showMarksheet()" style="width:100%;padding:10px;">';
  ['Term 1','Term 2','Term 3','Term 4'].forEach(function(term){
    html+='<option '+(term===markTerm?'selected':'')+'>'+term+'</option>';
  });
  html+='</select><br><br>';
  html+='<label><b>Subject + Class:</b></label><br><select onchange="markCombo=this.value;showMarksheet()" style="width:100%;padding:10px;">';
  combos.forEach(function(c){
    html+='<option value="'+c.key+'" '+(c.key===markCombo?'selected':'')+'>'+c.subject+' - '+c.cls+'</option>';
  });
  html+='</select></div><br>';

  if(!combo){
    html+='<p>No subjects allocated to you yet. Ask Admin to check your Teacher Profile.</p>';
    page.innerHTML=html; return;
  }

  let tasks=tasksFor(markTerm,combo.subject,combo.cls);
  let list=markLearners(combo);

  html+='<div style="background:#FFF3E0;padding:15px;border-radius:12px;"><h3>Add Task / Test</h3>';
  html+='<input id="taskName" placeholder="Task name e.g. Test 1" style="width:100%;padding:10px;margin:5px 0;">';
  html+='<input id="taskOutOf" type="number" min="1" placeholder="Out of e.g. 50" style="width:100%;padding:10px;margin:5px 0;">';
  html+='<button onclick="addMarkTask()" style="background:#F57C00;color:white;border:none;padding:12px 25px;border-radius:20px;">+ Add Task</button>';
  html+='<p style="color:#555;font-size:13px;">Example: Test 1 out of 50. Learner gets 40, it converts to 80/100. Add a second task, both combine into one final mark out of 100% for the schedule.</p></div><br>';

  html+='<h3 style="background:#2E7D32;color:white;padding:10px;border-radius:8px;">'+markTerm+' - '+combo.subject+' - '+combo.cls+' ('+list.length+' learners, '+tasks.length+' tasks)</h3>';
  html+='<button onclick="printMarksheet()" style="background:#000;color:white;border:none;padding:10px 20px;border-radius:20px;">Print Marksheet</button><br><br>';

  if(list.length===0){
    html+='<p>No learners registered for '+combo.subject+' in '+combo.cls+' yet.</p>';
  } else if(tasks.length===0){
    html+='<p>No tasks yet. Add your first task above, e.g. Test 1 out of 50.</p>';
  } else {
    html+='<div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;background:white;text-align:center;font-size:14px;">';
    html+='<tr style="background:#2E7D32;color:white;"><th style="padding:8px;">No.</th><th style="padding:8px;">Surname</th><th style="padding:8px;">Name</th>';
    tasks.forEach(function(t){
      html+='<th style="padding:8px;">'+t.name+'<br><small>Raw / '+t.outOf+'</small><br><button onclick="deleteMarkTask(\''+t.id+'\')" style="background:#D32F2F;color:white;border:none;border-radius:10px;padding:2px 10px;">Delete</button></th>';
    });
    html+='<th style="padding:8px;background:#1B5E20;">Final / 100<br><small>To Schedule</small></th><th style="padding:8px;">Level</th></tr>';

    let total=0, captured=0;
    list.forEach(function(l,i){
      let final=termMark(markTerm,combo.subject,combo.cls,l);
      if(final!==''){ total+=final; captured++; }
      html+='<tr><td style="padding:8px;">'+(i+1)+'</td>'
        +'<td style="padding:8px;text-align:left;"><b>'+l.surname+'</b></td>'
        +'<td style="padding:8px;text-align:left;">'+l.name+'</td>';
      tasks.forEach(function(t){
        let key=learnerMarkKey(markTerm,combo.subject,combo.cls,l)+'|'+t.id;
        let raw=(taskMarks[key]!==undefined)?taskMarks[key]:'';
        let converted=(raw==='')?'-':Math.round(Number(raw)/Number(t.outOf)*100);
        html+='<td style="padding:6px;"><input type="number" min="0" max="'+t.outOf+'" value="'+raw+'" data-key="'+key.replace(/"/g,'&quot;')+'" data-outof="'+t.outOf+'" onchange="saveTaskMark(this)" style="width:70px;padding:8px;text-align:center;font-size:16px;"></td>';
      });
      html+='<td style="padding:8px;font-weight:bold;font-size:17px;background:#E8F5E9;">'+(final===''?' - ':final)+'</td>'
        +'<td style="padding:8px;font-weight:bold;">'+markLevel(final)+'</td></tr>';
    });

    let avg=captured?Math.round(total/captured*10)/10:'-';
    html+='<tr style="background:#E8F5E9;font-weight:bold;"><td colspan="'+(3+tasks.length)+'" style="padding:8px;">Class Average - Final ('+captured+' / '+list.length+' learners)</td><td style="padding:8px;">'+avg+'</td><td style="padding:8px;">'+markLevel(avg)+'</td></tr>';
    html+='</table></div>';
    html+='<p style="color:#555;">Final = all tasks combined, converted to 100%. That Final is what goes to the schedule.</p>';
  }
  page.innerHTML=html;
}
function addMarkTask(){
  let combo=currentCombo(); if(!combo){ return; }
  let name=document.getElementById('taskName').value.trim();
  let outOf=Number(document.getElementById('taskOutOf').value);
  if(!name){ alert('Type task name e.g. Test 1'); return; }
  if(!outOf||outOf<1){ alert('Type what the task is out of e.g. 50'); return; }
  let key=markSheetKey(markTerm,combo.subject,combo.cls);
  if(!markTasks[key]){ markTasks[key]=[]; }
  markTasks[key].push({id:'t'+Date.now(),name:name,outOf:outOf});
  saveMarkData();
  showMarksheet();
}
function deleteMarkTask(id){
  let combo=currentCombo(); if(!combo){ return; }
  if(!confirm('Delete this task and all its marks?')){ return; }
  let key=markSheetKey(markTerm,combo.subject,combo.cls);
  markTasks[key]=(markTasks[key]||[]).filter(function(t){ return t.id!==id; });
  for(let k in taskMarks){ if(k.slice(-id.length-1)==='|'+id){ delete taskMarks[k]; } }
  saveMarkData();
  showMarksheet();
}
function saveTaskMark(el){
  let key=el.dataset.key;
  let outOf=Number(el.dataset.outof);
  let val=el.value.trim();
  if(val===''){ delete taskMarks[key]; saveMarkData(); showMarksheet(); return; }
  let n=Number(val);
  if(isNaN(n)||n<0||n>outOf){ alert('Mark must be between 0 and '+outOf); showMarksheet(); return; }
  taskMarks[key]=n;
  saveMarkData();
  showMarksheet();
}
function printMarksheet(){
  let combo=currentCombo(); if(!combo){ return; }
  let tasks=tasksFor(markTerm,combo.subject,combo.cls);
  let list=markLearners(combo);
  let h='<table><tr><th>No.</th><th>Surname</th><th>Name</th>';
  tasks.forEach(function(t){ h+='<th>'+t.name+' / '+t.outOf+'</th>'; });
  h+='<th>Final / 100</th><th>Level</th></tr>';
  let total=0,captured=0;
  list.forEach(function(l,i){
    let final=termMark(markTerm,combo.subject,combo.cls,l);
    if(final!==''){ total+=final; captured++; }
    h+='<tr><td>'+(i+1)+'</td><td>'+l.surname+'</td><td>'+l.name+'</td>';
    tasks.forEach(function(t){
      let raw=taskMarks[learnerMarkKey(markTerm,combo.subject,combo.cls,l)+'|'+t.id];
      h+='<td>'+(raw!==undefined?raw:'-')+'</td>';
    });
    h+='<td><b>'+(final===''?' - ':final)+'</b></td><td>'+markLevel(final)+'</td></tr>';
  });
  let avg=captured?Math.round(total/captured*10)/10:'-';
  h+='<tr><td colspan="'+(3+tasks.length)+'"><b>Class Average - Final</b></td><td><b>'+avg+'</b></td><td><b>'+markLevel(avg)+'</b></td></tr></table>';
  openPrint('Marksheet - '+markTerm+' - '+combo.subject+' - '+combo.cls,h);
}
let origShowSectionMark=showSection;
showSection=function(name){
  if(name==='marksheet'){ showMarksheet(); return; }
  origShowSectionMark(name);
};
setInterval(function(){
  let dash=document.getElementById('dashboard');
  if(dash && !document.getElementById('marksheetCard')){
    let card=document.createElement('div');
    card.id='marksheetCard';
    card.style.cssText='background:#2E7D32;color:white;padding:20px;border-radius:15px;text-align:center;cursor:pointer;font-weight:bold;';
    card.innerHTML='📝<br>Teachers Marksheet';
    card.onclick=function(){ showSection('marksheet'); };
    dash.appendChild(card);
  }
},500);
// SCHEDULE: PER GRADE, GENERATED FROM MARKSHEET FINAL MARKS
let schedTerm='Term 1';
let schedGrade='Grade 8';
function scheduleSubjects(grade,list){
  let order=[];
  if(grade==='Grade 8'||grade==='Grade 9'){
    order=SUBJECTS_BY_PHASE["GET Phase - Grade 8-9"].slice();
  } else {
    order=MAJORS.slice();
    getClassesForGrade(grade).forEach(function(cls){
      (CLASS_ALLOCATION[cls]||[]).forEach(function(group){
        group.forEach(function(s){ if(order.indexOf(s)===-1){ order.push(s); } });
      });
    });
  }
  return order.filter(function(s){
    return list.some(function(l){ return getLearnerSubjects(l).indexOf(s)!==-1; });
  });
}
function shortSubject(s){
  let map={"Xitsonga HL":"Xitsonga","English FAL":"English","Physical Sciences":"Phys Sci",
    "Life Sciences":"Life Sci","Agricultural Sciences":"Agric","Accounting":"Acc",
    "Geography":"Geog","History":"Hist","Tourism":"Tour","Natural Sciences":"Nat Sci",
    "Technology":"Tech","Creative Arts":"C Arts","Economic Management Sciences":"EMS",
    "HSS(History)":"HSS Hist","HSS(Geography)":"HSS Geog","Maths":"Maths","LO":"LO","CAT":"CAT"};
  return map[s]||s;
}
function scheduleData(){
  let list=learners.filter(function(l){
    return (l.status||'Active')==='Active' && l.grade===schedGrade;
  }).sort(function(a,b){ return (a.surname+' '+a.name).localeCompare(b.surname+' '+b.name); });
  let subjects=scheduleSubjects(schedGrade,list);
  let rows=list.map(function(l){
    let marks={}, total=0, count=0, expected=0;
    subjects.forEach(function(s){
      if(getLearnerSubjects(l).indexOf(s)===-1){ marks[s]=null; return; }
      expected++;
      let m=termMark(schedTerm,s,getLearnerClass(l),l);
      marks[s]=(m==='')?null:m;
      if(m!==''){ total+=m; count++; }
    });
    return {learner:l,marks:marks,total:total,count:count,expected:expected,
      average:count?Math.round(total/count*10)/10:null};
  });
  let ranked=rows.filter(function(r){ return r.average!==null; })
    .slice().sort(function(a,b){ return b.average-a.average; });
  ranked.forEach(function(r,i){
    r.position=(i>0 && ranked[i-1].average===r.average)?ranked[i-1].position:i+1;
  });
  let subjectAvg={};
  subjects.forEach(function(s){
    let vals=rows.map(function(r){return r.marks[s];}).filter(function(m){return m!==null;});
    subjectAvg[s]=vals.length?Math.round(vals.reduce(function(a,b){return a+b;},0)/vals.length*10)/10:null;
  });
  return {list:list,subjects:subjects,rows:rows,subjectAvg:subjectAvg};
}
function scheduleTableHtml(){
  let d=scheduleData();
  if(d.list.length===0){ return '<p>No learners in '+schedGrade+' yet.</p>'; }
  let h='<div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;background:white;text-align:center;font-size:12px;">';
  h+='<tr style="background:#4527A0;color:white;"><th style="padding:6px;">No.</th><th style="padding:6px;">Surname</th><th style="padding:6px;">Name</th>';
  d.subjects.forEach(function(s){ h+='<th style="padding:6px;">'+shortSubject(s)+'</th>'; });
  h+='<th style="padding:6px;">Total</th><th style="padding:6px;">Average %</th><th style="padding:6px;">Position</th></tr>';

  d.rows.forEach(function(r,i){
    let incomplete=r.count<r.expected;
    h+='<tr><td style="padding:6px;">'+(i+1)+'</td>'
      +'<td style="padding:6px;text-align:left;"><b>'+r.learner.surname+'</b></td>'
      +'<td style="padding:6px;text-align:left;">'+r.learner.name+'</td>';
    d.subjects.forEach(function(s){
      let m=r.marks[s];
      if(m===null){
        let does=getLearnerSubjects(r.learner).indexOf(s)!==-1;
        h+='<td style="padding:6px;color:#bbb;">'+(does?'-':'')+'</td>';
      } else {
        h+='<td style="padding:6px;'+(m<30?'background:#FFEBEE;color:#D32F2F;font-weight:bold;':'')+'">'+m+'<br><small>L'+markLevel(m)+'</small></td>';
      }
    });
    h+='<td style="padding:6px;font-weight:bold;">'+(r.count?r.total:'-')+'</td>'
      +'<td style="padding:6px;font-weight:bold;background:#EDE7F6;">'+(r.average===null?'-':r.average+(incomplete?' *':''))+'</td>'
      +'<td style="padding:6px;font-weight:bold;">'+(r.position||'-')+'</td></tr>';
  });

  h+='<tr style="background:#EDE7F6;font-weight:bold;"><td colspan="3" style="padding:6px;">Grade Average</td>';
  d.subjects.forEach(function(s){
    let a=d.subjectAvg[s];
    h+='<td style="padding:6px;">'+(a===null?'-':a)+'</td>';
  });
  let avgs=d.rows.map(function(r){return r.average;}).filter(function(a){return a!==null;});
  let overall=avgs.length?Math.round(avgs.reduce(function(a,b){return a+b;},0)/avgs.length*10)/10:'-';
  h+='<td style="padding:6px;">-</td><td style="padding:6px;">'+overall+'</td><td style="padding:6px;">-</td></tr>';
  h+='</table></div>';
  h+='<p style="color:#555;font-size:13px;">* Average not complete, some subject marks still missing. Blank cell = learner does not do that subject. - = mark not captured yet. Red = below 30.</p>';
  return h;
}
function showSchedule(){
  document.getElementById('dashboard').style.display='none';
  let page=document.getElementById('page'); page.style.display='block'; window.scrollTo(0,0);
  let html=backBtn()+'<h2>📊 Schedule</h2>';
  html+='<div style="background:#EDE7F6;padding:15px;border-radius:12px;">';
  html+='<label><b>Term:</b></label><br><select onchange="schedTerm=this.value;showSchedule()" style="width:100%;padding:10px;">';
  ['Term 1','Term 2','Term 3','Term 4'].forEach(function(term){
    html+='<option '+(term===schedTerm?'selected':'')+'>'+term+'</option>';
  });
  html+='</select><br><br>';
  html+='<label><b>Grade:</b></label><br><select onchange="schedGrade=this.value;showSchedule()" style="width:100%;padding:10px;">';
  ['Grade 8','Grade 9','Grade 10','Grade 11','Grade 12'].forEach(function(g){
    html+='<option '+(g===schedGrade?'selected':'')+'>'+g+'</option>';
  });
  html+='</select></div><br>';
  html+='<h3 style="background:#4527A0;color:white;padding:10px;border-radius:8px;">SCHEDULE - '+schedTerm+' - '+schedGrade+'</h3>';
  html+='<button onclick="printSchedule()" style="background:#000;color:white;border:none;padding:10px 20px;border-radius:20px;">Print Schedule</button><br><br>';
  html+=scheduleTableHtml();
  page.innerHTML=html;
}
function printSchedule(){
  let body=scheduleTableHtml().replace(/<p[^>]*>Percentage =[\s\S]*?<\/p>/,'');
  openPrint('Schedule - '+schedTerm+' - '+schedGrade, body);
}
let origShowSectionSched=showSection;
showSection=function(name){
  if(name==='schedule'){ showSchedule(); return; }
  origShowSectionSched(name);
};
setInterval(function(){
  let dash=document.getElementById('dashboard');
  if(dash && !document.getElementById('scheduleCard')){
    let card=document.createElement('div');
    card.id='scheduleCard';
    card.style.cssText='background:#4527A0;color:white;padding:20px;border-radius:15px;text-align:center;cursor:pointer;font-weight:bold;';
    card.innerHTML='📊<br>Schedule';
    card.onclick=function(){ showSection('schedule'); };
    dash.appendChild(card);
  }
},500);
// SCHEDULE DOWNLOAD: EXCEL (CSV) FILE
function downloadSchedule(){
  let d=scheduleData();
  if(d.list.length===0){ alert('No learners in '+schedGrade+' yet.'); return; }
  function csvCell(v){
    v=(v===null||v===undefined)?'':String(v);
    return '"'+v.replace(/"/g,'""')+'"';
  }
  let lines=[];
  lines.push(csvCell('SCHEDULE - '+schedTerm+' - '+schedGrade));
  lines.push('');
  let header=['No.','Surname','Name'];
  d.subjects.forEach(function(s){ header.push(s); header.push(s+' Level'); });
  header.push('Total','Average %','Position');
  lines.push(header.map(csvCell).join(','));

  d.rows.forEach(function(r,i){
    let row=[i+1,r.learner.surname,r.learner.name];
    d.subjects.forEach(function(s){
      let m=r.marks[s];
      row.push(m===null?'':m);
      row.push(m===null?'':markLevel(m));
    });
    row.push(r.count?r.total:'', r.average===null?'':r.average, r.position||'');
    lines.push(row.map(csvCell).join(','));
  });

  let avgRow=['','','Grade Average'];
  d.subjects.forEach(function(s){
    let a=d.subjectAvg[s];
    avgRow.push(a===null?'':a,'');
  });
  let avgs=d.rows.map(function(r){return r.average;}).filter(function(a){return a!==null;});
  let overall=avgs.length?Math.round(avgs.reduce(function(a,b){return a+b;},0)/avgs.length*10)/10:'';
  avgRow.push('',overall,'');
  lines.push(avgRow.map(csvCell).join(','));

  let blob=new Blob(['\uFEFF'+lines.join('\n')],{type:'text/csv;charset=utf-8;'});
  let url=URL.createObjectURL(blob);
  let a=document.createElement('a');
  a.href=url;
  a.download='Schedule_'+schedTerm.replace(' ','')+'_'+schedGrade.replace(' ','')+'.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
// Download button next to Print Schedule
setInterval(function(){
  let btn=document.querySelector('button[onclick="printSchedule()"]');
  if(btn && !document.getElementById('downloadScheduleBtn')){
    let b=document.createElement('button');
    b.id='downloadScheduleBtn';
    b.textContent='⬇️ Download Schedule (Excel)';
    b.style.cssText='background:#2E7D32;color:white;border:none;padding:10px 20px;border-radius:20px;margin-left:8px;';
    b.onclick=downloadSchedule;
    btn.parentNode.insertBefore(b,btn.nextSibling);
  }
},500);
// SCHEDULE DOWNLOAD: REAL EXCEL TABLE, ALREADY FORMATTED
function downloadSchedule(){
  let d=scheduleData();
  if(d.list.length===0){ alert('No learners in '+schedGrade+' yet.'); return; }
  let cols=3+(d.subjects.length*2)+3;
  let h='<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body>';
  h+='<table border="1" style="border-collapse:collapse;font-family:Arial;font-size:12px;text-align:center;">';
  h+='<tr><td colspan="'+cols+'" style="background:#4527A0;color:white;font-size:16px;font-weight:bold;padding:10px;">SCHEDULE - '+schedTerm+' - '+schedGrade+'</td></tr>';
  h+='<tr style="background:#4527A0;color:white;font-weight:bold;">';
  h+='<td>No.</td><td>Surname</td><td>Name</td>';
  d.subjects.forEach(function(s){ h+='<td>'+s+'</td><td>Level</td>'; });
  h+='<td>Total</td><td>Average %</td><td>Position</td></tr>';

  d.rows.forEach(function(r,i){
    h+='<tr><td>'+(i+1)+'</td><td style="text-align:left;"><b>'+r.learner.surname+'</b></td><td style="text-align:left;">'+r.learner.name+'</td>';
    d.subjects.forEach(function(s){
      let m=r.marks[s];
      if(m===null){ h+='<td></td><td></td>'; }
      else {
        let style=(m<30)?' style="background:#FFEBEE;color:#D32F2F;font-weight:bold;"':'';
        h+='<td'+style+'>'+m+'</td><td>'+markLevel(m)+'</td>';
      }
    });
    h+='<td><b>'+(r.count?r.total:'')+'</b></td>'
      +'<td style="background:#EDE7F6;"><b>'+(r.average===null?'':r.average)+'</b></td>'
      +'<td><b>'+(r.position||'')+'</b></td></tr>';
  });

  h+='<tr style="background:#EDE7F6;font-weight:bold;"><td colspan="3">Grade Average</td>';
  d.subjects.forEach(function(s){
    let a=d.subjectAvg[s];
    h+='<td>'+(a===null?'':a)+'</td><td></td>';
  });
  let avgs=d.rows.map(function(r){return r.average;}).filter(function(a){return a!==null;});
  let overall=avgs.length?Math.round(avgs.reduce(function(a,b){return a+b;},0)/avgs.length*10)/10:'';
  h+='<td></td><td>'+overall+'</td><td></td></tr>';
  h+='</table></body></html>';

  let blob=new Blob(['\uFEFF'+h],{type:'application/vnd.ms-excel;charset=utf-8;'});
  let url=URL.createObjectURL(blob);
  let a=document.createElement('a');
  a.href=url;
  a.download='Schedule_'+schedTerm.replace(' ','')+'_'+schedGrade.replace(' ','')+'.xls';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
// SCHEDULE FIX: ONE LEVEL AFTER TOTAL, HSS = ONE SUBJECT
function scheduleSubjects(grade,list){
  let order=[];
  if(grade==='Grade 8'||grade==='Grade 9'){
    order=["Maths","English FAL","Xitsonga HL","Natural Sciences","Technology",
      "Creative Arts","Economic Management Sciences","HSS","LO"];
  } else {
    order=MAJORS.slice();
    getClassesForGrade(grade).forEach(function(cls){
      (CLASS_ALLOCATION[cls]||[]).forEach(function(group){
        group.forEach(function(s){ if(order.indexOf(s)===-1){ order.push(s); } });
      });
    });
  }
  return order.filter(function(s){
    if(s==='HSS'){
      return list.some(function(l){
        let subs=getLearnerSubjects(l);
        return subs.indexOf('HSS(History)')!==-1 || subs.indexOf('HSS(Geography)')!==-1;
      });
    }
    return list.some(function(l){ return getLearnerSubjects(l).indexOf(s)!==-1; });
  });
}
function scheduleMark(l,s){
  if(s==='HSS'){
    let hist=termMark(schedTerm,'HSS(History)',getLearnerClass(l),l);
    let geog=termMark(schedTerm,'HSS(Geography)',getLearnerClass(l),l);
    let vals=[hist,geog].filter(function(m){ return m!==''; });
    if(vals.length===0){ return null; }
    return Math.round(vals.reduce(function(a,b){return a+b;},0)/vals.length);
  }
  let m=termMark(schedTerm,s,getLearnerClass(l),l);
  return (m==='')?null:m;
}
function learnerDoesSubject(l,s){
  let subs=getLearnerSubjects(l);
  if(s==='HSS'){ return subs.indexOf('HSS(History)')!==-1 || subs.indexOf('HSS(Geography)')!==-1; }
  return subs.indexOf(s)!==-1;
}
function scheduleData(){
  let list=learners.filter(function(l){
    return (l.status||'Active')==='Active' && l.grade===schedGrade;
  }).sort(function(a,b){ return (a.surname+' '+a.name).localeCompare(b.surname+' '+b.name); });
  let subjects=scheduleSubjects(schedGrade,list);
  let rows=list.map(function(l){
    let marks={}, total=0, count=0, expected=0;
    subjects.forEach(function(s){
      if(!learnerDoesSubject(l,s)){ marks[s]=null; return; }
      expected++;
      let m=scheduleMark(l,s);
      marks[s]=m;
      if(m!==null){ total+=m; count++; }
    });
    let gradeNum=parseInt(String(schedGrade).replace(/\D/g,''))||0;
    let outOf=(gradeNum===8||gradeNum===9)?900:700;
    let percentage=Math.round(total/outOf*1000)/10;
    let below30=0, xit=null, eng=null;
    subjects.forEach(function(s){
      if(!learnerDoesSubject(l,s)){ return; }
      let m=(marks[s]===null)?0:marks[s];
      if(/xitsonga/i.test(s)){ xit=m; }
      if(/english/i.test(s)){ eng=m; }
      if(m<30){ below30++; }
    });
    let result=((xit===null||xit>=30)&&(eng===null||eng>=30)&&below30<=1)?'Pass':'Fail';
    return {learner:l,marks:marks,total:total,count:count,expected:expected,
      percentage:percentage,average:percentage,result:result};
  });
  rows.sort(function(a,b){
    if(b.percentage!==a.percentage){ return b.percentage-a.percentage; }
    return (a.learner.surname+' '+a.learner.name).localeCompare(b.learner.surname+' '+b.learner.name);
  });
  rows.forEach(function(r,i){
    r.position=(i>0 && rows[i-1].percentage===r.percentage)?rows[i-1].position:i+1;
  });
  let passCount=rows.filter(function(r){ return r.result==='Pass'; }).length;
  let passPct=rows.length?Math.round(passCount/rows.length*1000)/10:null;
  let subjectAvg={};
  subjects.forEach(function(s){
    let vals=rows.map(function(r){return r.marks[s];}).filter(function(m){return m!==null;});
    subjectAvg[s]=vals.length?Math.round(vals.reduce(function(a,b){return a+b;},0)/vals.length*10)/10:null;
  });
  return {list:list,subjects:subjects,rows:rows,subjectAvg:subjectAvg,passCount:passCount,passPct:passPct};
}
function scheduleTableHtml(){
  let d=scheduleData();
  if(d.list.length===0){ return '<p>No learners in '+schedGrade+' yet.</p>'; }
  let h='<div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;background:white;text-align:center;font-size:12px;">';
  h+='<tr style="background:#4527A0;color:white;"><th style="padding:6px;">No.</th><th style="padding:6px;">Surname</th><th style="padding:6px;">Name</th>';
  d.subjects.forEach(function(s){ h+='<th style="padding:6px;">'+shortSubject(s)+'</th>'; });
  h+='<th style="padding:6px;">Total</th><th style="padding:6px;">Percentage</th><th style="padding:6px;">Result</th><th style="padding:6px;">Position</th></tr>';
  d.rows.forEach(function(r,i){
    let incomplete=r.count<r.expected;
    h+='<tr><td style="padding:6px;">'+(i+1)+'</td>'
      +'<td style="padding:6px;text-align:left;"><b>'+r.learner.surname+'</b></td>'
      +'<td style="padding:6px;text-align:left;">'+r.learner.name+'</td>';
    d.subjects.forEach(function(s){
      let m=r.marks[s];
      if(m===null){
        h+='<td style="padding:6px;color:#bbb;">'+(learnerDoesSubject(r.learner,s)?'-':'')+'</td>';
      } else {
        h+='<td style="padding:6px;'+(m<30?'background:#FFEBEE;color:#D32F2F;font-weight:bold;':'')+'">'+m+'</td>';
      }
    });
    h+='<td style="padding:6px;font-weight:bold;">'+r.total+'</td>'
      +'<td style="padding:6px;font-weight:bold;background:#EDE7F6;">'+r.percentage+'%'+(incomplete?' *':'')+'</td>'
      +'<td style="padding:6px;font-weight:bold;color:'+(r.result==='Pass'?'green':'red')+';">'+r.result+'</td>'
      +'<td style="padding:6px;font-weight:bold;">'+(r.position||'-')+'</td></tr>';
  });
  h+='<tr style="background:#EDE7F6;font-weight:bold;"><td colspan="3" style="padding:6px;">Grade Average</td>';
  d.subjects.forEach(function(s){
    let a=d.subjectAvg[s];
    h+='<td style="padding:6px;">'+(a===null?'-':a)+'</td>';
  });
  h+='<td style="padding:6px;">-</td><td style="padding:6px;">'+(d.passPct===null?'-':d.passPct+'%')+'</td><td style="padding:6px;">-</td><td style="padding:6px;">-</td></tr>';
  h+='</table></div>';
  h+='<p style="color:#555;font-size:13px;">Percentage = Total / '+(schedGrade==='Grade 8'||schedGrade==='Grade 9'?900:700)+' x 100. Bottom % = % Pass ('+d.passCount+' of '+d.rows.length+' passed). Pass: Xitsonga 30+, English 30+, only one subject below 30. - = no mark, counts 0. Blank = subject not taken.</p>';
  return h;
}
function downloadSchedule(){
  let d=scheduleData();
  if(d.list.length===0){ alert('No learners in '+schedGrade+' yet.'); return; }
  let cols=3+d.subjects.length+4;
  let h='<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body>';
  h+='<table border="1" style="border-collapse:collapse;font-family:Arial;font-size:12px;text-align:center;">';
  h+='<tr><td colspan="'+cols+'" style="background:#4527A0;color:white;font-size:16px;font-weight:bold;padding:10px;">SCHEDULE - '+schedTerm+' - '+schedGrade+'</td></tr>';
  h+='<tr style="background:#4527A0;color:white;font-weight:bold;"><td>No.</td><td>Surname</td><td>Name</td>';
  d.subjects.forEach(function(s){ h+='<td>'+s+'</td>'; });
  h+='<td>Total</td><td>Percentage</td><td>Result</td><td>Position</td></tr>';
  d.rows.forEach(function(r,i){
    h+='<tr><td>'+(i+1)+'</td><td style="text-align:left;"><b>'+r.learner.surname+'</b></td><td style="text-align:left;">'+r.learner.name+'</td>';
    d.subjects.forEach(function(s){
      let m=r.marks[s];
      if(m===null){ h+='<td>'+(learnerDoesSubject(r.learner,s)?'-':'')+'</td>'; }
      else { h+='<td'+(m<30?' style="background:#FFEBEE;color:#D32F2F;font-weight:bold;"':'')+'>'+m+'</td>'; }
    });
    h+='<td><b>'+r.total+'</b></td>'
      +'<td style="background:#EDE7F6;"><b>'+r.percentage+'%</b></td>'
      +'<td><b>'+r.result+'</b></td>'
      +'<td><b>'+(r.position||'')+'</b></td></tr>';
  });
  h+='<tr style="background:#EDE7F6;font-weight:bold;"><td colspan="3">Grade Average</td>';
  d.subjects.forEach(function(s){
    let a=d.subjectAvg[s];
    h+='<td>'+(a===null?'':a)+'</td>';
  });
  h+='<td></td><td>'+(d.passPct===null?'':d.passPct+'%')+'</td><td></td><td></td></tr>';
  h+='</table></body></html>';
  let blob=new Blob(['\uFEFF'+h],{type:'application/vnd.ms-excel;charset=utf-8;'});
  let url=URL.createObjectURL(blob);
  let a=document.createElement('a');
  a.href=url;
  a.download='Schedule_'+schedTerm.replace(' ','')+'_'+schedGrade.replace(' ','')+'.xls';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
function scheduleData(){
  let list=learners.filter(function(l){
    return (l.status||'Active')==='Active' && l.grade===schedGrade;
  }).sort(function(a,b){ return (a.surname+' '+a.name).localeCompare(b.surname+' '+b.name); });
  let subjects=scheduleSubjects(schedGrade,list);
  let rows=list.map(function(l){
    let marks={}, total=0, count=0, expected=0;
    subjects.forEach(function(s){
      if(!learnerDoesSubject(l,s)){ marks[s]=null; return; }
      expected++;
      let m=scheduleMark(l,s);
      marks[s]=m;
      if(m!==null){ total+=m; count++; }
    });
    let gradeNum=parseInt(String(schedGrade).replace(/\D/g,''))||0;
    let outOf=(gradeNum===8||gradeNum===9)?900:700;
    let percentage=count?Math.round(total/outOf*1000)/10:null;
    let below30=0, xit=null, eng=null;
    subjects.forEach(function(s){
      if(!learnerDoesSubject(l,s)){ return; }
      let m=(marks[s]===null)?0:marks[s];
      if(/xitsonga/i.test(s)){ xit=m; }
      if(/english/i.test(s)){ eng=m; }
      if(m<30){ below30++; }
    });
    let result=!count?'-':(((xit===null||xit>=30)&&(eng===null||eng>=30)&&below30<=1)?'Pass':'Fail');
    return {learner:l,marks:marks,total:total,count:count,expected:expected,
      percentage:percentage,average:percentage,result:result};
  });
  rows.sort(function(a,b){
    if(a.percentage===null && b.percentage===null){
      return (a.learner.surname+' '+a.learner.name).localeCompare(b.learner.surname+' '+b.learner.name);
    }
    if(a.percentage===null){ return 1; }
    if(b.percentage===null){ return -1; }
    if(b.percentage!==a.percentage){ return b.percentage-a.percentage; }
    return (a.learner.surname+' '+a.learner.name).localeCompare(b.learner.surname+' '+b.learner.name);
  });
  let ranked=rows.filter(function(r){ return r.percentage!==null; });
  ranked.forEach(function(r,i){
    r.position=(i>0 && ranked[i-1].percentage===r.percentage)?ranked[i-1].position:i+1;
  });
  rows.forEach(function(r){ if(r.percentage===null){ r.position='-'; } });
  let withMarks=rows.filter(function(r){ return r.count>0; });
  let passCount=withMarks.filter(function(r){ return r.result==='Pass'; }).length;
  let passPct=withMarks.length?Math.round(passCount/withMarks.length*1000)/10:null;
  let subjectAvg={};
  subjects.forEach(function(s){
    let vals=rows.map(function(r){return r.marks[s];}).filter(function(m){return m!==null;});
    subjectAvg[s]=vals.length?Math.round(vals.reduce(function(a,b){return a+b;},0)/vals.length*10)/10:null;
  });
  return {list:list,subjects:subjects,rows:rows,subjectAvg:subjectAvg,passCount:passCount,passPct:passPct};
}
function scheduleTableHtml(){
  let d=scheduleData();
  if(d.list.length===0){ return '<p>No learners in '+schedGrade+' yet.</p>'; }
  let h='<div style="overflow-x:auto;"><table border="1" style="width:100%;border-collapse:collapse;background:white;text-align:center;font-size:12px;">';
  h+='<tr style="background:#4527A0;color:white;"><th style="padding:6px;">No.</th><th style="padding:6px;">Surname</th><th style="padding:6px;">Name</th>';
  d.subjects.forEach(function(s){ h+='<th style="padding:6px;">'+shortSubject(s)+'</th>'; });
  h+='<th style="padding:6px;">Total</th><th style="padding:6px;">Percentage</th><th style="padding:6px;">Result</th><th style="padding:6px;">Position</th></tr>';
  d.rows.forEach(function(r,i){
    let incomplete=r.count<r.expected;
    h+='<tr><td style="padding:6px;">'+(i+1)+'</td>'
      +'<td style="padding:6px;text-align:left;"><b>'+r.learner.surname+'</b></td>'
      +'<td style="padding:6px;text-align:left;">'+r.learner.name+'</td>';
    d.subjects.forEach(function(s){
      let m=r.marks[s];
      if(m===null){
        h+='<td style="padding:6px;color:#bbb;">'+(learnerDoesSubject(r.learner,s)?'-':'')+'</td>';
      } else {
        h+='<td style="padding:6px;'+(m<30?'background:#FFEBEE;color:#D32F2F;font-weight:bold;':'')+'">'+m+'</td>';
      }
    });
    h+='<td style="padding:6px;font-weight:bold;">'+(r.count?r.total:'-')+'</td>'
      +'<td style="padding:6px;font-weight:bold;background:#EDE7F6;">'+(r.percentage===null?'-':r.percentage+'%'+(incomplete?' *':''))+'</td>'
      +'<td style="padding:6px;font-weight:bold;color:'+(r.result==='Pass'?'green':r.result==='Fail'?'red':'#333')+';">'+r.result+'</td>'
      +'<td style="padding:6px;font-weight:bold;">'+(r.position||'-')+'</td></tr>';
  });
  h+='<tr style="background:#EDE7F6;font-weight:bold;"><td colspan="3" style="padding:6px;">Grade Average</td>';
  d.subjects.forEach(function(s){
    let a=d.subjectAvg[s];
    h+='<td style="padding:6px;">'+(a===null?'-':a)+'</td>';
  });
  h+='<td style="padding:6px;">-</td><td style="padding:6px;">'+(d.passPct===null?'-':d.passPct+'%')+'</td><td style="padding:6px;">-</td><td style="padding:6px;">-</td></tr>';
  h+='</table></div>';
  h+='<p style="color:#555;font-size:13px;">Percentage = Total / '+(schedGrade==='Grade 8'||schedGrade==='Grade 9'?900:700)+' x 100. Bottom % = % Pass ('+d.passCount+' of '+d.rows.filter(function(r){return r.count>0;}).length+' passed). Pass: Xitsonga 30+, English 30+, only one subject below 30. - = no mark, counts 0. Blank = subject not taken.</p>';
  return h;
}
function downloadSchedule(){
  let d=scheduleData();
  if(d.list.length===0){ alert('No learners in '+schedGrade+' yet.'); return; }
  let cols=3+d.subjects.length+4;
  let h='<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body>';
  h+='<table border="1" style="border-collapse:collapse;font-family:Arial;font-size:12px;text-align:center;">';
  h+='<tr><td colspan="'+cols+'" style="background:#4527A0;color:white;font-size:16px;font-weight:bold;padding:10px;">SCHEDULE - '+schedTerm+' - '+schedGrade+'</td></tr>';
  h+='<tr style="background:#4527A0;color:white;font-weight:bold;"><td>No.</td><td>Surname</td><td>Name</td>';
  d.subjects.forEach(function(s){ h+='<td>'+s+'</td>'; });
  h+='<td>Total</td><td>Percentage</td><td>Result</td><td>Position</td></tr>';
  d.rows.forEach(function(r,i){
    h+='<tr><td>'+(i+1)+'</td><td style="text-align:left;"><b>'+r.learner.surname+'</b></td><td style="text-align:left;">'+r.learner.name+'</td>';
    d.subjects.forEach(function(s){
      let m=r.marks[s];
      if(m===null){ h+='<td>'+(learnerDoesSubject(r.learner,s)?'-':'')+'</td>'; }
      else { h+='<td'+(m<30?' style="background:#FFEBEE;color:#D32F2F;font-weight:bold;"':'')+'>'+m+'</td>'; }
    });
    h+='<td><b>'+(r.count?r.total:'-')+'</b></td>'
      +'<td style="background:#EDE7F6;"><b>'+(r.percentage===null?'-':r.percentage+'%')+'</b></td>'
      +'<td><b>'+r.result+'</b></td>'
      +'<td><b>'+(r.position||'-')+'</b></td></tr>';
  });
  h+='<tr style="background:#EDE7F6;font-weight:bold;"><td colspan="3">Grade Average</td>';
  d.subjects.forEach(function(s){
    let a=d.subjectAvg[s];
    h+='<td>'+(a===null?'-':a)+'</td>';
  });
  h+='<td>-</td><td>'+(d.passPct===null?'-':d.passPct+'%')+'</td><td>-</td><td>-</td></tr>';
  h+='</table></body></html>';
  let blob=new Blob(['\uFEFF'+h],{type:'application/vnd.ms-excel;charset=utf-8;'});
  let url=URL.createObjectURL(blob);
  let a=document.createElement('a');
  a.href=url;
  a.download='Schedule_'+schedTerm.replace(' ','')+'_'+schedGrade.replace(' ','')+'.xls';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
// DASHBOARD CARDS: MARKsheet AND SCHEDULE SAME AS OTHERS
setInterval(function(){
  let cards=[
    {id:'marksheetCard',icon:'📝',title:'Teachers<br>Marksheet',
     sub:'Capture Tasks<br>Marks Converted to 100',btn:'#2E7D32',section:'marksheet'},
    {id:'scheduleCard',icon:'📊',title:'Schedule',
     sub:'Term Schedule<br>Per Grade',btn:'#4527A0',section:'schedule'}
  ];
  cards.forEach(function(c){
    let card=document.getElementById(c.id);
    if(card && !card.dataset.styledSameSize){
      card.dataset.styledSameSize='1';
      card.style.cssText='background:white;color:#333;padding:25px 15px;border-radius:15px;text-align:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.08);';
      card.innerHTML='<div style="font-size:42px;line-height:1.1;">'+c.icon+'</div>'
        +'<div style="font-family:Georgia,serif;font-size:19px;font-weight:bold;color:#2F3E5C;margin:10px 0;line-height:1.25;">'+c.title+'</div>'
        +'<div style="font-family:Georgia,serif;color:#6B7686;font-size:13px;line-height:1.5;margin-bottom:15px;">'+c.sub+'</div>'
        +'<button style="background:'+c.btn+';color:white;border:none;padding:8px 30px;border-radius:25px;font-size:14px;cursor:pointer;">Open</button>';
      card.onclick=function(){ showSection(c.section); };
    }
  });
},500);
// MARKSHEET BY GRADE BY DEFAULT: NO CLASSES
function msGradeOfClass(cls){
  let m=String(cls||'').match(/^(\d+)[A-Z]$/);
  return m?('Grade '+m[1]):cls;
}
// Move old class tasks and marks to the grade, once
(function msMigrateToGrade(){
  if(localStorage.getItem('dayimani_marks_by_grade')){ return; }
  let idMap={};
  Object.keys(markTasks).forEach(function(key){
    let p=key.split('|');
    if(p.length!==3 || !/^\d+[A-Z]$/.test(p[2])){ return; }
    let gradeKey=p[0]+'|'+p[1]+'|'+msGradeOfClass(p[2]);
    if(!markTasks[gradeKey]){ markTasks[gradeKey]=[]; }
    markTasks[key].forEach(function(t){
      let existing=markTasks[gradeKey].filter(function(x){
        return x.name===t.name && Number(x.outOf)===Number(t.outOf);
      })[0];
      if(existing){ idMap[t.id]=existing.id; }
      else { markTasks[gradeKey].push(t); idMap[t.id]=t.id; }
    });
  });
  Object.keys(taskMarks).forEach(function(key){
    let p=key.split('|');
    if(p.length<5 || !/^\d+[A-Z]$/.test(p[2])){ return; }
    let taskId=p[p.length-1];
    p[2]=msGradeOfClass(p[2]);
    if(idMap[taskId]){ p[p.length-1]=idMap[taskId]; }
    taskMarks[p.join('|')]=taskMarks[key];
  });
  saveMarkData();
  localStorage.setItem('dayimani_marks_by_grade','1');
})();
// Dropdown: subject + grade, but remember teacher's classes
let origMarkCombos=markCombos;
markCombos=function(){
  let combos=[], seen={};
  origMarkCombos().forEach(function(c){
    let key=c.subject+'|'+c.grade+'|'+c.grade;
    if(!seen[key]){
      seen[key]=true;
      combos.push({subject:c.subject,grade:c.grade,cls:c.grade,key:key,classes:[]});
    }
    let combo=combos.filter(function(x){ return x.key===key; })[0];
    if(combo.classes.indexOf(c.cls)===-1){ combo.classes.push(c.cls); }
  });
  return combos;
};
// Learners: only those doing the subject, in the classes this teacher teaches
markLearners=function(combo){
  return learners.filter(function(l){
    let cls=getLearnerClass(l)||'';
    let grade=l.grade||msGradeOfClass(cls);
    let myClass=!combo.classes || !combo.classes.length ||
                combo.classes.indexOf(cls)!==-1;
    return (l.status||'Active')==='Active' && grade===combo.grade && myClass &&
      getLearnerSubjects(l).indexOf(combo.subject)!==-1;
  }).sort(function(a,b){
    return (a.surname+' '+a.name).localeCompare(b.surname+' '+b.name);
  });
};
// Schedule must still find the final mark under the grade
let origTermMark=termMark;
termMark=function(term,subject,cls,l){
  let grade=msGradeOfClass(cls);
  if(grade!==cls && tasksFor(term,subject,grade).length){
    return origTermMark(term,subject,grade,l);
  }
  return origTermMark(term,subject,cls,l);
};
// GRADIENT BACKGROUND + WIDE LOGIN
(function(){
  let style=document.createElement('style');
  style.textContent=
    'html,body{background:linear-gradient(135deg,#1a237e,#4527A0,#7B1FA2) !important;min-height:100vh;background-attachment:fixed;}'+
    'input{box-sizing:border-box !important;}';
  document.head.appendChild(style);

  setInterval(function(){
    let user=document.querySelector('input[placeholder="Username"]');
    if(!user){ return; }
    // Inputs must fit inside the card
    document.querySelectorAll('input[placeholder="Username"],input[placeholder="Password"]').forEach(function(inp){
      inp.style.width='100%';
      inp.style.boxSizing='border-box';
    });
    // Walk up to the login card and make it wide
    let card=user;
    for(let i=0;i<4 && card.parentElement;i++){
      card=card.parentElement;
      if(card.querySelector('button') && card.textContent.indexOf('Welcome to Dayimani')!==-1){
        break;
      }
    }
    card.style.width='min(760px,92vw)';
    card.style.maxWidth='760px';
    card.style.margin='40px auto';
    card.style.boxSizing='border-box';
    // Parents must not cover the gradient with white
    let p=card.parentElement;
    while(p && p!==document.body){
      p.style.background='transparent';
      p=p.parentElement;
    }
  },500);
})();