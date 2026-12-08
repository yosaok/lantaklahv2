const AGING_DB_KEY = 'gercep_lur_aging_db_v5';
const AGING_META_KEY = 'gercep_lur_aging_meta_v5';
const SELECTED_CUST_KEY = 'gercep_lur_selected_cust_v5';
const STAMP_STYLE_KEY = 'gercep_lur_stamp_style_v5';
const VISIT_COUNTER_KEY = 'gercep_lur_visit_counter_v4';
const IDB_NAME = 'GercepLurRecapDB';
const IDB_STORE = 'visits';

const PALEMBANG_KELURAHAN_TO_KECAMATAN = {
    "Karya Baru": "Alang-Alang Lebar", "Srijaya": "Alang-Alang Lebar", "Talang Kelapa": "Alang-Alang Lebar", "Alang-Alang Lebar": "Alang-Alang Lebar",
    "19 Ilir": "Bukit Kecil", "22 Ilir": "Bukit Kecil", "23 Ilir": "Bukit Kecil", "24 Ilir": "Bukit Kecil", "26 Ilir": "Bukit Kecil", "Talang Semut": "Bukit Kecil",
    "Gandus": "Gandus", "Karang Anyar": "Gandus", "Karang Jaya": "Gandus", "Pulo Kerto": "Gandus", "36 Ilir": "Gandus",
    "26 Ilir D-I": "Ilir Barat I", "Bukit Lama": "Ilir Barat I", "Demang Lebar Daun": "Ilir Barat I", "Lorok Pakjo": "Ilir Barat I", "Siring Agung": "Ilir Barat I", "Macan Lindungan": "Ilir Barat I",
    "27 Ilir": "Ilir Barat II", "28 Ilir": "Ilir Barat II", "29 Ilir": "Ilir Barat II", "30 Ilir": "Ilir Barat II", "32 Ilir": "Ilir Barat II", "35 Ilir": "Ilir Barat II", "Kemang Manis": "Ilir Barat II",
    "13 Ilir": "Ilir Timur I", "14 Ilir": "Ilir Timur I", "15 Ilir": "Ilir Timur I", "16 Ilir": "Ilir Timur I", "17 Ilir": "Ilir Timur I", "18 Ilir": "Ilir Timur I", "20 Ilir D-I": "Ilir Timur I", "20 Ilir D-III": "Ilir Timur I", "20 Ilir D-IV": "Ilir Timur I", "Kepandean Baru": "Ilir Timur I", "Sungai Pangeran": "Ilir Timur I",
    "1 Ilir": "Ilir Timur II", "2 Ilir": "Ilir Timur II", "3 Ilir": "Ilir Timur II", "5 Ilir": "Ilir Timur II", "Lawang Kidul": "Ilir Timur II", "Sungai Buah": "Ilir Timur II",
    "8 Ilir": "Ilir Timur III", "9 Ilir": "Ilir Timur III", "10 Ilir": "Ilir Timur III", "11 Ilir": "Ilir Timur III", "Duku": "Ilir Timur III", "Kuto Batu": "Ilir Timur III",
    "15 Ulu": "Jakabaring", "8 Ulu": "Jakabaring", "9/10 Ulu": "Jakabaring", "Silaberanti": "Jakabaring", "Tuan Kentang": "Jakabaring",
    "Bukit Sangkal": "Kalidoni", "Kalidoni": "Kalidoni", "Sei Lais": "Kalidoni", "Sei Selayur": "Kalidoni", "Sei Selincah": "Kalidoni",
    "Ario Kemuning": "Kemuning", "Pahlawan": "Kemuning", "Pipa Reja": "Kemuning", "Sekip Jaya": "Kemuning", "Talang Aman": "Kemuning", "20 Ilir D-II": "Kemuning",
    "Kemang Agung": "Kertapati", "Kemas Rindo": "Kertapati", "Kertapati": "Kertapati", "Karya Jaya": "Kertapati", "Keramasan": "Kertapati", "Ogan Baru": "Kertapati",
    "Bagus Kuning": "Plaju", "Komperta": "Plaju", "Plaju Darat": "Plaju", "Plaju Ilir": "Plaju", "Plaju Ulu": "Plaju", "Talang Bubuk": "Plaju", "Talang Putri": "Plaju",
    "Bukit Baru": "Sako", "Lebung Gajah": "Sako", "Sako": "Sako", "Sako Baru": "Sako", "Sialang": "Sako", "Sukamaju": "Sako",
    "11 Ulu": "Seberang Ulu I", "12 Ulu": "Seberang Ulu I", "13 Ulu": "Seberang Ulu I", "14 Ulu": "Seberang Ulu I", "16 Ulu": "Seberang Ulu I", "1 Ulu": "Seberang Ulu I", "2 Ulu": "Seberang Ulu I", "3-4 Ulu": "Seberang Ulu I", "5 Ulu": "Seberang Ulu I", "7 Ulu": "Seberang Ulu I",
    "Sentosa": "Seberang Ulu II", "Tangga Takat": "Seberang Ulu II",
    "Karya Mulya": "Sematang Borang", "Sri Mulya": "Sematang Borang", "Sukamulya": "Sematang Borang",
    "Kebun Bunga": "Sukarami", "Sukabangun": "Sukarami", "Sukajaya": "Sukarami", "Sukarami": "Sukarami", "Sukodadi": "Sukarami", "Talang Betutu": "Sukarami", "Talang Jambe": "Sukarami"
};

