<div id="particles"></div>
<div class="toast" id="toast"><i class="ti ti-check"></i><span id="toast-msg"></span></div>
<div id="app">

<!-- LOGIN PAGE -->
<div class="page active" id="login-page">
  <div class="login-container">
    <div class="brand">
      <div class="brand-icon"><i class="ti ti-wallet" style="color:white;font-size:32px"></i></div>
      <h1>Kas<span>Kelas</span></h1>
      <p></p>
    </div>
    <div class="card-glass">
      <div class="alert alert-error" id="login-alert"><i class="ti ti-alert-circle"></i><span id="login-alert-msg"></span></div>
      <div class="form-group">
        <label class="form-label">Username</label>
        <div class="input-wrapper">
          <input class="form-input" id="login-user" placeholder="Masukkan username..." type="text" autocomplete="off">
          <i class="ti ti-user"></i>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <div class="input-wrapper">
          <input class="form-input" id="login-pass" placeholder="Masukkan password..." type="password">
          <i class="ti ti-eye" id="toggle-pass" style="cursor:pointer"></i>
        </div>
      </div>
      <button class="btn btn-primary" onclick="doLogin()"><i class="ti ti-login"></i>&nbsp; Masuk Sekarang</button>
      <div class="divider">atau</div>
      <button class="btn btn-secondary" onclick="goRegister()"><i class="ti ti-user-plus"></i>&nbsp; Buat Akun Baru</button>
    </div>
    <p style="text-align:center;color:var(--text3);font-size:12px;margin-top:1.5rem"></p>
  </div>
</div>

<!-- REGISTER PAGE -->
<div class="page" id="register-page">
  <div class="register-container">
    <div class="brand">
      <div class="brand-icon" style="background:linear-gradient(135deg,var(--accent3),#0099AA)"><i class="ti ti-user-plus" style="color:white;font-size:32px"></i></div>
      <h1>Daftar<span style="background:linear-gradient(135deg,var(--accent3),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text"> Akun</span></h1>
      <p>Buat akun bendahara kelas baru</p>
    </div>
    <div class="card-glass">
      <div class="alert alert-error" id="reg-alert"><i class="ti ti-alert-circle"></i><span id="reg-alert-msg"></span></div>
      <div class="alert alert-success" id="reg-success" style="display:none"><i class="ti ti-check"></i><span>Akun berhasil dibuat! Redirecting...</span></div>
      <div class="form-group">
        <label class="form-label">Nama Lengkap</label>
        <div class="input-wrapper">
          <input class="form-input" id="reg-name" placeholder="Nama lengkap bendahara..." type="text">
          <i class="ti ti-id-badge"></i>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Username</label>
        <div class="input-wrapper">
          <input class="form-input" id="reg-user" placeholder="Pilih username unik..." type="text" autocomplete="off">
          <i class="ti ti-at"></i>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Nama Kelas</label>
        <div class="input-wrapper">
          <input class="form-input" id="reg-class" placeholder="Contoh: XII IPA 3..." type="text">
          <i class="ti ti-school"></i>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <div class="input-wrapper">
          <input class="form-input" id="reg-pass" placeholder="Minimal 6 karakter..." type="password">
          <i class="ti ti-lock"></i>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Konfirmasi Password</label>
        <div class="input-wrapper">
          <input class="form-input" id="reg-pass2" placeholder="Ulangi password..." type="password">
          <i class="ti ti-lock-check"></i>
        </div>
      </div>
      <button class="btn btn-primary" onclick="doRegister()"><i class="ti ti-rocket"></i>&nbsp; Buat Akun</button>
      <div class="divider">sudah punya akun?</div>
      <button class="btn btn-secondary" onclick="goLogin()"><i class="ti ti-arrow-left"></i>&nbsp; Kembali ke Login</button>
    </div>
  </div>
</div>

