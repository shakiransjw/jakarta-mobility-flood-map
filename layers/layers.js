var wms_layers = [];


        var lyr_GoogleRoads_0 = new ol.layer.Tile({
            'title': 'Google Roads',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=h&x={x}&y={y}&z={z}'
            })
        });
var format_PetaGenangan2002_1 = new ol.format.GeoJSON();
var features_PetaGenangan2002_1 = format_PetaGenangan2002_1.readFeatures(json_PetaGenangan2002_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetaGenangan2002_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaGenangan2002_1.addFeatures(features_PetaGenangan2002_1);
var lyr_PetaGenangan2002_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaGenangan2002_1, 
                style: style_PetaGenangan2002_1,
                popuplayertitle: 'Peta Genangan 2002',
                interactive: true,
                title: '<img src="styles/legend/PetaGenangan2002_1.png" /> Peta Genangan 2002'
            });
var format_Batas_Adm_KabKota_LN_2 = new ol.format.GeoJSON();
var features_Batas_Adm_KabKota_LN_2 = format_Batas_Adm_KabKota_LN_2.readFeatures(json_Batas_Adm_KabKota_LN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_Adm_KabKota_LN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Adm_KabKota_LN_2.addFeatures(features_Batas_Adm_KabKota_LN_2);
var lyr_Batas_Adm_KabKota_LN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Adm_KabKota_LN_2, 
                style: style_Batas_Adm_KabKota_LN_2,
                popuplayertitle: 'Batas_Adm_KabKota_LN',
                interactive: true,
                title: '<img src="styles/legend/Batas_Adm_KabKota_LN_2.png" /> Batas_Adm_KabKota_LN'
            });