const SAMPLE_CUSTOMERS = [
    {
        Tgl_Proses: '29 Nov 2026', Agreement: '202601100451', Nama_Cust: 'BUDI SANTOSO', No_Polisi: 'BG 1428 ABC',
        Merk: 'TOYOTA', TYPE: 'AVANZA 1.3 G', MODEL: 'MPV', Thn_Mobil: '2022', Warna: 'HITAM',
        Over: 33, Ang_Ke: '14', Jml_Ang: '36', Nil_Ang: 3850000, Saldo: 118000000,
        Tgl_Due: new Date(Date.now() - 33 * 86400000).toISOString().slice(0, 10),
        DATE_BYR: '2026-09-25', ARHO_FIX: 'BENNY WIJAYA', ARRO: 'DEPRI SYAPUTRA',
        Alamat: 'JL. DEMANG LEBAR DAUN NO. 45', WILAYAH: 'ILIR BARAT I', Kd_Pos: '30137', NO_HANDPHONE: '081278901122'
    },
    {
        Tgl_Proses: '29 Nov 2026', Agreement: '202601100892', Nama_Cust: 'HENDRA WIJAYA', No_Polisi: 'BG 1902 RR',
        Merk: 'MITSUBISHI', TYPE: 'XPANDER ULTIMATE', MODEL: 'MPV', Thn_Mobil: '2023', Warna: 'PUTIH',
        Over: 18, Ang_Ke: '11', Jml_Ang: '48', Nil_Ang: 4500000, Saldo: 200589000,
        Tgl_Due: new Date(Date.now() - 18 * 86400000).toISOString().slice(0, 10),
        DATE_BYR: '2026-10-10', ARHO_FIX: 'SIGIT TRIANDONO', ARRO: 'GILANG RAMADHAN',
        Alamat: 'PERUM CASA BONICA TALANG KELAPA', WILAYAH: 'ALANG-ALANG LEBAR', Kd_Pos: '30154', NO_HANDPHONE: '081367554433'
    },
    {
        Tgl_Proses: '29 Nov 2026', Agreement: '202501100510', Nama_Cust: 'SITI AMINAH', No_Polisi: 'BG 1175 ZP',
        Merk: 'DAIHATSU', TYPE: 'SIGRA 1.2 R', MODEL: 'LCGC', Thn_Mobil: '2021', Warna: 'SILVER',
        Over: 45, Ang_Ke: '19', Jml_Ang: '36', Nil_Ang: 2950000, Saldo: 89400000,
        Tgl_Due: new Date(Date.now() - 45 * 86400000).toISOString().slice(0, 10),
        DATE_BYR: '2026-09-12', ARHO_FIX: 'M DICKY KURNIAWAN', ARRO: 'M IRVAN AL AMIN',
        Alamat: 'JL. MP MANGKUNEGARA NO. 12', WILAYAH: 'KALIDONI', Kd_Pos: '30114', NO_HANDPHONE: '085268112299'
    }
];