<!-- DASHBOARD PAGE -->
<div class="page" id="dashboard-page">
  <div class="topbar">
    <div class="topbar-left">
      <div class="topbar-logo"><i class="ti ti-wallet" style="color:white;font-size:18px"></i></div>
      <div>
        <div class="topbar-title" id="db-class-name">Kas Kelas</div>
        <div class="topbar-subtitle">Sistem Manajemen Kas</div>
      </div>
    </div>
    <div class="topbar-right">
      <div class="user-info">
        <div class="user-name" id="db-username">Username</div>
        <div class="user-role">Bendahara</div>
      </div>
      <div class="avatar" id="db-avatar">U</div>
      <button class="logout-btn" onclick="doLogout()"><i class="ti ti-logout"></i> Keluar</button>
    </div>
  </div>
  <div class="main-content">
    <div class="stats-grid" id="stats-grid">
      <div class="stat-card balance">
        <div class="stat-icon"><i class="ti ti-wallet"></i></div>
        <div class="stat-value" id="stat-saldo">Rp 0</div>
        <div class="stat-label">Saldo Kas</div>
        <div class="stat-change pos" id="stat-saldo-pct">+0%</div>
      </div>
      <div class="stat-card income">
        <div class="stat-icon"><i class="ti ti-trending-up"></i></div>
        <div class="stat-value" id="stat-income">Rp 0</div>
        <div class="stat-label">Total Pemasukan</div>
        <div class="stat-change pos" id="stat-income-count">0 transaksi</div>
      </div>
      <div class="stat-card expense">
        <div class="stat-icon"><i class="ti ti-trending-down"></i></div>
        <div class="stat-value" id="stat-expense">Rp 0</div>
        <div class="stat-label">Total Pengeluaran</div>
        <div class="stat-change neg" id="stat-expense-count">0 transaksi</div>
      </div>
      <div class="stat-card member">
        <div class="stat-icon"><i class="ti ti-users"></i></div>
        <div class="stat-value" id="stat-lunas">0/0</div>
        <div class="stat-label">Iuran Lunas</div>
        <div class="stat-change pos" id="stat-lunas-pct">0% anggota</div>
      </div>
    </div>

    <div class="tabs">
      <button class="tab active" onclick="switchTab('transaksi',this)">📋 Transaksi</button>
      <button class="tab" onclick="switchTab('iuran',this)">💰 Iuran Anggota</button>
      <button class="tab" onclick="switchTab('laporan',this)">📊 Laporan</button>
    </div>

    <div id="tab-transaksi">
      <div class="content-grid">
        <div>
          <div class="section-header">
            <div class="section-title">Riwayat Transaksi <span id="tx-count-label"></span></div>
            <button class="btn-add" onclick="openAddModal()"><i class="ti ti-plus"></i> Tambah</button>
          </div>
          <div class="filter-row">
            <button class="filter-chip active" onclick="filterTx('all',this)">Semua</button>
            <button class="filter-chip" onclick="filterTx('income',this)">Pemasukan</button>
            <button class="filter-chip" onclick="filterTx('expense',this)">Pengeluaran</button>
          </div>
          <div class="tx-list" id="tx-list"></div>
        </div>
        <div class="right-panel">
          <div class="quick-add card-glass">
            <div class="section-title" style="margin-bottom:1rem">Tambah Cepat</div>
            <div class="type-toggle">
              <button class="type-btn income active" id="qtype-income" onclick="setQType('income')"><i class="ti ti-arrow-down-circle"></i> Masuk</button>
              <button class="type-btn expense" id="qtype-expense" onclick="setQType('expense')"><i class="ti ti-arrow-up-circle"></i> Keluar</button>
            </div>
            <input class="form-input-sm" id="q-name" placeholder="Keterangan...">
            <input class="form-input-sm" id="q-amount" placeholder="Nominal (Rp)..." type="number">
            <select class="form-input-sm" id="q-category">
              <option value="Iuran">💰 Iuran Bulanan</option>
              <option value="Sumbangan">🎁 Sumbangan</option>
              <option value="Kegiatan">🎯 Kegiatan</option>
              <option value="ATK">📎 ATK/Perlengkapan</option>
              <option value="Sosial">❤️ Sosial</option>
              <option value="Lainnya">📦 Lainnya</option>
            </select>
            <button class="btn btn-primary" style="margin-top:4px;font-size:14px;padding:12px" onclick="quickAdd()"><i class="ti ti-plus"></i>&nbsp; Catat Transaksi</button>
          </div>
          <div class="progress-section">
            <div class="section-title" style="margin-bottom:1rem">Target Kas Bulanan</div>
            <div class="progress-label"><span style="font-size:13px;color:var(--text2)">Progress</span><span style="font-size:13px;font-weight:700" id="progress-pct">0%</span></div>
            <div class="progress-bar"><div class="progress-fill" id="progress-fill" style="width:0%"></div></div>
            <div style="margin-top:12px;display:flex;justify-content:space-between;font-size:12px;color:var(--text2)">
              <span id="progress-curr">Terkumpul: Rp 0</span>
              <span id="progress-target">Target: Rp 500.000</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="tab-iuran" style="display:none">
      <div class="content-grid">
        <div>
          <div class="section-header">
            <div class="section-title">Daftar Anggota & Status Iuran</div>
            <button class="btn-add" onclick="openMemberModal()"><i class="ti ti-user-plus"></i> Tambah Anggota</button>
          </div>
          <div id="member-full-list"></div>
        </div>
        <div class="right-panel">
          <div class="progress-section">
            <div class="section-title" style="margin-bottom:1rem">Ringkasan Iuran</div>
            <div id="iuran-summary"></div>
          </div>
        </div>
      </div>
    </div>

    <div id="tab-laporan" style="display:none">
      <div class="content-grid">
        <div>
          <div class="section-header"><div class="section-title">Grafik Keuangan</div></div>
          <div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius2);padding:1.5rem">
            <div style="font-size:13px;color:var(--text2);margin-bottom:0.5rem">Pemasukan vs Pengeluaran (6 Bulan)</div>
            <div id="chart-area"></div>
          </div>
          <div style="margin-top:1.5rem;background:var(--card);border:1px solid var(--border);border-radius:var(--radius2);padding:1.5rem">
            <div class="section-header"><div class="section-title">Rekap Transaksi Lengkap</div></div>
            <div id="full-report"></div>
          </div>
        </div>
        <div class="right-panel">
          <div class="progress-section">
            <div class="section-title" style="margin-bottom:1rem">Kategori Pengeluaran</div>
            <div id="category-breakdown"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