var format_JalurTransjakarta_3 = new ol.format.GeoJSON();
var features_JalurTransjakarta_3 = format_JalurTransjakarta_3.readFeatures(json_JalurTransjakarta_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalurTransjakarta_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurTransjakarta_3.addFeatures(features_JalurTransjakarta_3);
var lyr_JalurTransjakarta_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurTransjakarta_3, 
                style: style_JalurTransjakarta_3,
                popuplayertitle: 'Jalur Transjakarta',
                interactive: true,
    title: 'Jalur Transjakarta<br />\
    <img src="styles/legend/JalurTransjakarta_3_0.png" /> Adam Malik - Joglo<br />\
    <img src="styles/legend/JalurTransjakarta_3_1.png" /> Ancol Barat - Pulogadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_2.png" /> Ancol Barat - Terminal Muara Angke<br />\
    <img src="styles/legend/JalurTransjakarta_3_3.png" /> Andara - Stasiun Universitas Pancasila<br />\
    <img src="styles/legend/JalurTransjakarta_3_4.png" /> Asemka Explorer<br />\
    <img src="styles/legend/JalurTransjakarta_3_5.png" /> Atrium - Budi Utomo<br />\
    <img src="styles/legend/JalurTransjakarta_3_6.png" /> Balai Kota - JIEXPO<br />\
    <img src="styles/legend/JalurTransjakarta_3_7.png" /> Banjar Wijaya - Petamburan<br />\
    <img src="styles/legend/JalurTransjakarta_3_8.png" /> Batusari - Grogol<br />\
    <img src="styles/legend/JalurTransjakarta_3_9.png" /> Bekasi Barat - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_10.png" /> Bekasi Barat - Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_11.png" /> Bekasi Timur - Cawang<br />\
    <img src="styles/legend/JalurTransjakarta_3_12.png" /> Bekasi Timur - Juanda<br />\
    <img src="styles/legend/JalurTransjakarta_3_13.png" /> Bekasi Timur - Kalideres<br />\
    <img src="styles/legend/JalurTransjakarta_3_14.png" /> Bekasi Timur - Tebet<br />\
    <img src="styles/legend/JalurTransjakarta_3_15.png" /> Bintara - Cipinang Indah<br />\
    <img src="styles/legend/JalurTransjakarta_3_16.png" /> Bintaro - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_17.png" /> Bintaro - Fatmawati<br />\
    <img src="styles/legend/JalurTransjakarta_3_18.png" /> Blok M - Andara<br />\
    <img src="styles/legend/JalurTransjakarta_3_19.png" /> Blok M - Balai Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_20.png" /> Blok M - Bintaro Plaza<br />\
    <img src="styles/legend/JalurTransjakarta_3_21.png" /> Blok M - Depok<br />\
    <img src="styles/legend/JalurTransjakarta_3_22.png" /> Blok M - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_23.png" /> Blok M - Lebak Bulus<br />\
    <img src="styles/legend/JalurTransjakarta_3_24.png" /> Blok M - Lebak Bulus via Radio Dalam<br />\
    <img src="styles/legend/JalurTransjakarta_3_25.png" /> Blok M - Lebak Bulus via Taman Puring<br />\
    <img src="styles/legend/JalurTransjakarta_3_26.png" /> Blok M - Pasar Minggu<br />\
    <img src="styles/legend/JalurTransjakarta_3_27.png" /> Blok M - PGC<br />\
    <img src="styles/legend/JalurTransjakarta_3_28.png" /> Blok M - Ragunan via Antasari<br />\
    <img src="styles/legend/JalurTransjakarta_3_29.png" /> BNN - Cawang Soetoyo<br />\
    <img src="styles/legend/JalurTransjakarta_3_30.png" /> BSD - Jelambar<br />\
    <img src="styles/legend/JalurTransjakarta_3_31.png" /> Bulak Ringin - Kampung Rambutan<br />\
    <img src="styles/legend/JalurTransjakarta_3_32.png" /> Bundaran Senayan - Harmoni<br />\
    <img src="styles/legend/JalurTransjakarta_3_33.png" /> Cawang - St. Kereta Cepat Halim<br />\
    <img src="styles/legend/JalurTransjakarta_3_34.png" /> Cawang Sentral - Lubang Buaya<br />\
    <img src="styles/legend/JalurTransjakarta_3_35.png" /> Cawang UKI - JIS<br />\
    <img src="styles/legend/JalurTransjakarta_3_36.png" /> Cempaka Putih - Pulo Gadung via Kelapa Gading<br />\
    <img src="styles/legend/JalurTransjakarta_3_37.png" /> Cibubur - Ancol<br />\
    <img src="styles/legend/JalurTransjakarta_3_38.png" /> Cibubur - Balai Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_39.png" /> Cibubur - Cawang Sentral<br />\
    <img src="styles/legend/JalurTransjakarta_3_40.png" /> Cibubur - Kampung Rambutan<br />\
    <img src="styles/legend/JalurTransjakarta_3_41.png" /> Cibubur - Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_42.png" /> Cibubur - Pluit<br />\
    <img src="styles/legend/JalurTransjakarta_3_43.png" /> Cibubur - Tanjung Priok<br />\
    <img src="styles/legend/JalurTransjakarta_3_44.png" /> Cilangkap - Cililitan<br />\
    <img src="styles/legend/JalurTransjakarta_3_45.png" /> Cililitan - Ancol<br />\
    <img src="styles/legend/JalurTransjakarta_3_46.png" /> Cililitan - Condet<br />\
    <img src="styles/legend/JalurTransjakarta_3_47.png" /> Cililitan - Condet via Kayu Manis<br />\
    <img src="styles/legend/JalurTransjakarta_3_48.png" /> Cililitan - Dwikora<br />\
    <img src="styles/legend/JalurTransjakarta_3_49.png" /> Cililitan - Grogol<br />\
    <img src="styles/legend/JalurTransjakarta_3_50.png" /> Cililitan - Juanda<br />\
    <img src="styles/legend/JalurTransjakarta_3_51.png" /> Cililitan - Kampung Pulo<br />\
    <img src="styles/legend/JalurTransjakarta_3_52.png" /> Cilincing - Bend. Melayu<br />\
    <img src="styles/legend/JalurTransjakarta_3_53.png" /> Cilincing - Rorotan<br />\
    <img src="styles/legend/JalurTransjakarta_3_54.png" /> Cinere - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_55.png" /> Cinere - Bundaran Senayan<br />\
    <img src="styles/legend/JalurTransjakarta_3_56.png" /> Cinere - Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_57.png" /> Cipedak - Pasar Minggu<br />\
    <img src="styles/legend/JalurTransjakarta_3_58.png" /> Ciputat - CSW<br />\
    <img src="styles/legend/JalurTransjakarta_3_59.png" /> Ciputat - Kampung Rambutan<br />\
    <img src="styles/legend/JalurTransjakarta_3_60.png" /> CSW - Kramat Pela<br />\
    <img src="styles/legend/JalurTransjakarta_3_61.png" /> CSW - Pakubuwono<br />\
    <img src="styles/legend/JalurTransjakarta_3_62.png" /> CSW - Wijaya<br />\
    <img src="styles/legend/JalurTransjakarta_3_63.png" /> Depok - Cawang Sentral via Cibubur<br />\
    <img src="styles/legend/JalurTransjakarta_3_64.png" /> Dukuh Atas - Kota via Bunsen<br />\
    <img src="styles/legend/JalurTransjakarta_3_65.png" /> Dukuh Atas - Kuningan via Semanggi<br />\
    <img src="styles/legend/JalurTransjakarta_3_66.png" /> Dukuh Atas - Sam Ratulangi via Semanggi<br />\
    <img src="styles/legend/JalurTransjakarta_3_67.png" /> Dukuh Atas - Tanah Abang<br />\
    <img src="styles/legend/JalurTransjakarta_3_68.png" /> Duren Tiga - Blok M via Bangka Raya<br />\
    <img src="styles/legend/JalurTransjakarta_3_69.png" /> Dwikora - Halim<br />\
    <img src="styles/legend/JalurTransjakarta_3_70.png" /> Galunggung - Casablanca via Epicentrum Raya<br />\
    <img src="styles/legend/JalurTransjakarta_3_71.png" /> Gondangdia - Balai Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_72.png" /> Gondangdia - Cikini via Kramat Raya<br />\
    <img src="styles/legend/JalurTransjakarta_3_73.png" /> Gondangdia - Cikini via Salemba Raya<br />\
    <img src="styles/legend/JalurTransjakarta_3_74.png" /> Grogol - Benhil<br />\
    <img src="styles/legend/JalurTransjakarta_3_75.png" /> Grogol - Kapuk<br />\
    <img src="styles/legend/JalurTransjakarta_3_76.png" /> Grogol - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_77.png" /> Grogol - Meruya via Roxy<br />\
    <img src="styles/legend/JalurTransjakarta_3_78.png" /> Grogol - Pesing<br />\
    <img src="styles/legend/JalurTransjakarta_3_79.png" /> Grogol - Pos Pengumben via Slipi<br />\
    <img src="styles/legend/JalurTransjakarta_3_80.png" /> Grogol - Srengseng<br />\
    <img src="styles/legend/JalurTransjakarta_3_81.png" /> Grogol - TU Gas via Roxy<br />\
    <img src="styles/legend/JalurTransjakarta_3_82.png" /> Grogol - Tubagus Angke<br />\
    <img src="styles/legend/JalurTransjakarta_3_83.png" /> Halim - Matraman<br />\
    <img src="styles/legend/JalurTransjakarta_3_84.png" /> Harapan Baru - Pulo Gebang via Rawa Kuning<br />\
    <img src="styles/legend/JalurTransjakarta_3_85.png" /> Harapan Indah - Pulo Gadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_86.png" /> History of Jakarta Explorer<br />\
    <img src="styles/legend/JalurTransjakarta_3_87.png" /> ITC Cempaka Mas - Mardani<br />\
    <img src="styles/legend/JalurTransjakarta_3_88.png" /> Jakarta Belanja<br />\
    <img src="styles/legend/JalurTransjakarta_3_89.png" /> Jakarta Garden City - Harapan Indah<br />\
    <img src="styles/legend/JalurTransjakarta_3_90.png" /> Jakarta International Stadium - Senen<br />\
    <img src="styles/legend/JalurTransjakarta_3_91.png" /> Jatibening - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_92.png" /> Jatibening - Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_93.png" /> Jelambar - Juanda<br />\
    <img src="styles/legend/JalurTransjakarta_3_94.png" /> Jembatan Garden - PuriBeta<br />\
    <img src="styles/legend/JalurTransjakarta_3_95.png" /> Jeruk Purut - Kebayoran Lama<br />\
    <img src="styles/legend/JalurTransjakarta_3_96.png" /> JIS - Term. Muara Angke<br />\
    <img src="styles/legend/JalurTransjakarta_3_97.png" /> Jln. Industri Raya - Perintis Kemerdekaan<br />\
    <img src="styles/legend/JalurTransjakarta_3_98.png" /> Joglo - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_99.png" /> JPM Tanah Abang - Dukuh Atas<br />\
    <img src="styles/legend/JalurTransjakarta_3_100.png" /> Juanda - Ancol<br />\
    <img src="styles/legend/JalurTransjakarta_3_101.png" /> Juanda - Bundaran HI via Pasar Baru<br />\
    <img src="styles/legend/JalurTransjakarta_3_102.png" /> Juanda - Jakarta International Stadium<br />\
    <img src="styles/legend/JalurTransjakarta_3_103.png" /> Kalibata - Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_104.png" /> Kalideres - Gelora Bung Karno<br />\
    <img src="styles/legend/JalurTransjakarta_3_105.png" /> Kalideres - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_106.png" /> Kalideres - Monas via Veteran<br />\
    <img src="styles/legend/JalurTransjakarta_3_107.png" /> Kalideres - Muara Angke<br />\
    <img src="styles/legend/JalurTransjakarta_3_108.png" /> Kalideres - Muara Baru<br />\
    <img src="styles/legend/JalurTransjakarta_3_109.png" /> Kalideres - Perintis Kemerdekaan<br />\
    <img src="styles/legend/JalurTransjakarta_3_110.png" /> Kalideres - Perkantoran Soekarno-Hatta<br />\
    <img src="styles/legend/JalurTransjakarta_3_111.png" /> Kalideres - Puri Kembangan<br />\
    <img src="styles/legend/JalurTransjakarta_3_112.png" /> Kalimalang - Duren Sawit<br />\
    <img src="styles/legend/JalurTransjakarta_3_113.png" /> Kalimalang - Karet Tengsin<br />\
    <img src="styles/legend/JalurTransjakarta_3_114.png" /> Kampung Melayu - Ancol<br />\
    <img src="styles/legend/JalurTransjakarta_3_115.png" /> Kampung Melayu - Bogor<br />\
    <img src="styles/legend/JalurTransjakarta_3_116.png" /> Kampung Melayu - Duren Sawit<br />\
    <img src="styles/legend/JalurTransjakarta_3_117.png" /> Kampung Melayu - Grogol<br />\
    <img src="styles/legend/JalurTransjakarta_3_118.png" /> Kampung Melayu - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_119.png" /> Kampung Melayu - Manggarai<br />\
    <img src="styles/legend/JalurTransjakarta_3_120.png" /> Kampung Melayu - Matraman 1<br />\
    <img src="styles/legend/JalurTransjakarta_3_121.png" /> Kampung Melayu - Pondok Kelapa<br />\
    <img src="styles/legend/JalurTransjakarta_3_122.png" /> Kampung Melayu - Pulo Gadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_123.png" /> Kampung Melayu - Pulo Gebang via BKT<br />\
    <img src="styles/legend/JalurTransjakarta_3_124.png" /> Kampung Melayu - Ragunan<br />\
    <img src="styles/legend/JalurTransjakarta_3_125.png" /> Kampung Melayu - Tanah Abang<br />\
    <img src="styles/legend/JalurTransjakarta_3_126.png" /> Kampung Melayu - Tanah Abang via Cikini<br />\
    <img src="styles/legend/JalurTransjakarta_3_127.png" /> Kampung Rambutan - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_128.png" /> Kampung Rambutan - Blok M via Fatmawati<br />\
    <img src="styles/legend/JalurTransjakarta_3_129.png" /> Kampung Rambutan - Gandaria<br />\
    <img src="styles/legend/JalurTransjakarta_3_130.png" /> Kampung Rambutan - Grogol Reformasi<br />\
    <img src="styles/legend/JalurTransjakarta_3_131.png" /> Kampung Rambutan - Juanda via Cempaka Putih<br />\
    <img src="styles/legend/JalurTransjakarta_3_132.png" /> Kampung Rambutan - Kampung Melayu<br />\
    <img src="styles/legend/JalurTransjakarta_3_133.png" /> Kampung Rambutan - Kampung Melayu via Tol HEK<br />\
    <img src="styles/legend/JalurTransjakarta_3_134.png" /> Kampung Rambutan - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_135.png" /> Kampung Rambutan - Lebak Bulus<br />\
    <img src="styles/legend/JalurTransjakarta_3_136.png" /> Kampung Rambutan - Pasar Rebo via Poncol<br />\
    <img src="styles/legend/JalurTransjakarta_3_137.png" /> Kampung Rambutan - Pinang Ranti<br />\
    <img src="styles/legend/JalurTransjakarta_3_138.png" /> Kampung Rambutan - Pondok Gede<br />\
    <img src="styles/legend/JalurTransjakarta_3_139.png" /> Kampung Rambutan - Pulo Gadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_140.png" /> Kampung Rambutan - Ragunan<br />\
    <img src="styles/legend/JalurTransjakarta_3_141.png" /> Kampung Rambutan - Tanjung Priok<br />\
    <img src="styles/legend/JalurTransjakarta_3_142.png" /> Karang Anyar - Ir H Juanda<br />\
    <img src="styles/legend/JalurTransjakarta_3_143.png" /> Kebayoran - Tanah Abang<br />\
    <img src="styles/legend/JalurTransjakarta_3_144.png" /> Kebayoran - Tomang via Palmerah<br />\
    <img src="styles/legend/JalurTransjakarta_3_145.png" /> Kebayoran Lama - Jelambar<br />\
    <img src="styles/legend/JalurTransjakarta_3_146.png" /> Kebayoran Lama - Petamburan<br />\
    <img src="styles/legend/JalurTransjakarta_3_147.png" /> Kebon Jeruk - JIS<br />\
    <img src="styles/legend/JalurTransjakarta_3_148.png" /> Kelapa Gading - Rusun Kemayoran<br />\
    <img src="styles/legend/JalurTransjakarta_3_149.png" /> Kota Tua - PIK<br />\
    <img src="styles/legend/JalurTransjakarta_3_150.png" /> Kota Tua Explorer<br />\
    <img src="styles/legend/JalurTransjakarta_3_151.png" /> Kp. Melayu - KPAD Jatiwaringin<br />\
    <img src="styles/legend/JalurTransjakarta_3_152.png" /> Kramat Jati - Bambu Apus<br />\
    <img src="styles/legend/JalurTransjakarta_3_153.png" /> Kramat Sentiong - Cempaka Putih<br />\
    <img src="styles/legend/JalurTransjakarta_3_154.png" /> Kramat V - Menteng<br />\
    <img src="styles/legend/JalurTransjakarta_3_155.png" /> Kuningan - Karet<br />\
    <img src="styles/legend/JalurTransjakarta_3_156.png" /> Lebak Bulus - Andara<br />\
    <img src="styles/legend/JalurTransjakarta_3_157.png" /> Lebak Bulus - Cipulir<br />\
    <img src="styles/legend/JalurTransjakarta_3_158.png" /> Lebak Bulus - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_159.png" /> Lebak Bulus - Pasar Baru via Tomang<br />\
    <img src="styles/legend/JalurTransjakarta_3_160.png" /> Lebak Bulus - Petukangan<br />\
    <img src="styles/legend/JalurTransjakarta_3_161.png" /> Lebak Bulus - Pondok Aren<br />\
    <img src="styles/legend/JalurTransjakarta_3_162.png" /> Lebak Bulus - Ragunan<br />\
    <img src="styles/legend/JalurTransjakarta_3_163.png" /> Lebak Bulus - Tanah Abang<br />\
    <img src="styles/legend/JalurTransjakarta_3_164.png" /> Lenteng Agung - Aseli<br />\
    <img src="styles/legend/JalurTransjakarta_3_165.png" /> Makam Mbah Priok<br />\
    <img src="styles/legend/JalurTransjakarta_3_166.png" /> Matraman Baru - JIEXPO Kemayoran<br />\
    <img src="styles/legend/JalurTransjakarta_3_167.png" /> Matraman Dalam - Blora<br />\
    <img src="styles/legend/JalurTransjakarta_3_168.png" /> Meruya - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_169.png" /> Monas - Semanggi<br />\
    <img src="styles/legend/JalurTransjakarta_3_170.png" /> Monas Explorer<br />\
    <img src="styles/legend/JalurTransjakarta_3_171.png" /> Pancoran - Halimun via Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_172.png" /> Pangkalan Jati - Rawamangun<br />\
    <img src="styles/legend/JalurTransjakarta_3_173.png" /> Pantai Maju - Balai Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_174.png" /> Pantai Maju - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_175.png" /> Pasar Minggu - Ciganjur via KB Ragunan<br />\
    <img src="styles/legend/JalurTransjakarta_3_176.png" /> Pasar Minggu - Jagakarsa<br />\
    <img src="styles/legend/JalurTransjakarta_3_177.png" /> Pasar Minggu - Rawamangun<br />\
    <img src="styles/legend/JalurTransjakarta_3_178.png" /> Pasar Minggu - Tanah Abang<br />\
    <img src="styles/legend/JalurTransjakarta_3_179.png" /> Pasar Minggu - Velbak via Jeruk Purut<br />\
    <img src="styles/legend/JalurTransjakarta_3_180.png" /> Pasar Rebo - Kalisari<br />\
    <img src="styles/legend/JalurTransjakarta_3_181.png" /> Pasar Rebo - St. LRT Harjamukti via Bulak Sereh<br />\
    <img src="styles/legend/JalurTransjakarta_3_182.png" /> Pasar Rebo - St. LRT Harjamukti via Jln. Kiwi<br />\
    <img src="styles/legend/JalurTransjakarta_3_183.png" /> Pasar Senen - Bendungan Jago<br />\
    <img src="styles/legend/JalurTransjakarta_3_184.png" /> Pasar Ular - Term. Tj. Priok<br />\
    <img src="styles/legend/JalurTransjakarta_3_185.png" /> Pelabuhan Kaliadem - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_186.png" /> Pelabuhan Tanjung Priok - Tanjung Priok<br />\
    <img src="styles/legend/JalurTransjakarta_3_187.png" /> Pemuda Merdeka - Bundaran Senayan<br />\
    <img src="styles/legend/JalurTransjakarta_3_188.png" /> Pemuda Merdeka - Jelambar<br />\
    <img src="styles/legend/JalurTransjakarta_3_189.png" /> Pencakar Langit<br />\
    <img src="styles/legend/JalurTransjakarta_3_190.png" /> Pesanggrahan - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_191.png" /> Pesing - Grogol<br />\
    <img src="styles/legend/JalurTransjakarta_3_192.png" /> PGC - Galunggung<br />\
    <img src="styles/legend/JalurTransjakarta_3_193.png" /> PGC - Tanjung Priok<br />\
    <img src="styles/legend/JalurTransjakarta_3_194.png" /> PGC 1 - JIEXPO Kemayoran<br />\
    <img src="styles/legend/JalurTransjakarta_3_195.png" /> PGC 2 - Tanjung Priok via Tol Sunter<br />\
    <img src="styles/legend/JalurTransjakarta_3_196.png" /> Pinang Ranti - Bundaran Senayan<br />\
    <img src="styles/legend/JalurTransjakarta_3_197.png" /> Pinang Ranti - Kampung Rambutan<br />\
    <img src="styles/legend/JalurTransjakarta_3_198.png" /> Pinang Ranti - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_199.png" /> Pinang Ranti - Pluit<br />\
    <img src="styles/legend/JalurTransjakarta_3_200.png" /> Pinang Ranti - Pulo Gadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_201.png" /> Pinang Ranti - Simpang Cawang<br />\
    <img src="styles/legend/JalurTransjakarta_3_202.png" /> Pluit - Senen<br />\
    <img src="styles/legend/JalurTransjakarta_3_203.png" /> Pondok Cabe - Lebak Bulus<br />\
    <img src="styles/legend/JalurTransjakarta_3_204.png" /> Pondok Kelapa - Cawang Sentral<br />\
    <img src="styles/legend/JalurTransjakarta_3_205.png" /> Pondok Labu - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_206.png" /> Poris Plawad - Juanda<br />\
    <img src="styles/legend/JalurTransjakarta_3_207.png" /> Poris Plawad - Petamburan<br />\
    <img src="styles/legend/JalurTransjakarta_3_208.png" /> Pulo Gadung - Bermis<br />\
    <img src="styles/legend/JalurTransjakarta_3_209.png" /> Pulo Gadung - Galunggung<br />\
    <img src="styles/legend/JalurTransjakarta_3_210.png" /> Pulo Gadung - Harmoni<br />\
    <img src="styles/legend/JalurTransjakarta_3_211.png" /> Pulo Gadung - Kampung Melayu<br />\
    <img src="styles/legend/JalurTransjakarta_3_212.png" /> Pulo Gadung - Kejaksaan Agung<br />\
    <img src="styles/legend/JalurTransjakarta_3_213.png" /> Pulo Gadung - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_214.png" /> Pulo Gadung - Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_215.png" /> Pulo Gadung - Manggarai<br />\
    <img src="styles/legend/JalurTransjakarta_3_216.png" /> Pulo Gadung - Monas<br />\
    <img src="styles/legend/JalurTransjakarta_3_217.png" /> Pulo Gadung - Ragunan<br />\
    <img src="styles/legend/JalurTransjakarta_3_218.png" /> Pulo Gadung - Rawa Buaya via Balai Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_219.png" /> Pulo Gadung - Rusun Pulo Jahe<br />\
    <img src="styles/legend/JalurTransjakarta_3_220.png" /> Pulo Gadung - Tanjung Priok<br />\
    <img src="styles/legend/JalurTransjakarta_3_221.png" /> Pulo Gadung 1 - JIEXPO Kemayoran<br />\
    <img src="styles/legend/JalurTransjakarta_3_222.png" /> Pulo Gebang - Kampung Melayu<br />\
    <img src="styles/legend/JalurTransjakarta_3_223.png" /> Pulo Gebang - Lebak Bulus<br />\
    <img src="styles/legend/JalurTransjakarta_3_224.png" /> Pulo Gebang - Pasar Baru<br />\
    <img src="styles/legend/JalurTransjakarta_3_225.png" /> Pulo Gebang - Pasar Minggu<br />\
    <img src="styles/legend/JalurTransjakarta_3_226.png" /> Pulo Gebang - Pinang Ranti<br />\
    <img src="styles/legend/JalurTransjakarta_3_227.png" /> Pulo Gebang - Pulo Gadung via PIK<br />\
    <img src="styles/legend/JalurTransjakarta_3_228.png" /> Pulo Gebang - Rawamangun<br />\
    <img src="styles/legend/JalurTransjakarta_3_229.png" /> Pulo Gebang - Rorotan<br />\
    <img src="styles/legend/JalurTransjakarta_3_230.png" /> Pulo Gebang - Stasiun Cakung<br />\
    <img src="styles/legend/JalurTransjakarta_3_231.png" /> Pulo Gebang - Stasiun Cakung via Cakung Cilincing<br />\
    <img src="styles/legend/JalurTransjakarta_3_232.png" /> Pulo Gebang - Tanjung Priok<br />\
    <img src="styles/legend/JalurTransjakarta_3_233.png" /> Pulogadung - Tanah Abang<br />\
    <img src="styles/legend/JalurTransjakarta_3_234.png" /> Puri Beta - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_235.png" /> Puri Beta - Dukuh Atas<br />\
    <img src="styles/legend/JalurTransjakarta_3_236.png" /> Puri Beta - Dukuh Atas (Express)<br />\
    <img src="styles/legend/JalurTransjakarta_3_237.png" /> Puri Beta - Kampung Melayu<br />\
    <img src="styles/legend/JalurTransjakarta_3_238.png" /> Puri Beta - Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_239.png" /> Puri Beta - Pancoran Barat<br />\
    <img src="styles/legend/JalurTransjakarta_3_240.png" /> Puri Beta - Ragunan<br />\
    <img src="styles/legend/JalurTransjakarta_3_241.png" /> Puri Beta - Tegal Mampang<br />\
    <img src="styles/legend/JalurTransjakarta_3_242.png" /> Puri Beta 2 - Flyover Kuningan (Express)<br />\
    <img src="styles/legend/JalurTransjakarta_3_243.png" /> Puri Beta 2 - Tegal Mampang<br />\
    <img src="styles/legend/JalurTransjakarta_3_244.png" /> Puri Kembangan - Sentraland Cengkareng<br />\
    <img src="styles/legend/JalurTransjakarta_3_245.png" /> Ragunan - Balai Kota via Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_246.png" /> Ragunan - Balai Kota via Semanggi<br />\
    <img src="styles/legend/JalurTransjakarta_3_247.png" /> Ragunan - Blok M via Kemang<br />\
    <img src="styles/legend/JalurTransjakarta_3_248.png" /> Ragunan - Departemen Pertanian<br />\
    <img src="styles/legend/JalurTransjakarta_3_249.png" /> Ragunan - Galunggung<br />\
    <img src="styles/legend/JalurTransjakarta_3_250.png" /> Ragunan - Gelora Bung Karno<br />\
    <img src="styles/legend/JalurTransjakarta_3_251.png" /> Ragunan - Grogol<br />\
    <img src="styles/legend/JalurTransjakarta_3_252.png" /> Ragunan - Monas via Koridor 13<br />\
    <img src="styles/legend/JalurTransjakarta_3_253.png" /> Ragunan - Stasiun MRT Fatmawati<br />\
    <img src="styles/legend/JalurTransjakarta_3_254.png" /> Rawa Buaya - Benda Raya<br />\
    <img src="styles/legend/JalurTransjakarta_3_255.png" /> Rawa Buaya - Grogol<br />\
    <img src="styles/legend/JalurTransjakarta_3_256.png" /> Rawa Buaya - Rawa Kompeni<br />\
    <img src="styles/legend/JalurTransjakarta_3_257.png" /> Rawamangun - Duren Sawit<br />\
    <img src="styles/legend/JalurTransjakarta_3_258.png" /> Rawamangun - Klender<br />\
    <img src="styles/legend/JalurTransjakarta_3_259.png" /> Rawamangun - Tanah Merah<br />\
    <img src="styles/legend/JalurTransjakarta_3_260.png" /> Rempoa - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_261.png" /> Roxy - Benhil<br />\
    <img src="styles/legend/JalurTransjakarta_3_262.png" /> Roxy Mas - Karet<br />\
    <img src="styles/legend/JalurTransjakarta_3_263.png" /> Rusun Cakung Barat - Pulo Gadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_264.png" /> Rusun Cakung KM 2 - Bukit Duri<br />\
    <img src="styles/legend/JalurTransjakarta_3_265.png" /> Rusun Cipinang Besar Selatan - Halim<br />\
    <img src="styles/legend/JalurTransjakarta_3_266.png" /> Rusun Cipinang Besar Selatan - Kampung Melayu<br />\
    <img src="styles/legend/JalurTransjakarta_3_267.png" /> Rusun Cipinang Besar Utara - Pasar Enjo<br />\
    <img src="styles/legend/JalurTransjakarta_3_268.png" /> Rusun Cipinang Muara - Jatinegara<br />\
    <img src="styles/legend/JalurTransjakarta_3_269.png" /> Rusun Flamboyan - Cengkareng<br />\
    <img src="styles/legend/JalurTransjakarta_3_270.png" /> Rusun Flamboyan - Kalideres<br />\
    <img src="styles/legend/JalurTransjakarta_3_271.png" /> Rusun Jati Rawasari - Senen<br />\
    <img src="styles/legend/JalurTransjakarta_3_272.png" /> Rusun Jatinegara Kaum - Pulo Gadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_273.png" /> Rusun Kapuk Muara - Penjaringan<br />\
    <img src="styles/legend/JalurTransjakarta_3_274.png" /> Rusun Karang Anyar - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_275.png" /> Rusun Karang Anyar - Olimo<br />\
    <img src="styles/legend/JalurTransjakarta_3_276.png" /> Rusun Kemayoran - Taman BMW<br />\
    <img src="styles/legend/JalurTransjakarta_3_277.png" /> Rusun Komarudin - Penggilingan<br />\
    <img src="styles/legend/JalurTransjakarta_3_278.png" /> Rusun Komarudin - Pulo Gadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_279.png" /> Rusun Komarudin - Putaran Balik Babek TNI<br />\
    <img src="styles/legend/JalurTransjakarta_3_280.png" /> Rusun Marunda - Rusun Waduk Pluit<br />\
    <img src="styles/legend/JalurTransjakarta_3_281.png" /> Rusun Marunda - Tanjung Priok<br />\
    <img src="styles/legend/JalurTransjakarta_3_282.png" /> Rusun Marunda - Terminal Terpadu Pulo Gebang<br />\
    <img src="styles/legend/JalurTransjakarta_3_283.png" /> Rusun Muara Baru - PIK<br />\
    <img src="styles/legend/JalurTransjakarta_3_284.png" /> Rusun Penjaringan - Penjaringan<br />\
    <img src="styles/legend/JalurTransjakarta_3_285.png" /> Rusun Pesakih - Kalideres<br />\
    <img src="styles/legend/JalurTransjakarta_3_286.png" /> Rusun Pondok Bambu - Walikota Jakarta Timur<br />\
    <img src="styles/legend/JalurTransjakarta_3_287.png" /> Rusun Pulo Gebang - Penggilingan<br />\
    <img src="styles/legend/JalurTransjakarta_3_288.png" /> Rusun Rawa Bebek - Bukit Duri<br />\
    <img src="styles/legend/JalurTransjakarta_3_289.png" /> Rusun Rawa Bebek - Penggilingan<br />\
    <img src="styles/legend/JalurTransjakarta_3_290.png" /> Rusun Rawa Bebek - Penggilingan via Rusun Pulo Gebang<br />\
    <img src="styles/legend/JalurTransjakarta_3_291.png" /> Rusun Sindang Koja - Kampung Sawah<br />\
    <img src="styles/legend/JalurTransjakarta_3_292.png" /> Rusun Sukapura - Sunter via Kelapa Gading<br />\
    <img src="styles/legend/JalurTransjakarta_3_293.png" /> Rusun Tambora - Pluit<br />\
    <img src="styles/legend/JalurTransjakarta_3_294.png" /> Rusun Tipar Cakung - Pulogadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_295.png" /> Rusun Waduk Pluit - Penjaringan<br />\
    <img src="styles/legend/JalurTransjakarta_3_296.png" /> Rusunami Kemayoran - Muara Angke<br />\
    <img src="styles/legend/JalurTransjakarta_3_297.png" /> Salemba - Rawasari<br />\
    <img src="styles/legend/JalurTransjakarta_3_298.png" /> Sarana Jaya - Tebet Eco Park (TEP) - Stasiun Cawang<br />\
    <img src="styles/legend/JalurTransjakarta_3_299.png" /> Sejarah Jakarta<br />\
    <img src="styles/legend/JalurTransjakarta_3_300.png" /> Semper - Rorotan<br />\
    <img src="styles/legend/JalurTransjakarta_3_301.png" /> Senayan JCC - Slipi Kemanggisan<br />\
    <img src="styles/legend/JalurTransjakarta_3_302.png" /> Senen - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_303.png" /> Senen - Kramat Lontar<br />\
    <img src="styles/legend/JalurTransjakarta_3_304.png" /> Senen - Lebak Bulus<br />\
    <img src="styles/legend/JalurTransjakarta_3_305.png" /> Senen - Pisangan Baru<br />\
    <img src="styles/legend/JalurTransjakarta_3_306.png" /> Senen - Pulo Gadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_307.png" /> Senen - Pulo Gadung via Kelapa Gading<br />\
    <img src="styles/legend/JalurTransjakarta_3_308.png" /> Senen - Sunter<br />\
    <img src="styles/legend/JalurTransjakarta_3_309.png" /> Senen - Tanah Abang<br />\
    <img src="styles/legend/JalurTransjakarta_3_310.png" /> Senen - Transport Hub Dukuh Atas<br />\
    <img src="styles/legend/JalurTransjakarta_3_311.png" /> Slipi - Kalideres<br />\
    <img src="styles/legend/JalurTransjakarta_3_312.png" /> SMK 57 - Pejaten<br />\
    <img src="styles/legend/JalurTransjakarta_3_313.png" /> South Quarter - Lebak Bulus<br />\
    <img src="styles/legend/JalurTransjakarta_3_314.png" /> St. Cawang - Tebet Eco Park<br />\
    <img src="styles/legend/JalurTransjakarta_3_315.png" /> St. Kalibata - UKI<br />\
    <img src="styles/legend/JalurTransjakarta_3_316.png" /> St. Klender - Pulo Gadung via JIEP<br />\
    <img src="styles/legend/JalurTransjakarta_3_317.png" /> St. LRT Pegangsaan Dua - JIS<br />\
    <img src="styles/legend/JalurTransjakarta_3_318.png" /> St. Manggarai - Tosari<br />\
    <img src="styles/legend/JalurTransjakarta_3_319.png" /> St. Pesing - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_320.png" /> St. Tebet - Ragunan<br />\
    <img src="styles/legend/JalurTransjakarta_3_321.png" /> Stasiun Kereta Bandara BNI City - Harmoni<br />\
    <img src="styles/legend/JalurTransjakarta_3_322.png" /> Stasiun Kereta Bandara BNI City - Kebayoran Lama<br />\
    <img src="styles/legend/JalurTransjakarta_3_323.png" /> Stasiun Kereta Bandara BNI City - Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_324.png" /> Stasiun Manggarai - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_325.png" /> Stasiun Manggarai - Ragunan<br />\
    <img src="styles/legend/JalurTransjakarta_3_326.png" /> Stasiun Manggarai - UI<br />\
    <img src="styles/legend/JalurTransjakarta_3_327.png" /> Stasiun MRT Blok A - Pangeran Antasari<br />\
    <img src="styles/legend/JalurTransjakarta_3_328.png" /> Stasiun MRT Blok A - Radio Dalam<br />\
    <img src="styles/legend/JalurTransjakarta_3_329.png" /> Stasiun Palmerah - Bundaran Senayan<br />\
    <img src="styles/legend/JalurTransjakarta_3_330.png" /> Stasiun Palmerah - Transport Hub Dukuh Atas<br />\
    <img src="styles/legend/JalurTransjakarta_3_331.png" /> Stasiun Sudirman - Stasiun Karet<br />\
    <img src="styles/legend/JalurTransjakarta_3_332.png" /> Stasiun Tanah Abang - Balai Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_333.png" /> Stasiun Tebet - Bidara Cina<br />\
    <img src="styles/legend/JalurTransjakarta_3_334.png" /> Stasiun Tebet - Bundaran Senayan<br />\
    <img src="styles/legend/JalurTransjakarta_3_335.png" /> Stasiun Tebet - Karet<br />\
    <img src="styles/legend/JalurTransjakarta_3_336.png" /> Stasiun Tebet - Karet via Mega Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_337.png" /> Stasiun Tebet - Kuningan<br />\
    <img src="styles/legend/JalurTransjakarta_3_338.png" /> Stasiun Tebet - Rusun Cipinang Muara<br />\
    <img src="styles/legend/JalurTransjakarta_3_339.png" /> Stasiun Tebet -Terminal Kampung Melayu via Bukit Duri<br />\
    <img src="styles/legend/JalurTransjakarta_3_340.png" /> Summarecon Bekasi - Cawang<br />\
    <img src="styles/legend/JalurTransjakarta_3_341.png" /> Summarecon Bekasi - Tanjung Priok<br />\
    <img src="styles/legend/JalurTransjakarta_3_342.png" /> Summarecon Serpong - Lebak Bulus<br />\
    <img src="styles/legend/JalurTransjakarta_3_343.png" /> Summarecon Serpong - Tomang<br />\
    <img src="styles/legend/JalurTransjakarta_3_344.png" /> Sunda Kelapa - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_345.png" /> Sunter Boulevard Barat - Harmoni<br />\
    <img src="styles/legend/JalurTransjakarta_3_346.png" /> Sunter Boulevard Barat - Penjaringan<br />\
    <img src="styles/legend/JalurTransjakarta_3_347.png" /> Sunter Kelapa Gading - Stasiun LRT Pegangsaan Dua<br />\
    <img src="styles/legend/JalurTransjakarta_3_348.png" /> Sunter Muara - Kota Tua<br />\
    <img src="styles/legend/JalurTransjakarta_3_349.png" /> Taman Kota - Budi Luhur<br />\
    <img src="styles/legend/JalurTransjakarta_3_350.png" /> Taman Kota - Penjaringan via Tubagus Angke<br />\
    <img src="styles/legend/JalurTransjakarta_3_351.png" /> Taman Kota Intan - Museum Bahari<br />\
    <img src="styles/legend/JalurTransjakarta_3_352.png" /> Taman Mini - Balai Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_353.png" /> Taman Mini - Grogol<br />\
    <img src="styles/legend/JalurTransjakarta_3_354.png" /> Taman Palem - Halte Jembatan Baru<br />\
    <img src="styles/legend/JalurTransjakarta_3_355.png" /> Taman Waduk Papanggo - Kota Tua<br />\
    <img src="styles/legend/JalurTransjakarta_3_356.png" /> Tanah Abang - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_357.png" /> Tanah Abang - Ciledug<br />\
    <img src="styles/legend/JalurTransjakarta_3_358.png" /> Tanah Abang - Grogol via Tawakal<br />\
    <img src="styles/legend/JalurTransjakarta_3_359.png" /> Tanah Abang - ITC Cipulir<br />\
    <img src="styles/legend/JalurTransjakarta_3_360.png" /> Tanah Abang - Jembatan Lima<br />\
    <img src="styles/legend/JalurTransjakarta_3_361.png" /> Tanah Abang - Kebayoran Lama<br />\
    <img src="styles/legend/JalurTransjakarta_3_362.png" /> Tanah Abang - Kebayoran Lama via Pos Pengumben<br />\
    <img src="styles/legend/JalurTransjakarta_3_363.png" /> Tanah Abang - Kota<br />\
    <img src="styles/legend/JalurTransjakarta_3_364.png" /> Tanah Abang - Meruya<br />\
    <img src="styles/legend/JalurTransjakarta_3_365.png" /> Tanah Abang - Stasiun Gondangdia<br />\
    <img src="styles/legend/JalurTransjakarta_3_366.png" /> Tanah Abang Explorer<br />\
    <img src="styles/legend/JalurTransjakarta_3_367.png" /> Tanjung Duren - Tanah Abang<br />\
    <img src="styles/legend/JalurTransjakarta_3_368.png" /> Tanjung Priok - Bundaran Senayan<br />\
    <img src="styles/legend/JalurTransjakarta_3_369.png" /> Tanjung Priok - Cilincing/Marunda<br />\
    <img src="styles/legend/JalurTransjakarta_3_370.png" /> Tanjung Priok - Jembatan Item<br />\
    <img src="styles/legend/JalurTransjakarta_3_371.png" /> Tanjung Priok - PGC<br />\
    <img src="styles/legend/JalurTransjakarta_3_372.png" /> Tanjung Priok - Pluit<br />\
    <img src="styles/legend/JalurTransjakarta_3_373.png" /> Tanjung Priok - Plumpang<br />\
    <img src="styles/legend/JalurTransjakarta_3_374.png" /> Tanjung Priok - Senen via JIS<br />\
    <img src="styles/legend/JalurTransjakarta_3_375.png" /> Tanjung Priok - Sukapura<br />\
    <img src="styles/legend/JalurTransjakarta_3_376.png" /> Tanjung Priok - Tanah Abang<br />\
    <img src="styles/legend/JalurTransjakarta_3_377.png" /> Tanjung Priok - Tanah Merdeka<br />\
    <img src="styles/legend/JalurTransjakarta_3_378.png" /> Term. BSD - Fatmawati<br />\
    <img src="styles/legend/JalurTransjakarta_3_379.png" /> Term. Kampung Melayu - Term. Klender<br />\
    <img src="styles/legend/JalurTransjakarta_3_380.png" /> Term. Kampung Rambutan - Munjul<br />\
    <img src="styles/legend/JalurTransjakarta_3_381.png" /> Term. Kp. Rambutan - Term. Kp. Melayu<br />\
    <img src="styles/legend/JalurTransjakarta_3_382.png" /> Term. Lebak Bulus - Term. Pasar Minggu<br />\
    <img src="styles/legend/JalurTransjakarta_3_383.png" /> Term. Pasar Minggu - Kemuning 1<br />\
    <img src="styles/legend/JalurTransjakarta_3_384.png" /> Term. Pulo Gadung - Lampiri<br />\
    <img src="styles/legend/JalurTransjakarta_3_385.png" /> Term. Pulo Gebang - Rusun Pinus Elok<br />\
    <img src="styles/legend/JalurTransjakarta_3_386.png" /> Term. Pulo Gebang - Term. Rawamangun<br />\
    <img src="styles/legend/JalurTransjakarta_3_387.png" /> Term. Rawamangun - Term. Manggarai<br />\
    <img src="styles/legend/JalurTransjakarta_3_388.png" /> Term. Tanah Merdeka - Term. Terpadu Pulo Gebang<br />\
    <img src="styles/legend/JalurTransjakarta_3_389.png" /> Term. Tj. Priok - Pegangsaan II IGI<br />\
    <img src="styles/legend/JalurTransjakarta_3_390.png" /> Terminal Baranangsiang - Cibubur<br />\
    <img src="styles/legend/JalurTransjakarta_3_391.png" /> Terminal Bubulak - Cibubur<br />\
    <img src="styles/legend/JalurTransjakarta_3_392.png" /> Terminal Kampung Melayu - Kapin Raya<br />\
    <img src="styles/legend/JalurTransjakarta_3_393.png" /> Terminal Lebak Bulus - Stasiun Depok Baru<br />\
    <img src="styles/legend/JalurTransjakarta_3_394.png" /> Terminal Pasar Minggu - Blok M<br />\
    <img src="styles/legend/JalurTransjakarta_3_395.png" /> Terminal Pulo Gebang - Jln. Rawa Bebek<br />\
    <img src="styles/legend/JalurTransjakarta_3_396.png" /> Terminal Pulo Gebang - Rusun Embrio<br />\
    <img src="styles/legend/JalurTransjakarta_3_397.png" /> Terminal Rawamangun - Cipinang Muara<br />\
    <img src="styles/legend/JalurTransjakarta_3_398.png" /> Terminal Tanah Merah - Pulo Gadung<br />\
    <img src="styles/legend/JalurTransjakarta_3_399.png" /> Terminal Tanjung Priok - Ancol Barat<br />\
    <img src="styles/legend/JalurTransjakarta_3_400.png" /> Terminal Tanjung Priok - Rusun Kemayoran<br />\
    <img src="styles/legend/JalurTransjakarta_3_401.png" /> Terminal Tanjung Priok - Rusun Marunda<br />\
    <img src="styles/legend/JalurTransjakarta_3_402.png" /> Terminal Tanjung Priok - Taman Kota Intan<br />\
    <img src="styles/legend/JalurTransjakarta_3_403.png" /> Terminal Tanjung Priok - Terminal Rawamangun<br />\
    <img src="styles/legend/JalurTransjakarta_3_404.png" /> Terminal Tj. Priok - ITC Cempaka Mas<br />\
    <img src="styles/legend/JalurTransjakarta_3_405.png" /> Terminal Tj. Priok - Rusun Embrio<br />\
    <img src="styles/legend/JalurTransjakarta_3_406.png" /> TMII - Pancoran Tugu<br />\
    <img src="styles/legend/JalurTransjakarta_3_407.png" /> Tongtek - Cililitan<br />\
    <img src="styles/legend/JalurTransjakarta_3_408.png" /> Tongtek - Tebet Eco Park (TEP) - Cililitan<br />\
    <img src="styles/legend/JalurTransjakarta_3_409.png" /> TU Gas - Lebak Bulus<br />\
    <img src="styles/legend/JalurTransjakarta_3_410.png" /> Universitas Indonesia - Lebak Bulus<br />\
    <img src="styles/legend/JalurTransjakarta_3_411.png" /> Waduk Papanggo - Terminal Senen<br />\
    <img src="styles/legend/JalurTransjakarta_3_412.png" /> Warung Buncit - JIS<br />\
    <img src="styles/legend/JalurTransjakarta_3_413.png" /> Wisata Kalijodo<br />\
    <img src="styles/legend/JalurTransjakarta_3_414.png" /> Wisata Kuliner<br />\
    <img src="styles/legend/JalurTransjakarta_3_415.png" /> <br />' });