const TIMESTAMP_FORMAT_OPTIONS = [
    { id: 'd_MMM_yyyy_dot_sec', label: '8 Des 2026 00.17.07' },
    { id: 'dd_MM_yy_dot_min', label: '08/12/26 00.17' },
    { id: 'd_MMM_yyyy_col_sec', label: '8 Des 2026 00:17:07' },
    { id: 'dddd_dd_MMMM_yyyy_col_sec', label: 'Selasa, 08 Desember 2026 00:17:07' },
    { id: 'dd_MM_yy_col_sec', label: '08/12/26 00:17:07' },
    { id: 'd_MMM_yyyy_ms3', label: '8 Des 2026 00:17:07.384' },
    { id: 'd_MMM_yyyy_ms2', label: '8 Des 2026 00:17:07.38' },
    { id: 'd_MMM_yyyy_ms1', label: '8 Des 2026 00:17:07.3' },
    { id: 'dddd_dd_MMMM_yyyy_ms3', label: 'Selasa, 08 Desember 2026 00:17:07.384' },
    { id: 'dddd_dd_MMMM_yyyy_ms2', label: 'Selasa, 08 Desember 2026 00:17:07.38' },
    { id: 'dddd_dd_MMMM_yyyy_ms1', label: 'Selasa, 08 Desember 2026 00:17:07.3' },
    { id: 'dd_MM_yy_ms3', label: '08/12/26 00:17:07.384' },
    { id: 'dd_MM_yy_ms2', label: '08/12/26 00:17:07.38' },
    { id: 'dd_MM_yy_ms1', label: '08/12/26 00:17:07.3' },
    { id: 'd_MMMM_yyyy_dot_wib', label: '8 Desember 2026 00.17.07 WIB' },
    { id: 'dddd_dd_MMMM_yyyy_dot_fulltz', label: 'Selasa, 08 Desember 2026 00.17.07 Waktu Indonesia Barat' },
    { id: 'dddd_dd_MMMM_yyyy_dot_wib', label: 'Selasa, 08 Desember 2026 00.17.07 WIB' },
    { id: 'dddd_dd_MMMM_yyyy_dot_sec', label: 'Selasa, 08 Desember 2026 00.17.07' },
    { id: 'dddd_dd_MMMM_yyyy_dot_min', label: 'Selasa, 08 Desember 2026 00.17' },
    { id: 'd_MMMM_yyyy_dot_fulltz', label: '8 Desember 2026 00.17.07 Waktu Indonesia Barat' },
    { id: 'd_MMMM_yyyy_dot_sec', label: '8 Desember 2026 00.17.07' },
    { id: 'd_MMMM_yyyy_dot_min', label: '8 Desember 2026 00.17' },
    { id: 'd_MMM_yyyy_dot_fulltz', label: '8 Des 2026 00.17.07 Waktu Indonesia Barat' },
    { id: 'd_MMM_yyyy_dot_wib', label: '8 Des 2026 00.17.07 WIB' },
    { id: 'd_MMM_yyyy_dot_min', label: '8 Des 2026 00.17' },
    { id: 'dd_MM_yy_dot_fulltz', label: '08/12/26 00.17.07 Waktu Indonesia Barat' },
    { id: 'dd_MM_yy_dot_wib', label: '08/12/26 00.17.07 WIB' },
    { id: 'dd_MM_yy_dot_sec', label: '08/12/26 00.17.07' },
    { id: 'd_MMMM_yyyy_only', label: '8 Desember 2026' },
    { id: 'dddd_dd_MMMM_yyyy_only', label: 'Selasa, 08 Desember 2026' },
    { id: 'd_MMM_yyyy_only', label: '8 Des 2026' },
    { id: 'dd_MM_yy_only', label: '08/12/26' },
    { id: 'd_MMMM_yyyy_col_min', label: '8 Desember 2026 00:17' },
    { id: 'dddd_dd_MMMM_yyyy_col_min', label: 'Selasa, 08 Desember 2026 00:17' },
    { id: 'dd_MM_yy_col_min', label: '08/12/26 00:17' },
    { id: 'MM_dd_yyyy_col_sec', label: '12/08/2026 00:17:07' },
    { id: 'MM_dd_yyyy_col_min', label: '12/08/2026 00:17' },
    { id: 'MM_dd_yyyy_only', label: '12/08/2026' },
    { id: 'dd_MM_yyyy_col_sec', label: '08/12/2026 00:17:07' },
    { id: 'dd_MM_yyyy_col_min', label: '08/12/2026 00:17' },
    { id: 'dd_MM_yyyy_only', label: '08/12/2026' },
    { id: 'yyyy_MM_dd_dash_sec', label: '2026-12-08 00:17:07' },
    { id: 'yyyy_MM_dd_dash_min', label: '2026-12-08 00:17' },
    { id: 'yyyy_MM_dd_slash_sec', label: '2026/12/08 00:17:07' },
    { id: 'yyyy_MM_dd_slash_min', label: '2026/12/08 00:17' },
    { id: 'yyyy_MM_dd_slash_only', label: '2026/12/08' },
    { id: 'dd_MMM_yyyy_ampm_sec', label: '08 Des 2026 12:17:07 AM' },
    { id: 'MM_dd_yy_ampm_min', label: '12/08/26 12:17AM' },
    { id: 'MMM_dd_yyyy_ampm_min', label: 'Des 08, 2026 12:17AM' },
    { id: 'MMMM_dd_yyyy_ampm_min', label: 'Desember 08, 2026 12:17AM' },
    { id: 'ddd_MMMM_dd_yyyy_ampm_min', label: 'Sel, Desember 08, 2026 12:17AM' },
    { id: 'dddd_MMMM_dd_yyyy_ampm_min', label: 'Selasa, Desember 08, 2026 12:17AM' },
    { id: 'dddd_MMMM_dd_yyyy_col_min', label: 'Selasa, Desember 08, 2026 00:17' },
    { id: 'ddd_dd_MMM_yyyy_col_sec', label: 'Sel, 08 Des 2026 00:17:07' },
    { id: 'dd_MMM_yyyy_dash_min', label: '08-Des-2026 00:17' },
    { id: 'dd_MMM_yyyy_dash_only', label: '08-Des-2026' },
    { id: 'time_col_sec_only', label: '00:17:07' },
    { id: 'time_col_min_only', label: '00:17' },
    { id: 'time_ampm_sec_only', label: '12:17:07 AM' },
    { id: 'time_ampm_min_only', label: '12:17AM' },
    { id: 'dd_MM_yyyy_dot_only', label: '08.12.2026' },
    { id: 'dd_MM_yyyy_dot_col_sec', label: '08.12.2026 00:17:07' },
    { id: 'MM_dd_yyyy_dot_only', label: '12.08.2026' },
    { id: 'MM_dd_yyyy_dot_col_sec', label: '12.08.2026 00:17:07' },
    { id: 'MM_dd_yyyy_ms2', label: '12/08/2026 00:17:07.38' },
    { id: 'MM_dd_yyyy_ms1', label: '12/08/2026 00:17:07.3' },
    { id: 'yyyy_MM_dd_dash_ms2', label: '2026-12-08 00:17:07.38' },
    { id: 'dd_MM_yyyy_ms1', label: '08/12/2026 00:17:07.3' },
    { id: 'time_ms3_only', label: '00:17:07.384' },
    { id: 'time_ms2_only', label: '00:17:07.38' },
    { id: 'MMM_dd_yyyy_comma_ms3', label: 'Des 08 2026, 00:17:07.384' },
    { id: 'ddd_MMMM_dd_yyyy_comma_ms2', label: 'Sel, Desember 08 2026, 00:17:07.38' },
    { id: 'ddd_MMM_dd_yyyy_comma_ms1', label: 'Sel, Des 08 2026, 00:17:07.3' },
    { id: 'ddd_MMM_d_yyyy_00ampm', label: 'Sel, Des 8, 2026 00:17AM' },
    { id: 'dd_MMMM_yyyy_only', label: '08 Desember 2026' }
];