</div>

<!-- MODAL ADD TRANSACTION -->
<div class="modal-overlay" id="add-modal">
  <div class="modal">
    <div class="modal-header">
      <div class="modal-title">Catat Transaksi Baru</div>
      <button class="modal-close" onclick="closeModal('add-modal')"><i class="ti ti-x"></i></button>
    </div>
    <div class="type-toggle" style="margin-bottom:1.25rem">
      <button class="type-btn income active" id="mtype-income" onclick="setMType('income')"><i class="ti ti-arrow-down-circle"></i> Pemasukan</button>
      <button class="type-btn expense" id="mtype-expense" onclick="setMType('expense')"><i class="ti ti-arrow-up-circle"></i> Pengeluaran</button>
    </div>
    <div class="form-group">
      <label class="form-label">Keterangan</label>
      <input class="form-input" id="m-name" placeholder="Contoh: Iuran bulan Mei...">
    </div>
    <div class="form-group">
      <label class="form-label">Nominal (Rupiah)</label>
      <input class="form-input" id="m-amount" type="number" placeholder="Masukkan jumlah...">
    </div>
    <div class="form-group">
      <label class="form-label">Kategori</label>
      <select class="form-input" id="m-category" style="cursor:pointer">
        <option value="Iuran">💰 Iuran Bulanan</option>
        <option value="Sumbangan">🎁 Sumbangan</option>
        <option value="Kegiatan">🎯 Kegiatan</option>
        <option value="ATK">📎 ATK/Perlengkapan</option>
        <option value="Sosial">❤️ Sosial</option>
        <option value="Lainnya">📦 Lainnya</option>
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">Tanggal</label>
      <input class="form-input" id="m-date" type="date">
    </div>
    <button class="btn btn-primary" onclick="saveTransaction()"><i class="ti ti-check"></i>&nbsp; Simpan Transaksi</button>
  </div>
</div>

<!-- MODAL ADD MEMBER -->
<div class="modal-overlay" id="member-modal">
  <div class="modal">
    <div class="modal-header">
      <div class="modal-title">Tambah Anggota Kelas</div>
      <button class="modal-close" onclick="closeModal('member-modal')"><i class="ti ti-x"></i></button>
    </div>
    <div class="form-group">
      <label class="form-label">Nama Anggota</label>
      <input class="form-input" id="mem-name" placeholder="Nama lengkap siswa...">
    </div>
    <div class="form-group">
      <label class="form-label">No. Absen</label>
      <input class="form-input" id="mem-no" type="number" placeholder="Nomor absen...">
    </div>
    <button class="btn btn-primary" onclick="saveMember()"><i class="ti ti-user-plus"></i>&nbsp; Tambah Anggota</button>
  </div>
</div>
