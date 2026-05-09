// ============ STORAGE ============
const DB = {
  getUsers(){ try{ return JSON.parse(localStorage.getItem('kk_users')||'{}') }catch(e){ return {} } },
  saveUsers(u){ localStorage.setItem('kk_users',JSON.stringify(u)) },
  getData(uid){ try{ return JSON.parse(localStorage.getItem('kk_data_'+uid)||'null') }catch(e){ return null } },
  saveData(uid,d){ localStorage.setItem('kk_data_'+uid,JSON.stringify(d)) },
  getSession(){ return localStorage.getItem('kk_session') },
  setSession(uid){ localStorage.setItem('kk_session',uid) },
  clearSession(){ localStorage.removeItem('kk_session') }
};

function initUserData(uid, name, className){
  const now = new Date();
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
  const m = months[now.getMonth()];
  const d = now.getDate().toString().padStart(2,'0');
  const dateStr = `${d} ${m} ${now.getFullYear()}`;
  return {
    name, className,
    transactions:[
      {id:1,type:'income',name:'Iuran Bulan Pertama',amount:300000,category:'Iuran',date:dateStr},
      {id:2,type:'income',name:'Sumbangan Perpisahan',amount:150000,category:'Sumbangan',date:dateStr},
      {id:3,type:'expense',name:'Pembelian ATK',amount:75000,category:'ATK',date:dateStr},
    ],
    members:[
      {id:1,name:'Andi Prasetyo',no:1,lunas:true},
      {id:2,name:'Budi Santoso',no:2,lunas:true},
      {id:3,name:'Citra Dewi',no:3,lunas:false},
      {id:4,name:'Dian Pertiwi',no:4,lunas:true},
      {id:5,name:'Eko Wahyudi',no:5,lunas:false},
    ],
    nextId:10,
    nextMemberId:10,
    target:500000
  };
}

// ============ STATE ============
let currentUser = null;
let userData = null;
let currentFilter = 'all';
let qType = 'income';
let mType = 'income';

// ============ PAGES ============
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
}
function goLogin(){ showPage('login-page'); document.getElementById('login-user').value=''; document.getElementById('login-pass').value=''; hideAlert('login-alert'); }
function goRegister(){ showPage('register-page'); }

// ============ AUTH ============
function doLogin(){
  const u = document.getElementById('login-user').value.trim();
  const p = document.getElementById('login-pass').value;
  if(!u||!p){ showAlert('login-alert','Username dan password tidak boleh kosong'); return; }
  const users = DB.getUsers();
  if(!users[u]){ showAlert('login-alert','Akun tidak ditemukan. Silakan buat akun baru.'); setTimeout(()=>{ showPage('register-page'); document.getElementById('reg-user').value=u; },1500); return; }
  if(users[u].password!==p){ showAlert('login-alert','Password salah. Coba lagi.'); return; }
  DB.setSession(u);
  currentUser = u;
  userData = DB.getData(u);
  if(!userData) userData = initUserData(u, users[u].name, users[u].className||'Kelas');
  loadDashboard();
  showPage('dashboard-page');
  showToast('Selamat datang kembali, '+users[u].name+'! 👋','success');
}

function doRegister(){
  const name = document.getElementById('reg-name').value.trim();
  const u = document.getElementById('reg-user').value.trim();
  const cls = document.getElementById('reg-class').value.trim();
  const p = document.getElementById('reg-pass').value;
  const p2 = document.getElementById('reg-pass2').value;
  if(!name||!u||!cls||!p){ showAlert('reg-alert','Semua field harus diisi'); return; }
  if(p.length<6){ showAlert('reg-alert','Password minimal 6 karakter'); return; }
  if(p!==p2){ showAlert('reg-alert','Konfirmasi password tidak cocok'); return; }
  const users = DB.getUsers();
  if(users[u]){ showAlert('reg-alert','Username sudah digunakan, pilih yang lain'); return; }
  users[u] = {password:p, name, className:cls};
  DB.saveUsers(users);
  hideAlert('reg-alert');
  document.getElementById('reg-success').style.display='flex';
  showToast('Akun berhasil dibuat! Silakan login.','success');
  setTimeout(()=>{ document.getElementById('reg-success').style.display='none'; goLogin(); },2000);
}