function formatDateByPattern(dateObj, pattern) {
    const mShort = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][dateObj.getMonth()];
    const mLong = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'][dateObj.getMonth()];
    const dLong = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][dateObj.getDay()];
    const dShort = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'][dateObj.getDay()];

    const d = dateObj.getDate();
    const dd = String(d).padStart(2, '0');
    const m = dateObj.getMonth() + 1;
    const mm = String(m).padStart(2, '0');
    const yyyy = dateObj.getFullYear();
    const yy = String(yyyy).slice(-2);

    const h24 = dateObj.getHours();
    const HH = String(h24).padStart(2, '0');
    const min = String(dateObj.getMinutes()).padStart(2, '0');
    const ss = String(dateObj.getSeconds()).padStart(2, '0');
    const ms = dateObj.getMilliseconds();
    const ms3 = String(ms).padStart(3, '0');
    const ms2 = String(Math.floor(ms / 10)).padStart(2, '0');
    const ms1 = String(Math.floor(ms / 100));

    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    const hh12 = String(h12).padStart(2, '0');

    const map = {
        'd_MMM_yyyy_dot': `${d} ${mShort} ${yyyy} ${HH}.${min}.${ss}`,
        'd_MMM_yyyy_dot_sec': `${d} ${mShort} ${yyyy} ${HH}.${min}.${ss}`,
        'dd_MM_yy_dot_min': `${dd}/${mm}/${yy} ${HH}.${min}`,
        'd_MMM_yyyy_col_sec': `${d} ${mShort} ${yyyy} ${HH}:${min}:${ss}`,
        'dddd_dd_MMMM_yyyy_col_sec': `${dLong}, ${dd} ${mLong} ${yyyy} ${HH}:${min}:${ss}`,
        'dd_MM_yy_col_sec': `${dd}/${mm}/${yy} ${HH}:${min}:${ss}`,
        'd_MMM_yyyy_ms3': `${d} ${mShort} ${yyyy} ${HH}:${min}:${ss}.${ms3}`,
        'd_MMM_yyyy_ms2': `${d} ${mShort} ${yyyy} ${HH}:${min}:${ss}.${ms2}`,
        'd_MMM_yyyy_ms1': `${d} ${mShort} ${yyyy} ${HH}:${min}:${ss}.${ms1}`,
        'dddd_dd_MMMM_yyyy_ms3': `${dLong}, ${dd} ${mLong} ${yyyy} ${HH}:${min}:${ss}.${ms3}`,
        'dddd_dd_MMMM_yyyy_ms2': `${dLong}, ${dd} ${mLong} ${yyyy} ${HH}:${min}:${ss}.${ms2}`,
        'dddd_dd_MMMM_yyyy_ms1': `${dLong}, ${dd} ${mLong} ${yyyy} ${HH}:${min}:${ss}.${ms1}`,
        'dd_MM_yy_ms3': `${dd}/${mm}/${yy} ${HH}:${min}:${ss}.${ms3}`,
        'dd_MM_yy_ms2': `${dd}/${mm}/${yy} ${HH}:${min}:${ss}.${ms2}`,
        'dd_MM_yy_ms1': `${dd}/${mm}/${yy} ${HH}:${min}:${ss}.${ms1}`,
        'd_MMMM_yyyy_dot_wib': `${d} ${mLong} ${yyyy} ${HH}.${min}.${ss} WIB`,
        'dddd_dd_MMMM_yyyy_dot_fulltz': `${dLong}, ${dd} ${mLong} ${yyyy} ${HH}.${min}.${ss} Waktu Indonesia Barat`,
        'dddd_dd_MMMM_yyyy_dot_wib': `${dLong}, ${dd} ${mLong} ${yyyy} ${HH}.${min}.${ss} WIB`,
        'dddd_dd_MMMM_yyyy_dot_sec': `${dLong}, ${dd} ${mLong} ${yyyy} ${HH}.${min}.${ss}`,
        'dddd_dd_MMMM_yyyy_dot_min': `${dLong}, ${dd} ${mLong} ${yyyy} ${HH}.${min}`,
        'd_MMMM_yyyy_dot_fulltz': `${d} ${mLong} ${yyyy} ${HH}.${min}.${ss} Waktu Indonesia Barat`,
        'd_MMMM_yyyy_dot_sec': `${d} ${mLong} ${yyyy} ${HH}.${min}.${ss}`,
        'd_MMMM_yyyy_dot_min': `${d} ${mLong} ${yyyy} ${HH}.${min}`,
        'd_MMM_yyyy_dot_fulltz': `${d} ${mShort} ${yyyy} ${HH}.${min}.${ss} Waktu Indonesia Barat`,
        'd_MMM_yyyy_dot_wib': `${d} ${mShort} ${yyyy} ${HH}.${min}.${ss} WIB`,
        'd_MMM_yyyy_dot_min': `${d} ${mShort} ${yyyy} ${HH}.${min}`,
        'dd_MM_yy_dot_fulltz': `${dd}/${mm}/${yy} ${HH}.${min}.${ss} Waktu Indonesia Barat`,
        'dd_MM_yy_dot_wib': `${dd}/${mm}/${yy} ${HH}.${min}.${ss} WIB`,
        'dd_MM_yy_dot_sec': `${dd}/${mm}/${yy} ${HH}.${min}.${ss}`,
        'd_MMMM_yyyy_only': `${d} ${mLong} ${yyyy}`,
        'dddd_dd_MMMM_yyyy_only': `${dLong}, ${dd} ${mLong} ${yyyy}`,
        'd_MMM_yyyy_only': `${d} ${mShort} ${yyyy}`,
        'dd_MM_yy_only': `${dd}/${mm}/${yy}`,
        'd_MMMM_yyyy_col_min': `${d} ${mLong} ${yyyy} ${HH}:${min}`,
        'dddd_dd_MMMM_yyyy_col_min': `${dLong}, ${dd} ${mLong} ${yyyy} ${HH}:${min}`,
        'dd_MM_yy_col_min': `${dd}/${mm}/${yy} ${HH}:${min}`,
        'MM_dd_yyyy_col_sec': `${mm}/${dd}/${yyyy} ${HH}:${min}:${ss}`,
        'MM_dd_yyyy_col_min': `${mm}/${dd}/${yyyy} ${HH}:${min}`,
        'MM_dd_yyyy_only': `${mm}/${dd}/${yyyy}`,
        'dd_MM_yyyy_col_sec': `${dd}/${mm}/${yyyy} ${HH}:${min}:${ss}`,
        'dd_MM_yyyy_col_min': `${dd}/${mm}/${yyyy} ${HH}:${min}`,
        'dd_MM_yyyy_only': `${dd}/${mm}/${yyyy}`,
        'yyyy_MM_dd_dash_sec': `${yyyy}-${mm}-${dd} ${HH}:${min}:${ss}`,
        'yyyy_MM_dd_dash_min': `${yyyy}-${mm}-${dd} ${HH}:${min}`,
        'yyyy_MM_dd_slash_sec': `${yyyy}/${mm}/${dd} ${HH}:${min}:${ss}`,
        'yyyy_MM_dd_slash_min': `${yyyy}/${mm}/${dd} ${HH}:${min}`,
        'yyyy_MM_dd_slash_only': `${yyyy}/${mm}/${dd}`,
        'dd_MMM_yyyy_ampm_sec': `${dd} ${mShort} ${yyyy} ${hh12}:${min}:${ss} ${ampm}`,
        'MM_dd_yy_ampm_min': `${mm}/${dd}/${yy} ${hh12}:${min}${ampm}`,
        'MMM_dd_yyyy_ampm_min': `${mShort} ${dd}, ${yyyy} ${hh12}:${min}${ampm}`,
        'MMMM_dd_yyyy_ampm_min': `${mLong} ${dd}, ${yyyy} ${hh12}:${min}${ampm}`,
        'ddd_MMMM_dd_yyyy_ampm_min': `${dShort}, ${mLong} ${dd}, ${yyyy} ${hh12}:${min}${ampm}`,
        'dddd_MMMM_dd_yyyy_ampm_min': `${dLong}, ${mLong} ${dd}, ${yyyy} ${hh12}:${min}${ampm}`,
        'dddd_MMMM_dd_yyyy_col_min': `${dLong}, ${mLong} ${dd}, ${yyyy} ${HH}:${min}`,
        'ddd_dd_MMM_yyyy_col_sec': `${dShort}, ${dd} ${mShort} ${yyyy} ${HH}:${min}:${ss}`,
        'dd_MMM_yyyy_dash_min': `${dd}-${mShort}-${yyyy} ${HH}:${min}`,
        'dd_MMM_yyyy_dash_only': `${dd}-${mShort}-${yyyy}`,
        'time_col_sec_only': `${HH}:${min}:${ss}`,
        'time_col_min_only': `${HH}:${min}`,
        'time_ampm_sec_only': `${hh12}:${min}:${ss} ${ampm}`,
        'time_ampm_min_only': `${hh12}:${min}${ampm}`,
        'dd_MM_yyyy_dot_only': `${dd}.${mm}.${yyyy}`,
        'dd_MM_yyyy_dot_col_sec': `${dd}.${mm}.${yyyy} ${HH}:${min}:${ss}`,
        'MM_dd_yyyy_dot_only': `${mm}.${dd}.${yyyy}`,
        'MM_dd_yyyy_dot_col_sec': `${mm}.${dd}.${yyyy} ${HH}:${min}:${ss}`,
        'MM_dd_yyyy_ms2': `${mm}/${dd}/${yyyy} ${HH}:${min}:${ss}.${ms2}`,
        'MM_dd_yyyy_ms1': `${mm}/${dd}/${yyyy} ${HH}:${min}:${ss}.${ms1}`,
        'yyyy_MM_dd_dash_ms2': `${yyyy}-${mm}-${dd} ${HH}:${min}:${ss}.${ms2}`,
        'dd_MM_yyyy_ms1': `${dd}/${mm}/${yyyy} ${HH}:${min}:${ss}.${ms1}`,
        'time_ms3_only': `${HH}:${min}:${ss}.${ms3}`,
        'time_ms2_only': `${HH}:${min}:${ss}.${ms2}`,
        'MMM_dd_yyyy_comma_ms3': `${mShort} ${dd} ${yyyy}, ${HH}:${min}:${ss}.${ms3}`,
        'ddd_MMMM_dd_yyyy_comma_ms2': `${dShort}, ${mLong} ${dd} ${yyyy}, ${HH}:${min}:${ss}.${ms2}`,
        'ddd_MMM_dd_yyyy_comma_ms1': `${dShort}, ${mShort} ${dd} ${yyyy}, ${HH}:${min}:${ss}.${ms1}`,
        'ddd_MMM_d_yyyy_00ampm': `${dShort}, ${mShort} ${d}, ${yyyy} ${HH}:${min}${ampm}`,
        'dd_MMMM_yyyy_only': `${dd} ${mLong} ${yyyy}`
    };

    return map[pattern] || map['d_MMM_yyyy_dot_sec'];
}

