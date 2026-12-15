export const stats = [
  { label: "Siswa magang aktif", value: "1.248", note: "+36 minggu ini", tone: "brand" },
  { label: "Mitra DUDI", value: "212", note: "14 menunggu verifikasi", tone: "slate" },
  { label: "Kehadiran hari ini", value: "94%", note: "1.173 dari 1.248 siswa", tone: "green" },
  { label: "Jurnal belum diperiksa", value: "87", note: "23 lebih dari 3 hari", tone: "amber" },
];

export const attendanceWeek = [
  { day: "Sen", hadir: 96, izin: 3 },
  { day: "Sel", hadir: 95, izin: 4 },
  { day: "Rab", hadir: 93, izin: 5 },
  { day: "Kam", hadir: 94, izin: 4 },
  { day: "Jum", hadir: 91, izin: 6 },
  { day: "Sab", hadir: 88, izin: 7 },
];

export const placements = [
  { siswa: "Aulia Rahmawati", kelas: "XII RPL 1", dudi: "PT Nusantara Digital", guru: "Bu Sri Wahyuni", status: "Berjalan" },
  { siswa: "Dimas Prasetyo", kelas: "XII TKJ 2", dudi: "CV Jaringan Prima", guru: "Pak Hendra", status: "Berjalan" },
  { siswa: "Nabila Putri", kelas: "XII AKL 1", dudi: "KJKS Sinar Mandiri", guru: "Bu Retno", status: "Menunggu" },
  { siswa: "Rizky Ramadhan", kelas: "XII TBSM 1", dudi: "Bengkel Maju Motor", guru: "Pak Agus", status: "Berjalan" },
  { siswa: "Salsabila Nur", kelas: "XII RPL 2", dudi: "Dinas Kominfo Kota", guru: "Bu Sri Wahyuni", status: "Selesai" },
  { siswa: "Fajar Setiawan", kelas: "XII TKJ 1", dudi: "PT Telekom Mitra", guru: "Pak Hendra", status: "Menunggu" },
];

export const activities = [
  { who: "Pak Hendra", what: "memverifikasi 12 jurnal siswa TKJ", time: "10 menit lalu" },
  { who: "PT Nusantara Digital", what: "mengajukan kuota 5 siswa RPL", time: "42 menit lalu" },
  { who: "Aulia Rahmawati", what: "mengirim jurnal minggu ke-6", time: "1 jam lalu" },
  { who: "Bu Retno", what: "menjadwalkan kunjungan ke KJKS Sinar Mandiri", time: "2 jam lalu" },
  { who: "Admin", what: "menambahkan 8 siswa XII AKL 2", time: "Kemarin" },
];

export const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "grid" },
  { href: "/admin/siswa", label: "Siswa", icon: "users" },
  { href: "/admin/guru", label: "Guru pembimbing", icon: "teacher" },
  { href: "/admin/dudi", label: "Mitra DUDI", icon: "building" },
  { href: "/admin/penempatan", label: "Penempatan", icon: "pin" },
  { href: "/admin/kehadiran", label: "Kehadiran", icon: "check" },
  { href: "/admin/jurnal", label: "Jurnal", icon: "book" },
  { href: "/admin/laporan", label: "Laporan", icon: "chart" },
];