function doLogout(){
  saveData();
  DB.clearSession();
  currentUser = null;
  userData = null;
  goLogin();
  showToast('Berhasil keluar','info');
}

// ============ DASHBOARD ============
function loadDashboard(){
  const users = DB.getUsers();
  document.getElementById('db-class-name').textContent = userData.className;
  document.getElementById('db-username').textContent = users[currentUser]?.name||currentUser;
  document.getElementById('db-avatar').textContent = (users[currentUser]?.name||currentUser).charAt(0).toUpperCase();
  renderStats();
  renderTransactions();
  renderMemberFull();
  renderReport();
}

function saveData(){
  if(currentUser && userData) DB.saveData(currentUser, userData);
}

function renderStats(){
  const txs = userData.transactions;
  const income = txs.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const expense = txs.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const bal = income - expense;
  const lunas = userData.members.filter(m=>m.lunas).length;
  const total = userData.members.length;
  const pct = total>0?Math.round(lunas/total*100):0;
  document.getElementById('stat-saldo').textContent = fmtRp(bal);
  document.getElementById('stat-income').textContent = fmtRp(income);
  document.getElementById('stat-expense').textContent = fmtRp(expense);
  document.getElementById('stat-lunas').textContent = lunas+'/'+total;
  document.getElementById('stat-income-count').textContent = txs.filter(t=>t.type==='income').length+' transaksi';
  document.getElementById('stat-expense-count').textContent = txs.filter(t=>t.type==='expense').length+' transaksi';
  document.getElementById('stat-lunas-pct').textContent = pct+'% anggota';
  const targetPct = Math.min(100,Math.round(income/userData.target*100));
  document.getElementById('progress-pct').textContent = targetPct+'%';
  document.getElementById('progress-fill').style.width = targetPct+'%';
  document.getElementById('progress-curr').textContent = 'Terkumpul: '+fmtRp(income);
  document.getElementById('progress-target').textContent = 'Target: '+fmtRp(userData.target);
}

function renderTransactions(){
  const list = document.getElementById('tx-list');
  let txs = [...userData.transactions].reverse();
  if(currentFilter==='income') txs = txs.filter(t=>t.type==='income');
  if(currentFilter==='expense') txs = txs.filter(t=>t.type==='expense');
  document.getElementById('tx-count-label').textContent = '('+txs.length+')';
  if(txs.length===0){
    list.innerHTML='<div class="empty-state"><i class="ti ti-receipt-off"></i><p>Belum ada transaksi.<br>Mulai catat sekarang!</p></div>';
    return;
  }
  list.innerHTML = txs.map(tx=>`
    <div class="tx-item">
      <div class="tx-icon ${tx.type}"><i class="ti ti-${tx.type==='income'?'arrow-down-circle':'arrow-up-circle'}"></i></div>
      <div class="tx-info">
        <div class="tx-name">${tx.name}</div>
        <div class="tx-date">${tx.date}</div>
        <div class="tx-category">${tx.category}</div>
      </div>
      <div>
        <div class="tx-amount ${tx.type}">${tx.type==='income'?'+':'-'}${fmtRp(tx.amount)}</div>
        <button class="tx-delete" onclick="deleteTx(${tx.id})"><i class="ti ti-trash"></i></button>
      </div>
    </div>
  `).join('');
}

function deleteTx(id){
  userData.transactions = userData.transactions.filter(t=>t.id!==id);
  saveData(); renderStats(); renderTransactions(); renderReport();
  showToast('Transaksi dihapus','info');
}

function filterTx(f, btn){
  currentFilter = f;
  document.querySelectorAll('.filter-chip').forEach(c=>c.classList.remove('active'));
  btn.classList.add('active');
  renderTransactions();
}

function switchTab(name, btn){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  ['transaksi','iuran','laporan'].forEach(t=>{
    document.getElementById('tab-'+t).style.display = t===name?'block':'none';
  });
  if(name==='laporan') renderReport();
  if(name==='iuran') renderMemberFull();
}

