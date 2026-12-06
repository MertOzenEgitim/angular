# Bölüm 03 · Angular'da İlk Component

Bu branch, Angular serisinin 3. bölümünün kodu. Bu bölümde AppComponent'in içine baktık, `@Component` decorator'ının ayarlarını tanıdık ve Angular CLI ile kendi component'lerimizi ürettik.

| Klasör | Ne var? |
|---|---|
| `angular-basics/` | Bölüm 02'deki proje. Üzerine küçük bir "gelen kutusu" ekranı kuruldu: `MessageCardComponent` ve inline yazılmış `BadgeComponent`. |

## Gerekenler
- **Node.js 16** (Angular 12, Node 17 ve sonrasında `ERR_OSSL_EVP_UNSUPPORTED` hatası verir)
- **Angular CLI 12** (isteğe bağlı; `npm start` projenin kendi CLI'ını kullanır)

Kurulum adımları Bölüm 02'nin branch'inde: [`bolum-02-kurulum`](https://github.com/MertOzenEgitim/angular/tree/bolum-02-kurulum).

## Çalıştırmak
```bash
cd angular-basics
npm install
npm start          # = ng serve
```
Tarayıcıda **http://localhost:4200** adresini aç. Testler için `npm test` (7 test geçiyor).

## Bu bölümde değişenler
| Dosya | Ne oldu? |
|---|---|
| `src/app/app.component.ts` · `.html` | Başlık artık `title` property'sinden geliyor (`{{ title }}`, interpolation). Altında bir `<app-message-card>` var. |
| `src/app/message-card/` | `ng generate component message-card` ile üretildi. `subject` ve `sender` property'lerini bir kartta gösteriyor. |
| `src/app/badge/badge.component.ts` | `ng g c badge --inline-template --inline-style` ile üretildi. Template ve stil decorator'ın içinde. |
| `src/app/app.module.ts` | CLI iki component'i `declarations` listesine kendisi ekledi. |
| `src/styles.css` | Bütün uygulamaya ait global stil (font ve kenar boşluğu). |
| `*.spec.ts` | Testler yeni başlığa ve component'lere göre güncellendi. |

Component tree:
```
AppComponent            (app-root)
└── MessageCardComponent  (app-message-card)
    └── BadgeComponent      (app-badge)
```

## Kendin dene
1. `ng g c contact-card` ile yeni bir component üret. Class'ına `name`, `email` ve `city` property'lerini ekle, template'te bir kart içinde göster ve `app.component.html`'e üç kez yerleştir.
2. `app.module.ts`'te `declarations` listesinden `ContactCardComponent` satırını sil, terminaldeki `is not a known element` hatasını oku, sonra satırı geri koy.

---
Yazılı ders: https://www.mertozen.com/blog/angularda-ilk-component-decorator-selector-ve-template-anatomisi