function getDefaultStampStyle() {
    return {
        fontFamily: "'Roboto', 'Noto Sans', sans-serif",
        timeOrder: 'top',
        dateFormat: 'd_MMM_yyyy_dot_sec',
        fontScalePercent: 115,
        stampPos: { xRatio: 0, yRatio: 1, anchorX: 'left', anchorY: 'bottom', isCustomDragged: false },
        colorConfig: { hex: '#ffffff', alpha: 255 },
        strokeConfig: { hex: '#000000', alpha: 0, width: 0 },
        shadowConfig: { hex: '#000000', alpha: 130, radius: 13, x: 1, y: 3 },
        bgConfig: { hex: '#000000', alpha: 0, padding: 8, radius: 6 },
        spacingConfig: { letter: 0, line: -6 },
        marginConfig: { horizontal: 0, vertical: 0 }
    };
}

function getStampStyle() {
    const def = getDefaultStampStyle();
    try {
        const raw = localStorage.getItem(STAMP_STYLE_KEY);
        if (!raw) return def;
        const cfg = JSON.parse(raw);
        return {
            ...def,
            ...cfg,
            stampPos: { ...def.stampPos, ...(cfg.stampPos || {}) },
            colorConfig: { ...def.colorConfig, ...(cfg.colorConfig || {}) },
            strokeConfig: { ...def.strokeConfig, ...(cfg.strokeConfig || {}) },
            shadowConfig: { ...def.shadowConfig, ...(cfg.shadowConfig || {}) },
            bgConfig: { ...def.bgConfig, ...(cfg.bgConfig || {}) },
            spacingConfig: { ...def.spacingConfig, ...(cfg.spacingConfig || {}) },
            marginConfig: { ...def.marginConfig, ...(cfg.marginConfig || {}) }
        };
    } catch (e) {
        return def;
    }
}