// ============ QUICK ADD ============
function setQType(t){
  qType = t;
  document.getElementById('qtype-income').className='type-btn income'+(t==='income'?' active':'');
  document.getElementById('qtype-expense').className='type-btn expense'+(t==='expense'?' active':'');
}
function setMType(t){
  mType = t;
  document.getElementById('mtype-income').className='type-btn income'+(t==='income'?' active':'');
  document.getElementById('mtype-expense').className='type-btn expense'+(t==='expense'?' active':'');
}

function quickAdd(){
  const name = document.getElementById('q-name').value.trim();
  const amount = parseInt(document.getElementById('q-amount').value);
  const category = document.getElementById('q-category').value;
  if(!name||!amount||amount<=0){ showToast('Isi keterangan dan nominal','error'); return; }
  addTransaction(qType, name, amount, category);
  document.getElementById('q-name').value='';
  document.getElementById('q-amount').value='';
}

function openAddModal(){
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('m-date').value = today;
  document.getElementById('add-modal').classList.add('show');
}

function saveTransaction(){
  const name = document.getElementById('m-name').value.trim();
  const amount = parseInt(document.getElementById('m-amount').value);
  const category = document.getElementById('m-category').value;
  const date = document.getElementById('m-date').value;
  if(!name||!amount||amount<=0){ showToast('Isi semua field','error'); return; }
  const d = date?formatDate(date):getTodayStr();
  addTransaction(mType, name, amount, category, d);
  document.getElementById('m-name').value='';
  document.getElementById('m-amount').value='';
  closeModal('add-modal');
}

function addTransaction(type, name, amount, category, date){
  date = date||getTodayStr();
  userData.transactions.push({id:userData.nextId++, type, name, amount, category, date});
  saveData(); renderStats(); renderTransactions(); renderReport();
  showToast((type==='income'?'Pemasukan':'Pengeluaran')+' berhasil dicatat! '+fmtRp(amount),'success');
}