var format_JPO_4 = new ol.format.GeoJSON();
var features_JPO_4 = format_JPO_4.readFeatures(json_JPO_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JPO_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JPO_4.addFeatures(features_JPO_4);
var lyr_JPO_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JPO_4, 
                style: style_JPO_4,
                popuplayertitle: 'JPO',
                interactive: true,
                title: '<img src="styles/legend/JPO_4.png" /> JPO'
            });

lyr_GoogleRoads_0.setVisible(true);lyr_PetaGenangan2002_1.setVisible(true);lyr_Batas_Adm_KabKota_LN_2.setVisible(true);lyr_JalurTransjakarta_3.setVisible(true);lyr_JPO_4.setVisible(true);
var layersList = [lyr_GoogleRoads_0,lyr_PetaGenangan2002_1,lyr_Batas_Adm_KabKota_LN_2,lyr_JalurTransjakarta_3,lyr_JPO_4];
lyr_PetaGenangan2002_1.set('fieldAliases', {'fid': 'db_znzko.hsu_5lu4r.Peta_Genangan_2002_Peta_Genangan_2002.fid', 'shape_leng': 'Shape_Leng', 'area': 'db_znzko.hsu_5lu4r.Peta_Genangan_2002_Peta_Genangan_2002.area', 'kecamatan': 'KECAMATAN', 'kelurahan': 'KELURAHAN', 'lokasi': 'LOKASI', 'nilai_keru': 'NILAI_KERU', 'keterangan': 'KETERANGAN', 'ded': 'DED', 'pd': 'PD', 'tambahan': 'TAMBAHAN', });
lyr_Batas_Adm_KabKota_LN_2.set('fieldAliases', {'qc_id': 'qc_id', 'fid': 'fid', 'provinsi': 'provinsi', 'kabkot': 'kabkot', 'shape__len': 'shape__len', 'shape__are': 'shape__are', });
lyr_JalurTransjakarta_3.set('fieldAliases', {'qc_id': 'qc_id', 'bus_type': 'bus_type', 'km_gis': 'km_gis', 'route_code': 'route_code', 'route_name': 'route_name', 'route_type': 'route_type', 'status_ops': 'status_ops', 'objectid': 'OBJECTID', 'shape__length': 'shape__length', });
lyr_JPO_4.set('fieldAliases', {'qc_id': 'qc_id', 'objectid': 'objectid', 'nama_barang': 'nama_barang', 'kode_barang': 'kode_barang', 'register': 'register', 'konstruksi': 'konstruksi', 'panjang_km': 'panjang_km', 'lebar_m': 'lebar_m', 'luas_m2': 'luas_m2', 'alamat': 'alamat', 'rt_rw': 'rt_rw', 'kelurahan': 'kelurahan', 'kecamatan': 'kecamatan', 'detil_lokasi': 'detil_lokasi', 'x': 'x', 'y': 'y', 'tgl_perolehan': 'tgl_perolehan', 'tgl_dokumen_penting': 'tgl_dokumen_penting', 'nomor_dokumen_penting': 'nomor_dokumen_penting', 'status_tanah': 'status_tanah', 'kondisi': 'kondisi', 'status': 'status', 'nomor_kode_tanah': 'nomor_kode_tanah', 'asal_usul_perolehan_anggaran': 'asal_usul_perolehan_anggaran', 'harga': 'harga', 'keterangan': 'keterangan', 'fisik': 'fisik', 'revisi_fisik': 'revisi_fisik', 'revisi_jalan': 'revisi_jalan', 'revisi_rt_rw': 'revisi_rt_rw', 'revisi_kelurahan': 'revisi_kelurahan', 'revisi_kecamatan': 'revisi_kecamatan', 'total_luas': 'total_luas', 'wilayah': 'wilayah', });
lyr_PetaGenangan2002_1.set('fieldImages', {'fid': 'TextEdit', 'shape_leng': 'TextEdit', 'area': 'TextEdit', 'kecamatan': 'TextEdit', 'kelurahan': 'TextEdit', 'lokasi': 'TextEdit', 'nilai_keru': 'TextEdit', 'keterangan': 'TextEdit', 'ded': 'TextEdit', 'pd': 'TextEdit', 'tambahan': 'TextEdit', });
lyr_Batas_Adm_KabKota_LN_2.set('fieldImages', {'qc_id': '', 'fid': 'Range', 'provinsi': 'TextEdit', 'kabkot': 'TextEdit', 'shape__len': '', 'shape__are': '', });
lyr_JalurTransjakarta_3.set('fieldImages', {'qc_id': '', 'bus_type': 'TextEdit', 'km_gis': 'TextEdit', 'route_code': 'TextEdit', 'route_name': 'TextEdit', 'route_type': 'TextEdit', 'status_ops': 'TextEdit', 'objectid': 'TextEdit', 'shape__length': '', });
lyr_JPO_4.set('fieldImages', {'qc_id': '', 'objectid': '', 'nama_barang': '', 'kode_barang': '', 'register': '', 'konstruksi': '', 'panjang_km': '', 'lebar_m': '', 'luas_m2': '', 'alamat': '', 'rt_rw': '', 'kelurahan': '', 'kecamatan': '', 'detil_lokasi': '', 'x': '', 'y': '', 'tgl_perolehan': '', 'tgl_dokumen_penting': '', 'nomor_dokumen_penting': '', 'status_tanah': '', 'kondisi': '', 'status': '', 'nomor_kode_tanah': '', 'asal_usul_perolehan_anggaran': '', 'harga': '', 'keterangan': '', 'fisik': '', 'revisi_fisik': '', 'revisi_jalan': '', 'revisi_rt_rw': '', 'revisi_kelurahan': '', 'revisi_kecamatan': '', 'total_luas': '', 'wilayah': '', });
lyr_PetaGenangan2002_1.set('fieldLabels', {'fid': 'hidden field', 'shape_leng': 'hidden field', 'area': 'hidden field', 'kecamatan': 'inline label - visible with data', 'kelurahan': 'inline label - visible with data', 'lokasi': 'inline label - visible with data', 'nilai_keru': 'inline label - visible with data', 'keterangan': 'inline label - visible with data', 'ded': 'hidden field', 'pd': 'hidden field', 'tambahan': 'hidden field', });
lyr_Batas_Adm_KabKota_LN_2.set('fieldLabels', {'qc_id': 'no label', 'fid': 'no label', 'provinsi': 'no label', 'kabkot': 'no label', 'shape__len': 'no label', 'shape__are': 'no label', });
lyr_JalurTransjakarta_3.set('fieldLabels', {'qc_id': 'hidden field', 'bus_type': 'hidden field', 'km_gis': 'hidden field', 'route_code': 'inline label - visible with data', 'route_name': 'inline label - visible with data', 'route_type': 'inline label - visible with data', 'status_ops': 'hidden field', 'objectid': 'hidden field', 'shape__length': 'hidden field', });
lyr_JPO_4.set('fieldLabels', {'qc_id': 'hidden field', 'objectid': 'hidden field', 'nama_barang': 'inline label - visible with data', 'kode_barang': 'inline label - visible with data', 'register': 'hidden field', 'konstruksi': 'hidden field', 'panjang_km': 'hidden field', 'lebar_m': 'hidden field', 'luas_m2': 'hidden field', 'alamat': 'inline label - visible with data', 'rt_rw': 'inline label - visible with data', 'kelurahan': 'inline label - visible with data', 'kecamatan': 'inline label - visible with data', 'detil_lokasi': 'inline label - visible with data', 'x': 'hidden field', 'y': 'hidden field', 'tgl_perolehan': 'hidden field', 'tgl_dokumen_penting': 'hidden field', 'nomor_dokumen_penting': 'hidden field', 'status_tanah': 'hidden field', 'kondisi': 'hidden field', 'status': 'hidden field', 'nomor_kode_tanah': 'hidden field', 'asal_usul_perolehan_anggaran': 'hidden field', 'harga': 'hidden field', 'keterangan': 'hidden field', 'fisik': 'hidden field', 'revisi_fisik': 'hidden field', 'revisi_jalan': 'hidden field', 'revisi_rt_rw': 'hidden field', 'revisi_kelurahan': 'hidden field', 'revisi_kecamatan': 'hidden field', 'total_luas': 'hidden field', 'wilayah': 'hidden field', });
lyr_JPO_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});