function saveStampStyle(cfg) {
    try { localStorage.setItem(STAMP_STYLE_KEY, JSON.stringify(cfg)); } catch (e) {}
}

function hexToRgba(hex, alpha255) {
    const clean = String(hex || '#ffffff').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean.padEnd(6, '0');
    const r = parseInt(full.slice(0, 2), 16) || 0;
    const g = parseInt(full.slice(2, 4), 16) || 0;
    const b = parseInt(full.slice(4, 6), 16) || 0;
    const a = Math.max(0, Math.min(255, Number(alpha255) || 0)) / 255;
    return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
}

// Renderer Bersama (Dipakai oleh kamera.html dan Live Preview pengaturan.html)
function drawStampLinesOnCanvas(ctx, width, height, lines, cfg) {
    if (!lines || !lines.length) return;
    const baseScale = Math.max(width, height) / 1000;
    const fontSize = Math.max(14, Math.round(28 * baseScale * ((cfg.fontScalePercent || 115) / 100)));
    const lineHeight = Math.round(fontSize * 1.18 + ((cfg.spacingConfig?.line || 0) * 0.6 * baseScale));

    ctx.save();
    ctx.font = '400 ' + fontSize + 'px ' + (cfg.fontFamily || "'Roboto', sans-serif");
    if ('letterSpacing' in ctx) {
        ctx.letterSpacing = (((cfg.spacingConfig?.letter || 0) * 0.5 * baseScale)) + 'px';
    }

    let maxW = 0;
    lines.forEach(l => {
        const tw = ctx.measureText(l).width;
        if (tw > maxW) maxW = tw;
    });
    const totalH = (lines.length - 1) * lineHeight + fontSize;

    const marginX = Math.round((cfg.marginConfig?.horizontal || 0) * baseScale);
    const marginY = Math.round((cfg.marginConfig?.vertical || 0) * baseScale);
    const pos = cfg.stampPos || { anchorX: 'left', anchorY: 'bottom' };

    const bgAlpha = cfg.bgConfig?.alpha || 0;
    const bgPad = bgAlpha > 0 ? Math.round((cfg.bgConfig?.padding || 8) * baseScale) : 0;

    let left = pos.anchorX === 'right' ? (width - maxW - marginX - bgPad) : (marginX + bgPad);
    let top = pos.anchorY === 'bottom' ? (height - totalH - marginY - bgPad) : (marginY + bgPad);
    left = Math.max(bgPad, Math.min(Math.max(bgPad, width - maxW - bgPad), left));
    top = Math.max(bgPad, Math.min(Math.max(bgPad, height - totalH - bgPad), top));

    // 1. Background Box (jika Alpha > 0)
    if (bgAlpha > 0) {
        ctx.save();
        ctx.fillStyle = hexToRgba(cfg.bgConfig.hex || '#000000', bgAlpha);
        const rx = left - bgPad;
        const ry = top - bgPad;
        const rw = maxW + bgPad * 2;
        const rh = totalH + bgPad * 2;
        const rad = Math.round((cfg.bgConfig.radius || 6) * baseScale);
        if (ctx.roundRect) {
            ctx.beginPath();
            ctx.roundRect(rx, ry, rw, rh, rad);
            ctx.fill();
        } else {
            ctx.fillRect(rx, ry, rw, rh);
        }
        ctx.restore();
    }

    const alignRight = pos.anchorX === 'right';
    ctx.textAlign = alignRight ? 'right' : 'left';
    ctx.textBaseline = 'top';

    // 2. Shadow Teks
    const shAlpha = cfg.shadowConfig?.alpha ?? 130;
    ctx.shadowColor = hexToRgba(cfg.shadowConfig?.hex || '#000000', shAlpha);
    ctx.shadowBlur = (cfg.shadowConfig?.radius || 0) * 0.25 * baseScale;
    ctx.shadowOffsetX = (cfg.shadowConfig?.x || 0) * 0.5 * baseScale;
    ctx.shadowOffsetY = (cfg.shadowConfig?.y || 0) * 0.5 * baseScale;

    // 3. Stroke Teks (jika Alpha > 0 & Width > 0)
    const stAlpha = cfg.strokeConfig?.alpha || 0;
    const stWidth = cfg.strokeConfig?.width || 0;
    if (stAlpha > 0 && stWidth > 0) {
        ctx.save();
        ctx.strokeStyle = hexToRgba(cfg.strokeConfig.hex || '#000000', stAlpha);
        ctx.lineWidth = Math.max(1, stWidth * 0.35 * baseScale);
        ctx.lineJoin = 'round';
        lines.forEach((l, i) => {
            ctx.strokeText(l, alignRight ? left + maxW : left, top + i * lineHeight);
        });
        ctx.restore();
    }

    // 4. Fill Teks Utama
    ctx.fillStyle = hexToRgba(cfg.colorConfig?.hex || '#ffffff', cfg.colorConfig?.alpha ?? 255);
    lines.forEach((l, i) => {
        ctx.fillText(l, alignRight ? left + maxW : left, top + i * lineHeight);
    });

    ctx.restore();
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toastNotification');
    const icon = document.getElementById('toastIcon');
    const msg = document.getElementById('toastMessage');
    if (!toast || !icon || !msg) return;
    msg.textContent = message;
    icon.className = type === 'error'
        ? 'fa-solid fa-circle-exclamation text-rose-400 text-sm shrink-0'
        : (type === 'info' ? 'fa-solid fa-circle-info text-blue-400 text-sm shrink-0' : 'fa-solid fa-circle-check text-emerald-400 text-sm shrink-0');
    toast.classList.remove('opacity-0');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => toast.classList.add('opacity-0'), 3500);
}