// ============ MEMBERS ============
function renderMemberFull(){
  const colors = ['#4F8EF7','#6C63FF','#00D4AA','#FFB347','#FF5C7A','#A78BFA'];
  const list = document.getElementById('member-full-list');
  if(userData.members.length===0){
    list.innerHTML='<div class="empty-state"><i class="ti ti-users-group"></i><p>Belum ada anggota. Tambah anggota kelas!</p></div>';
  } else {
    list.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius2);padding:1rem;display:flex;flex-direction:column;gap:4px">
      ${userData.members.map((m,i)=>`
        <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:var(--radius3);transition:background 0.2s;cursor:pointer" onmouseenter="this.style.background='var(--card2)'" onmouseleave="this.style.background=''">
          <div style="width:38px;height:38px;border-radius:50%;background:${colors[i%colors.length]}22;color:${colors[i%colors.length]};display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0">${m.name.charAt(0)}</div>
          <div style="flex:1">
            <div style="font-size:14px;font-weight:600">${m.name}</div>
            <div style="font-size:12px;color:var(--text2)">Absen no. ${m.no}</div>
          </div>
          <div class="member-status ${m.lunas?'lunas':'belum'}" style="cursor:pointer" onclick="toggleLunas(${m.id})">${m.lunas?'✓ Lunas':'⏳ Belum'}</div>
          <button onclick="deleteMember(${m.id})" style="background:none;border:none;color:var(--text3);cursor:pointer;font-size:16px;padding:4px;border-radius:6px;transition:all 0.2s" onmouseenter="this.style.color='var(--red)'" onmouseleave="this.style.color='var(--text3)'"><i class="ti ti-trash"></i></button>
        </div>
      `).join('')}
    </div>`;
  }
  const lunas = userData.members.filter(m=>m.lunas).length;
  const total = userData.members.length;
  const pct = total>0?Math.round(lunas/total*100):0;
  document.getElementById('iuran-summary').innerHTML = `
    <div style="display:flex;gap:12px;margin-bottom:1rem">
      <div style="flex:1;background:rgba(0,212,170,0.1);border-radius:var(--radius3);padding:12px;text-align:center">
        <div style="font-size:24px;font-weight:800;color:var(--green)">${lunas}</div>
        <div style="font-size:12px;color:var(--text2)">Lunas</div>
      </div>
      <div style="flex:1;background:rgba(255,179,71,0.1);border-radius:var(--radius3);padding:12px;text-align:center">
        <div style="font-size:24px;font-weight:800;color:var(--gold)">${total-lunas}</div>
        <div style="font-size:12px;color:var(--text2)">Belum Lunas</div>
      </div>
    </div>
    <div class="progress-label"><span style="font-size:13px;color:var(--text2)">Tingkat Kepatuhan</span><span style="font-size:13px;font-weight:700">${pct}%</span></div>
    <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
  `;
}

function toggleLunas(id){
  const m = userData.members.find(m=>m.id===id);
  if(m){ m.lunas=!m.lunas; saveData(); renderMemberFull(); renderStats(); showToast(m.lunas?m.name+' sudah lunas ✓':m.name+' ditandai belum lunas','info'); }
}

function deleteMember(id){
  userData.members = userData.members.filter(m=>m.id!==id);
  saveData(); renderMemberFull(); renderStats();
  showToast('Anggota dihapus','info');
}

function openMemberModal(){ document.getElementById('member-modal').classList.add('show'); }
function saveMember(){
  const name = document.getElementById('mem-name').value.trim();
  const no = parseInt(document.getElementById('mem-no').value);
  if(!name){ showToast('Nama tidak boleh kosong','error'); return; }
  userData.members.push({id:userData.nextMemberId++, name, no:no||userData.members.length+1, lunas:false});
  saveData(); renderMemberFull(); renderStats();
  document.getElementById('mem-name').value='';
  document.getElementById('mem-no').value='';
  closeModal('member-modal');
  showToast(name+' berhasil ditambahkan','success');
}

// ============ REPORT ============
function renderReport(){
  const txs = userData.transactions;
  const cats = {};
  txs.filter(t=>t.type==='expense').forEach(t=>{ cats[t.category]=(cats[t.category]||0)+t.amount; });
  const totalExp = Object.values(cats).reduce((s,v)=>s+v,0);
  const catEl = document.getElementById('category-breakdown');
  if(catEl){
    const colors = ['var(--accent)','var(--accent2)','var(--green)','var(--gold)','var(--red)'];
    catEl.innerHTML = Object.entries(cats).length===0?'<p style="color:var(--text2);font-size:13px;text-align:center;padding:1rem">Belum ada pengeluaran</p>':
      Object.entries(cats).map(([k,v],i)=>`
        <div style="margin-bottom:12px">
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px">
            <span>${k}</span><span style="font-weight:700">${fmtRp(v)}</span>
          </div>
          <div style="height:6px;background:rgba(255,255,255,0.06);border-radius:3px;overflow:hidden">
            <div style="height:100%;width:${totalExp?Math.round(v/totalExp*100):0}%;background:${colors[i%colors.length]};border-radius:3px"></div>
          </div>
        </div>
      `).join('');
  }
  const chartEl = document.getElementById('chart-area');
  if(chartEl){
    const months = ['Jan','Feb','Mar','Apr','Mei','Jun'];
    const income = txs.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
    const expense = txs.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
    const max = Math.max(income, expense, 1);
    chartEl.innerHTML = `
      <div style="display:flex;gap:1rem;margin-bottom:1rem">
        <div style="display:flex;align-items:center;gap:6px;font-size:12px"><div style="width:12px;height:12px;border-radius:3px;background:var(--green)"></div>Pemasukan</div>
        <div style="display:flex;align-items:center;gap:6px;font-size:12px"><div style="width:12px;height:12px;border-radius:3px;background:var(--red)"></div>Pengeluaran</div>
      </div>
      <div style="display:flex;align-items:flex-end;gap:12px;height:120px;padding-bottom:24px;position:relative">
        ${months.map((m,i)=>{
          const h1 = i===months.length-1?Math.round(income/max*100):Math.round(Math.random()*60+20);
          const h2 = i===months.length-1?Math.round(expense/max*100):Math.round(Math.random()*40+10);
          return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px">
            <div style="width:100%;display:flex;gap:3px;align-items:flex-end;height:96px">
              <div style="flex:1;height:${h1}%;background:var(--green);opacity:0.7;border-radius:3px 3px 0 0;min-height:3px;transition:height 0.5s"></div>
              <div style="flex:1;height:${h2}%;background:var(--red);opacity:0.7;border-radius:3px 3px 0 0;min-height:3px;transition:height 0.5s"></div>
            </div>
            <div style="font-size:11px;color:var(--text3)">${m}</div>
          </div>`;
        }).join('')}
      </div>
    `;
  }
  const reportEl = document.getElementById('full-report');
  if(reportEl){
    if(txs.length===0){ reportEl.innerHTML='<div class="empty-state"><i class="ti ti-file-off"></i><p>Belum ada data transaksi</p></div>'; return; }
    reportEl.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:13px">
      <thead><tr style="border-bottom:1px solid var(--border)">
        <th style="padding:8px 0;text-align:left;color:var(--text2);font-weight:600">Tanggal</th>
        <th style="padding:8px 0;text-align:left;color:var(--text2);font-weight:600">Keterangan</th>
        <th style="padding:8px 0;text-align:left;color:var(--text2);font-weight:600">Kategori</th>
        <th style="padding:8px 0;text-align:right;color:var(--text2);font-weight:600">Nominal</th>
      </tr></thead>
      <tbody>${[...txs].reverse().map(t=>`
        <tr style="border-bottom:1px solid rgba(255,255,255,0.04)">
          <td style="padding:10px 0;color:var(--text2)">${t.date}</td>
          <td style="padding:10px 0">${t.name}</td>
          <td style="padding:10px 0"><span style="font-size:11px;background:rgba(79,142,247,0.1);color:var(--accent);padding:2px 8px;border-radius:20px">${t.category}</span></td>
          <td style="padding:10px 0;text-align:right;font-weight:700;color:${t.type==='income'?'var(--green)':'var(--red)'}">${t.type==='income'?'+':'-'}${fmtRp(t.amount)}</td>
        </tr>
      `).join('')}</tbody>
    </table>`;
  }
}

// ============ MODAL ============
function closeModal(id){ document.getElementById(id).classList.remove('show'); }
document.querySelectorAll('.modal-overlay').forEach(o=>o.addEventListener('click',function(e){ if(e.target===this) this.classList.remove('show'); }));

// ============ UTILS ============
function fmtRp(n){ return 'Rp '+Math.round(n).toLocaleString('id-ID'); }
function getTodayStr(){ const d=new Date(); const m=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des']; return d.getDate().toString().padStart(2,'0')+' '+m[d.getMonth()]+' '+d.getFullYear(); }
function formatDate(s){ const d=new Date(s); const m=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des']; return d.getDate().toString().padStart(2,'0')+' '+m[d.getMonth()]+' '+d.getFullYear(); }

function showAlert(id, msg){
  const el = document.getElementById(id);
  const msgEl = document.getElementById(id+'-msg')||el.querySelector('span');
  if(msgEl) msgEl.textContent = msg;
  el.classList.add('show');
}
function hideAlert(id){ document.getElementById(id).classList.remove('show'); }

let toastTimer;
function showToast(msg, type='success'){
  const t=document.getElementById('toast');
  t.className='toast '+type;
  const icon = type==='success'?'ti-check':type==='error'?'ti-alert-circle':'ti-info-circle';
  t.innerHTML = `<i class="ti ${icon}"></i><span>${msg}</span>`;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'),3000);
}

// ============ PARTICLES ============
(function(){
  const c=document.getElementById('particles');
  for(let i=0;i<20;i++){
    const p=document.createElement('div');
    p.className='particle';
    const size=Math.random()*4+2;
    const colors=['#4F8EF7','#6C63FF','#00D4AA','#FFB347'];
    p.style.cssText=`width:${size}px;height:${size}px;left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*15}s`;
    c.appendChild(p);
  }
})();

// ============ LOGIN ENTER KEY ============
document.getElementById('login-pass').addEventListener('keydown',e=>{ if(e.key==='Enter') doLogin(); });
document.getElementById('login-user').addEventListener('keydown',e=>{ if(e.key==='Enter') document.getElementById('login-pass').focus(); });

// ============ AUTO LOGIN ============
(function(){
  const sess = DB.getSession();
  if(sess){
    const users = DB.getUsers();
    if(users[sess]){
      currentUser = sess;
      userData = DB.getData(sess)||initUserData(sess, users[sess].name, users[sess].className||'Kelas');
      loadDashboard();
      showPage('dashboard-page');
    }
  }
})();
