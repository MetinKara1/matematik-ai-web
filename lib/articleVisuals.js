const visualGroups = {
  geometry: { src: '/assets/articles/turevin-geometrik-anlami.jpg', alt: 'Bir eğri üzerindeki noktada teğet doğrusu ve eğimi gösteren türev görselleştirmesi' },
  rules: { src: '/assets/articles/turev-kurallari.jpg', alt: 'Farklı fonksiyonların türev kurallarıyla dönüşümünü gösteren eğitim görselleştirmesi' },
  graph: { src: '/assets/articles/grafik-optimizasyon.jpg', alt: 'Artan ve azalan aralıklar ile maksimum ve minimum noktaları gösteren fonksiyon grafiği' },
  special: { src: '/assets/articles/ozel-fonksiyonlar.jpg', alt: 'Trigonometrik, üstel ve logaritmik fonksiyon eğrilerinin karşılaştırmalı görselleştirmesi' },
  motion: { src: '/assets/articles/turev-hareket.jpg', alt: 'Eğrisel harekette konum, hız ve ivme yönlerini gösteren hareket görselleştirmesi' },
  integral: { src: '/assets/articles/integral-alan.jpg', alt: 'Eğri altında ve iki eğri arasında kalan bölgelerin integral ile alan hesabını gösteren grafik' },
  guideCover: { src: '/images/guides/matematikai-guide-cover.jpg', alt: 'Matematik ve kalkülüs konu anlatımı için grafik ve çalışma defteri görseli' },
};

const groupsBySlug = {
  'trigonometrik-integraller': 'special',
  'bileske-fonksiyon-ve-ters-fonksiyon': 'graph',
  'ikinci-dereceden-denklemler': 'graph',
  'parabol-konu-anlatimi': 'graph',
  'trigonometrik-denklemler': 'special',
  'trigonometri-toplam-fark-yarim-aci-formulleri': 'special',
  'turev-nedir': 'geometry',
  'turevin-geometrik-yorumu': 'geometry',
  'turev-alma-kurallari': 'rules',
  'turev-sorusu-nasil-cozulur': 'rules',
  'turevde-sik-yapilan-hatalar': 'rules',
  'artan-azalan-fonksiyonlar': 'graph',
  'turevde-maksimum-minimum': 'graph',
  'turev-ile-grafik-cizimi': 'graph',
  'yuksek-mertebeden-turev': 'graph',
  'trigonometrik-fonksiyonlarin-turevi': 'special',
  'ustel-ve-logaritmik-fonksiyonlarin-turevi': 'special',
  'turev-hareket-problemleri': 'motion',
  'fonksiyonlar-ve-grafikler': 'graph',
  'ustel-ve-logaritmik-fonksiyonlar': 'special',
  'trigonometrik-fonksiyonlar': 'special',
  'birim-cember-ve-radyan': 'special',
  'temel-trigonometrik-ozdeslikler': 'special',
  'limit-nedir': 'geometry',
  'limit-alma-kurallari': 'rules',
  'sagdan-ve-soldan-limit': 'graph',
  'limitte-belirsizlikler': 'rules',
  'sureklilik-nedir': 'graph',
  'sureksizlik-turleri': 'graph',
  'turevlenebilirlik-ve-sureklilik': 'geometry',
};

export function getArticleVisual(slug) {
  return visualGroups[groupsBySlug[slug] || 'guideCover'];
}
