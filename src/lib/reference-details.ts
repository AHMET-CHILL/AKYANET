/**
 * Proje sayfalarının içeriği: www.akya.net/referanslar/[durum]/[proje]
 * sayfalarından birebir (2026-11-25). `extra`: projeye özel vurgu bölümü
 * (RTÜK'te Verimet). `gallery`: canlıdaki proje galerisinin görselleri.
 */

import type { Step } from "./references";

export type ReferenceDetail = {
  status: "devam-eden" | "tamamlanan";
  lead: string;
  summary: { title: string | null; paragraphs: string[] };
  worksTitle: string | null;
  /** step: işin üç adımdan hangisine düştüğü (references.ts ile aynı; bir kısmı yorumdur) */
  works: { title: string; text: string; step: Step }[];
  extra: { label: string; title: string; text: string } | null;
  gallery: string[];
};

export const referenceDetails: Record<string, ReferenceDetail> = {
  "rtuk-veri-merkezi": {
    "status": "devam-eden",
    "lead": "Kapasite artırımı, ek soğutma, güç dağıtımı, kablolama ve Verimet PDU çözümleriyle veri merkezi altyapısı daha güçlü, izlenebilir ve sürdürülebilir hale getiriliyor.",
    "summary": {
      "title": "İzlenebilir, güvenli ve sürdürülebilir altyapı yaklaşımı",
      "paragraphs": [
        "RTÜK Veri Merkezi projesinde AKYA Group, mevcut altyapının artan sunucu ve ekipman ihtiyaçlarına güvenle cevap verebilmesi için kapasite, soğutma, enerji ve bağlantı katmanlarını birlikte ele alan kapsamlı bir iyileştirme çalışması yürütmektedir. Yeni donanımların oluşturacağı güç ve ısıl yükler değerlendirilerek ek enerji dağıtım altyapısı hazırlanmakta, soğutma kapasitesi güçlendirilmekte ve veri iletişim hatları daha düzenli, erişilebilir ve yönetilebilir bir yapıya kavuşturulmaktadır. Rack seviyesindeki güç dağıtımında AKYA Group markası Verimet PDU çözümlerinin kullanılmasıyla enerji altyapısının operasyonel görünürlüğünün ve kontrol kabiliyetinin artırılması hedeflenmektedir. Bütünleşik saha yaklaşımı sayesinde veri merkezinin bugünkü ihtiyaçlarının karşılanmasının yanında gelecekteki büyüme senaryolarına hazır, sürdürülebilir bir teknik altyapı oluşturulması amaçlanmaktadır.",
        "Enerji, soğutma, bağlantı ve akıllı güç dağıtımını bir araya getiren ölçeklenebilir veri merkezi yaklaşımı."
      ]
    },
    "worksTitle": "Proje kapsamında yürütülen çalışmalar",
    "works": [
      {
        "title": "Kontrollü Kapasite Artırımı",
        "text": "Mevcut veri merkezi altyapısı, yeni sunucu ve aktif ekipman ihtiyaçlarının oluşturacağı güç, soğutma ve bağlantı gereksinimleri birlikte değerlendirilerek genişletilmektedir. Yeni kapasitenin mevcut operasyonları kesintiye uğratmadan devreye alınması ve altyapının gelecekteki büyüme ihtiyaçlarına cevap verebilmesi hedeflenmektedir.",
        "step": "Tasarlıyoruz"
      },
      {
        "title": "Soğutma Kapasitesinin Güçlendirilmesi",
        "text": "Artan ekipman yoğunluğuyla birlikte oluşan ilave ısıl yüklerin güvenli biçimde yönetilebilmesi için ek klima ve soğutma sistemi altyapıya dahil edilmektedir. Sıcaklık koşullarının kritik donanımlar için uygun aralıkta tutulması, sıcak nokta risklerinin azaltılması ve kesintisiz operasyonun desteklenmesi amaçlanmaktadır.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Enerji Altyapısı ve Pano Düzenlemeleri",
        "text": "Yeni kapasite ihtiyacının güvenilir şekilde beslenebilmesi için elektrik panosu ve güç dağıtım altyapısı geliştirilmektedir. Bağlantı düzenlemeleri, pano içi organizasyon, yüklerin uygun biçimde dağıtılması, saha kontrolleri ve son uygunluk çalışmalarıyla enerji altyapısının güvenli ve sürdürülebilir çalışması desteklenmektedir.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Fiber ve Cat6 Kablolama Altyapısı",
        "text": "Sunucular, ağ ekipmanları ve teknik sistemler arasındaki haberleşmenin güvenilir biçimde sürdürülebilmesi için fiber ve Cat6 bağlantıları düzenlenmektedir. Kablo güzergahlarının daha okunabilir, erişilebilir ve bakımı kolay bir yapıya alınmasıyla arıza müdahalesinin hızlandırılması ve bağlantı karmaşasının azaltılması hedeflenmektedir.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Verimet Akıllı PDU Çözümleri",
        "text": "Rack seviyesindeki güç dağıtımında AKYA Group’un kendi markası olan Verimet PDU ürünleri kullanılmaktadır. Kabinet içindeki cihazların güvenli biçimde beslenmesini sağlayan bu yapı, enerji kullanımının daha görünür hale gelmesine ve güç altyapısının kontrollü biçimde yönetilmesine katkı sağlamaktadır.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Operasyonel Süreklilik ve Ölçeklenebilirlik",
        "text": "Enerji, soğutma, kablolama ve rack altyapısının birbirinden bağımsız değil, aynı operasyonun tamamlayıcı parçaları olarak ele alınmasıyla veri merkezinin sürekliliği güçlendirilmektedir. Yapılan iyileştirmelerin yeni ekipman eklemelerine, bakım ihtiyaçlarına ve kapasite artışlarına uyum sağlayabilecek ölçeklenebilir bir temel oluşturması amaçlanmaktadır.",
        "step": "Tasarlıyoruz"
      }
    ],
    "extra": {
      "label": "AKYA Group Markası",
      "title": "PDU altyapısında Verimet",
      "text": "Rack seviyesinde güç dağıtımı ve operasyonel izlenebilirlik için AKYA Group'un Verimet PDU ürünleri kullanılmıştır."
    },
    "gallery": [
      "/projeler/rtuk-genel.jpeg",
      "/projeler/rtuk-elektrik-pano.jpeg",
      "/projeler/rtuk-klima.jpeg",
      "/projeler/rtuk-koridor.jpeg"
    ]
  },
  "turk-telekom-umitkoy-veri-merkezi": {
    "status": "devam-eden",
    "lead": "DCIM yazılımı, merkezi izleme ve gelişmiş entegrasyonlarla veri merkezi operasyonları daha görünür, ölçülebilir ve yönetilebilir hale getiriliyor.",
    "summary": {
      "title": "İzlenebilir, güvenli ve sürdürülebilir altyapı yaklaşımı",
      "paragraphs": [
        "AKYA Group, Türk Telekom Ümitköy Veri Merkezi projesinde kritik altyapıların tek merkezden izlenmesini ve operasyonel verilerin anlamlı bir yönetim kaynağına dönüştürülmesini sağlayan kapsamlı bir DCIM yaklaşımı geliştirmektedir. Enerji, çevresel koşullar, kapasite, ekipman durumu ve alarm verilerinin ortak bir platformda birleştirilmesiyle teknik ekiplerin veri merkezini anlık olarak takip edebilmesi hedeflenmektedir. Oluşturulan dijital görünürlük sayesinde olası risklerin erken fark edilmesi, kaynak kullanımının daha doğru planlanması, müdahale sürelerinin kısaltılması ve operasyonel kararların ölçülebilir verilere dayandırılması amaçlanmaktadır.",
        "Anlık görünürlük, erken uyarı ve veriye dayalı karar desteğiyle daha kontrollü veri merkezi operasyonları."
      ]
    },
    "worksTitle": "Proje kapsamında yürütülen çalışmalar",
    "works": [
      {
        "title": "Merkezi DCIM Yönetim Platformu",
        "text": "Veri merkezindeki kritik altyapı bileşenlerinin ortak bir yönetim ekranında izlenebilmesi için merkezi bir DCIM platformu yapılandırılmaktadır. Dağınık durumdaki teknik verilerin tek bir dijital çatı altında toplanmasıyla ekipman durumu, enerji kullanımı, çevresel değerler ve kapasite bilgileri daha anlaşılır ve yönetilebilir hale getirilmektedir.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Canlı İzleme ve Alarm Yönetimi",
        "text": "Kritik eşiklerin, cihaz durumlarının ve çevresel değişimlerin anlık olarak takip edilmesi hedeflenmektedir. Alarm bilgilerinin önem derecesine göre sınıflandırılması, ilgili ekiplerin doğru zamanda bilgilendirilmesi ve olay geçmişinin kayıt altına alınmasıyla müdahale süreçlerinin hızlandırılması amaçlanmaktadır.",
        "step": "Ölçüyoruz"
      },
      {
        "title": "Enerji ve Kapasite Görünürlüğü",
        "text": "Enerji tüketimi, güç dağılımı, rack ve kabinet dolulukları ile altyapı kapasitesinin ölçülebilir veriler üzerinden izlenmesi planlanmaktadır. Bu görünürlük; mevcut kaynakların verimli kullanılmasına, büyüme ihtiyaçlarının önceden görülmesine ve yeni yatırımların daha sağlıklı planlanmasına katkı sağlamaktadır.",
        "step": "Ölçüyoruz"
      },
      {
        "title": "Varlık ve Ekipman Takibi",
        "text": "Veri merkezindeki cihazların, konumların ve teknik özelliklerin güncel bir dijital envanter üzerinden takip edilmesi hedeflenmektedir. Ekipman yaşam döngüsü, bakım bilgileri ve operasyonel durumların ilişkilendirilmesiyle saha ekiplerinin ihtiyaç duyduğu bilgiye daha hızlı ulaşması desteklenmektedir.",
        "step": "Ölçüyoruz"
      },
      {
        "title": "Yazılım Entegrasyonları",
        "text": "Mevcut izleme, otomasyon ve teknik yönetim sistemlerinden gelen verilerin DCIM altyapısına güvenli ve tutarlı biçimde aktarılması için entegrasyon çalışmaları yürütülmektedir. Farklı kaynaklardaki alarm, ölçüm, varlık ve durum bilgilerinin birbiriyle konuşan bütünleşik bir yapıya dönüştürülmesi amaçlanmaktadır.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Raporlama ve Karar Desteği",
        "text": "Toplanan operasyon verilerinin anlaşılır panolar, eğilim analizleri ve dönemsel raporlarla sunulması hedeflenmektedir. Böylece teknik ekiplerin yalnızca anlık durumları değil, zaman içindeki değişimleri de değerlendirmesi; kapasite, enerji ve bakım kararlarını somut verilere dayandırması desteklenmektedir.",
        "step": "Ölçüyoruz"
      }
    ],
    "extra": null,
    "gallery": [
      "/projeler/turk-telekom-umitkoy-veri-merkezi.jpg"
    ]
  },
  "cevre-ve-sehircilik-bakanligi-veri-merkezi": {
    "status": "tamamlanan",
    "lead": "Yapısal kablolama, termal ve CFD analizleri, sensör ağı ve gelişmiş erişim kontrol çözümleriyle veri merkezi daha ölçülebilir, güvenli ve yönetilebilir hale getirildi.",
    "summary": {
      "title": "İzlenebilir, güvenli ve sürdürülebilir altyapı yaklaşımı",
      "paragraphs": [
        "Çevre ve Şehircilik Bakanlığı Veri Merkezi projesinde AKYA Group; haberleşme altyapısından çevresel izlemeye, hava akışı analizlerinden fiziksel erişim güvenliğine kadar farklı teknik katmanları bütünleşik bir yaklaşımla ele almıştır. Yapısal kablolama çalışmalarıyla düzenli ve sürdürülebilir bir bağlantı altyapısı oluşturulmuş; termal, CFD ve basınç analizleriyle soğutma performansı ile hava hareketleri ölçülebilir veriler üzerinden değerlendirilmiştir. Sıcaklık, nem, kapı ve çevresel durumların takip edilmesini sağlayan sensör ağı ile veri merkezinin anlık operasyonel görünürlüğü güçlendirilmiştir. Kartlı ve yüz tanıma destekli erişim kontrol sistemleri ile yazılım entegrasyonları sayesinde fiziksel güvenlik, izleme ve raporlama süreçleri ortak bir yönetim yapısında birleştirilmiştir.",
        "Hava akışı, çevresel izleme, bağlantı altyapısı ve fiziksel güvenliği ortak bir yönetim yaklaşımında buluşturan ölçülebilir veri merkezi çözümü."
      ]
    },
    "worksTitle": "Proje kapsamında yürütülen çalışmalar",
    "works": [
      {
        "title": "Yapısal Kablolama Altyapısı",
        "text": "Veri merkezi ve teknik hacimlerdeki haberleşme ihtiyaçları için düzenli, ölçeklenebilir ve yönetilebilir bir yapısal kablolama altyapısı planlanıp uygulanmıştır. Kablo güzergahlarının erişilebilir ve anlaşılır biçimde düzenlenmesiyle bakım, arıza müdahalesi ve gelecekte yapılacak kapasite artırımlarının daha kontrollü yürütülmesi desteklenmiştir.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Termal Analiz ve CFD Analizi",
        "text": "Veri merkezi içindeki sıcaklık dağılımı, hava akış yönleri ve soğutma performansı sayısal veriler ve CFD modellemeleri üzerinden değerlendirilmiştir. Sıcak nokta oluşma riski bulunan bölgelerin belirlenmesi, soğuk havanın ekipmanlara etkin biçimde ulaştırılması ve mevcut soğutma kapasitesinin daha verimli kullanılması hedeflenmiştir.",
        "step": "Ölçüyoruz"
      },
      {
        "title": "Basınç ve Hava Kaçağı Analizi",
        "text": "Oda ve containment alanlarındaki basınç farklılıkları ile kontrolsüz hava kaçakları incelenmiştir. Soğutulmuş havanın istenen güzergahlarda tutulması, sıcak ve soğuk hava karışımının azaltılması ve iklimlendirme sisteminin gerçek çalışma koşullarındaki performansının doğrulanması amaçlanmıştır.",
        "step": "Ölçüyoruz"
      },
      {
        "title": "Çevresel Sensör Ağı",
        "text": "Sıcaklık, nem, kapı durumu ve kritik çevresel koşulların farklı noktalardan sürekli takip edilebilmesi için sensör ağı kurulmuştur. Ölçümlerin merkezi olarak izlenmesiyle ani değişimlerin erken fark edilmesi, kritik eşiklerin takip edilmesi ve teknik ekiplerin sahadaki gerçek verilere göre hareket etmesi sağlanmıştır.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Kartlı ve Yüz Tanıma Destekli Erişim",
        "text": "Kritik veri merkezi alanlarına erişimin kontrollü yürütülmesi için kartlı geçiş ve yüz tanıma teknolojileri birlikte kullanılmıştır. Çok katmanlı doğrulama yaklaşımıyla yetkisiz giriş riskinin azaltılması, personel hareketlerinin kayıt altına alınması ve fiziksel güvenlik seviyesinin yükseltilmesi hedeflenmiştir.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Yazılım Entegrasyonları",
        "text": "Erişim kontrol sistemleri, çevresel sensörler ve izleme bileşenlerinden gelen veriler ortak bir yazılım altyapısında bir araya getirilmiştir. Alarm, durum ve geçmiş kayıtların merkezi olarak izlenebilmesiyle farklı teknik sistemlerin tek tek takip edilmesi yerine bütünleşik ve raporlanabilir bir operasyon yapısı oluşturulmuştur.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Ölçüm ve Operasyonel Doğrulama",
        "text": "Analiz, sensör ve izleme verileri birlikte değerlendirilerek veri merkezinin gerçek çalışma koşulları görünür hale getirilmiştir. Bu yaklaşım, iyileştirme ihtiyaçlarının varsayımlar yerine ölçülebilir bulgularla belirlenmesine ve teknik kararların doğrulanabilir verilere dayandırılmasına katkı sağlamıştır.",
        "step": "Ölçüyoruz"
      }
    ],
    "extra": null,
    "gallery": [
      "/projeler/cevre-sehircilik-veri-merkezi.jpg"
    ]
  },
  "ptt-veri-merkezi": {
    "status": "tamamlanan",
    "lead": "Kartlı geçiş sistemi panosu, merkezi yetkilendirme ve yazılım entegrasyonlarıyla kritik alan erişimleri güvenli, izlenebilir ve yönetilebilir hale getirildi.",
    "summary": {
      "title": "İzlenebilir, güvenli ve sürdürülebilir altyapı yaklaşımı",
      "paragraphs": [
        "PTT Veri Merkezi projesinde AKYA Group, fiziksel erişim güvenliğinin merkezi olarak yönetilmesi ve kritik alanlara yapılan girişlerin kayıt altına alınması amacıyla bütünleşik bir geçiş kontrol altyapısı oluşturmuştur. Kartlı geçiş sistemi panosu, saha ekipmanları, kullanıcı yetkilendirmeleri ve yazılım katmanı birbiriyle uyumlu çalışacak şekilde devreye alınmıştır. Bu yapı sayesinde yalnızca yetkili personelin belirlenen alanlara erişebilmesi, geçiş hareketlerinin zaman ve kullanıcı bilgisiyle izlenebilmesi ve güvenlik süreçlerinin merkezi bir noktadan yönetilebilmesi sağlanmıştır. Proje, günlük operasyonları zorlaştırmadan veri merkezinin fiziksel güvenlik seviyesini yükselten, denetlenebilir ve sürdürülebilir bir erişim yönetimi yaklaşımı sunmaktadır.",
        "Merkezi yetkilendirme, kayıtlı geçiş hareketleri ve denetlenebilir erişim süreçleriyle güçlenen fiziksel güvenlik."
      ]
    },
    "worksTitle": "Proje kapsamında yürütülen çalışmalar",
    "works": [
      {
        "title": "Merkezi PDKS Kontrol Panosu",
        "text": "Personel Kartlı Geçiş Sistemi altyapısının merkezi ve düzenli biçimde yönetilebilmesi için kontrol panosu oluşturulmuştur. Güç, kontrol ve saha bağlantıları teknik işletme ihtiyaçlarına uygun biçimde organize edilerek sistemin güvenilir, erişilebilir ve bakımı kolay bir yapıda çalışması sağlanmıştır.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Yetki Bazlı Kartlı Geçiş Sistemi",
        "text": "Personelin yalnızca yetkili olduğu veri merkezi bölümlerine erişebilmesi için kart bazlı geçiş kontrolü uygulanmıştır. Alan, kullanıcı ve yetki seviyelerine göre kurgulanan erişim yapısı sayesinde kritik mahaller korunmuş, yetkisiz giriş riski azaltılmış ve fiziksel güvenlik süreçleri standart hale getirilmiştir.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Yazılım Entegrasyonları",
        "text": "Kart tanımlama, kullanıcı yetkilendirme, geçiş kayıtları ve olay izleme süreçleri yazılım altyapısıyla bütünleştirilmiştir. Saha ekipmanlarından gelen bilgilerin merkezi sistemde toplanmasıyla güvenlik ekiplerinin güncel durumu takip etmesi ve ihtiyaç halinde geçmiş hareketleri incelemesi mümkün hale getirilmiştir.",
        "step": "Kuruyoruz"
      },
      {
        "title": "Geçiş Kayıtları ve İzlenebilirlik",
        "text": "Gerçekleşen erişim hareketlerinin kullanıcı, konum ve zaman bilgileriyle kayıt altına alınması sağlanmıştır. Bu kayıt yapısı; olay inceleme, operasyon takibi ve güvenlik kontrollerinde ihtiyaç duyulan izlenebilirliği destekleyerek erişim süreçlerini denetlenebilir hale getirmiştir.",
        "step": "Ölçüyoruz"
      },
      {
        "title": "Devreye Alma ve Sistem Kontrolleri",
        "text": "Kontrol panosu, kart okuyucular, erişim noktaları ve yazılım bileşenleri birlikte test edilerek sistemin uçtan uca doğru çalışması doğrulanmıştır. Yetkilendirme senaryoları ve saha tepkileri kontrol edilerek altyapı operasyon ekiplerinin kullanımına hazır hale getirilmiştir.",
        "step": "Ölçüyoruz"
      }
    ],
    "extra": null,
    "gallery": [
      "/projeler/ptt-pdks-panosu.jpeg"
    ]
  }
};