function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function copyToClipboard(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
}

function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function formatKecamatanPrefix(raw) {
    let clean = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!clean) return 'Kecamatan ';
    while (/^kec(\.|amatan)?\b/i.test(clean)) {
        clean = clean.replace(/^kec(\.|amatan)?\b[\s.:/-]*/i, '').trim();
    }
    return clean ? 'Kecamatan ' + clean : 'Kecamatan ';
}

function formatKotaPrefix(raw) {
    let clean = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!clean) return 'Kota ';
    if (/^kab(\.|upaten)?\b/i.test(clean)) {
        while (/^kab(\.|upaten)?\b/i.test(clean)) {
            clean = clean.replace(/^kab(\.|upaten)?\b[\s.:/-]*/i, '').trim();
        }
        return clean ? 'Kabupaten ' + clean : 'Kabupaten ';
    }
    while (/^kota\b/i.test(clean)) {
        clean = clean.replace(/^kota\b[\s.:/-]*/i, '').trim();
    }
    return clean ? 'Kota ' + clean : 'Kota ';
}

function parseFlexibleDate(val) {
    if (!val) return null;
    if (typeof val === 'number' && val > 20000 && val < 90000) {
        const d = new Date(Math.floor(val - 25569) * 86400 * 1000);
        return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    }
    const str = String(val).trim();
    const iso = str.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (iso) return new Date(parseInt(iso[1], 10), parseInt(iso[2], 10) - 1, parseInt(iso[3], 10));
    const dmy = str.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
    if (dmy) return new Date(parseInt(dmy[3], 10), parseInt(dmy[2], 10) - 1, parseInt(dmy[1], 10));
    const d = new Date(str);
    return isNaN(d.getTime()) ? null : new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function calculateRealtimeOvd(tglDueVal, fallbackOver) {
    const due = parseFlexibleDate(tglDueVal);
    if (due) {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const diff = Math.floor((today.getTime() - due.getTime()) / 86400000);
        return diff > 0 ? diff : 0;
    }
    const parsed = parseInt(String(fallbackOver || '0').replace(/[^\d-]/g, ''), 10);
    return isNaN(parsed) ? 0 : Math.max(0, parsed);
}

function formatSaldoRoundedJuta(raw) {
    if (!raw) return '';
    const num = parseFloat(String(raw).replace(/[^0-9.]/g, ''));
    if (isNaN(num)) return String(raw);
    return (num >= 10000 ? Math.round(num / 1000000) : Math.round(num)) + 'JT';
}

function formatRupiahSimple(val) {
    const num = Number(String(val || '').replace(/[^0-9]/g, ''));
    return !num ? (val || '-') : 'Rp ' + num.toLocaleString('id-ID');
}

function formatDisplayDate(val) {
    const d = parseFlexibleDate(val);
    return d ? d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : (val || '-');
}

function openRecapDb() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
                db.createObjectStore(IDB_STORE, { keyPath: 'id', autoIncrement: true }).createIndex('dateKey', 'dateKey', { unique: false });
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function updateGlobalRecapBadge() {
    const badge = document.getElementById('navRecapBadge');
    if (!badge) return;
    try {
        const db = await openRecapDb();
        const req = db.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).index('dateKey').getAll(getTodayKey());
        req.onsuccess = () => {
            const count = (req.result || []).length;
            badge.textContent = count;
            badge.classList.toggle('hidden', count === 0);
        };
    } catch (e) {}
}

function renderHeaderAndNav(activePage) {
    const isDarkPage = activePage === 'pengaturan';
    const headerHtml = `
    <header class="sticky top-0 z-40 ${isDarkPage ? 'bg-[#121212]/90 text-white border-neutral-800' : 'bg-white/90 text-zinc-950 border-zinc-200/80'} backdrop-blur-md border-b">
        <div class="max-w-xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
            <a href="index.html" class="flex items-center gap-2.5 min-w-0">
                <div class="w-8 h-8 rounded-full ${isDarkPage ? 'bg-white text-black' : 'bg-zinc-950 text-white'} flex items-center justify-center shrink-0 shadow-xs">
                    <i class="fa-solid fa-bolt text-sm"></i>
                </div>
                <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                        <span class="font-extrabold text-[17px] tracking-tight leading-none">LANTAK LaH</span>
                        <span class="px-1.5 py-0.5 rounded-full ${isDarkPage ? 'bg-neutral-800 text-neutral-300 border-neutral-700' : 'bg-zinc-100 text-zinc-700 border-zinc-300'} border text-[9px] font-extrabold uppercase tracking-wider leading-none">PRO</span>
                    </div>
                    <p class="text-[10px] ${isDarkPage ? 'text-neutral-400' : 'text-zinc-500'} leading-tight mt-0.5">
                        Laporan Analisa Nasabah<br>&amp; Tracking Area Kunjungan Lapangan Harian
                    </p>
                </div>
            </a>
            <span class="text-[11px] font-semibold ${isDarkPage ? 'text-neutral-400' : 'text-zinc-400'} shrink-0">kito-ar.my.id</span>
        </div>
    </header>`;

    const navItems = [
        { id: 'konsumen', href: 'index.html', iconActive: 'fa-solid fa-house', iconIdle: 'fa-solid fa-house', label: 'Konsumen' },
        { id: 'kamera', href: 'kamera.html', iconActive: 'fa-solid fa-camera', iconIdle: 'fa-solid fa-camera', label: 'Kamera' },
        { id: 'rekap', href: 'rekap.html', iconActive: 'fa-solid fa-clock-rotate-left', iconIdle: 'fa-solid fa-clock-rotate-left', label: 'Rekap', badge: true },
        { id: 'pengaturan', href: 'pengaturan.html', iconActive: 'fa-solid fa-sliders', iconIdle: 'fa-solid fa-sliders', label: 'Setting' }
    ];

    const navHtml = `
    <nav class="fixed bottom-0 left-0 right-0 z-40 ${isDarkPage ? 'bg-[#121212]/95 border-neutral-800' : 'bg-white/95 border-zinc-200/80'} backdrop-blur-md border-t">
        <div class="max-w-xl mx-auto grid grid-cols-4 h-14">
            ${navItems.map(item => {
                const isActive = item.id === activePage;
                const colorClass = isDarkPage
                    ? (isActive ? 'text-white' : 'text-neutral-500 hover:text-neutral-300')
                    : (isActive ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-700');
                return `
                <a href="${item.href}" class="relative flex flex-col items-center justify-center gap-0.5 transition ${colorClass}">
                    <div class="relative">
                        <i class="${isActive ? item.iconActive : item.iconIdle} text-[19px]"></i>
                        ${item.badge ? '<span id="navRecapBadge" class="hidden absolute -top-1 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-zinc-950 text-white text-[9px] font-extrabold flex items-center justify-center border border-white">0</span>' : ''}
                    </div>
                    <span class="text-[10px] ${isActive ? 'font-extrabold' : 'font-medium'}">${item.label}</span>
                </a>`;
            }).join('')}
        </div>
    </nav>
    <div id="toastNotification" class="fixed bottom-18 left-1/2 -translate-x-1/2 z-50 pointer-events-none opacity-0 transition-opacity duration-300 w-[90%] max-w-sm">
        <div class="bg-zinc-950 text-white text-xs font-semibold px-4 py-3 rounded-full shadow-xl flex items-center justify-center gap-2 border border-zinc-800">
            <i id="toastIcon" class="fa-solid fa-circle-check text-emerald-400 text-sm shrink-0"></i>
            <span id="toastMessage" class="leading-snug truncate">Notifikasi</span>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('afterbegin', headerHtml);
    document.body.insertAdjacentHTML('beforeend', navHtml);
    updateGlobalRecapBadge();
}