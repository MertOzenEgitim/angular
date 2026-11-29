# Bölüm 02 · Angular Kurulumu ve İlk Proje

Bu branch, Angular serisinin 2. bölümünün kodu. Bu bölümde geliştirme ortamını sıfırdan hazırladık ve Angular CLI 12 ile ilk projemizi oluşturduk.

| Klasör | Ne var? |
|---|---|
| `angular-basics/` | `ng new angular-basics` ile oluşturulan Angular 12 projesi. Hoş geldin sayfası bölümün sonundaki küçük denemeyle değiştirildi. |

## Gerekenler
- **Node.js 16** (Angular 12, Node 17 ve sonrasında `ERR_OSSL_EVP_UNSUPPORTED` hatası verir)
- **Angular CLI 12** (isteğe bağlı; `npm start` projenin kendi CLI'ını kullanır)

Node sürümlerini nvm ile yönetmeni öneririm: Windows'ta [nvm-windows](https://github.com/coreybutler/nvm-windows), macOS ve Linux'ta [nvm](https://github.com/nvm-sh/nvm).

```bash
nvm install 16.20.2
nvm use 16.20.2
npm install -g @angular/cli@12
ng version
```

## Çalıştırmak
```bash
cd angular-basics
npm install
npm start          # = ng serve
```
Tarayıcıda **http://localhost:4200** adresini aç. Durdurmak için terminalde `Ctrl+C`.

macOS ve Linux'ta `angular-basics` klasöründe `nvm use` yazman yeterli, `.nvmrc` dosyası doğru Node sürümünü seçer.

## Windows'ta `ng` çalışmazsa
PowerShell "running scripts is disabled on this system" hatası verirse, kendi kullanıcın için yerel betiklere izin ver:
```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```
Ya da komutları PowerShell yerine Komut İstemi'nde (cmd) çalıştır.

## Bu bölümde değişenler
`ng new` ile oluşan projede yalnızca şu iki dosya değişti:
- `src/app/app.component.html`: hoş geldin sayfası yerine kendi başlığımız
- `src/app/app.component.spec.ts`: "should render title" testi yeni başlığa göre güncellendi (`ng test` ile 3 test geçiyor)

Proje şu ayarlarla oluşturuldu: routing yok, stil CSS, strict mode açık (Angular 12 varsayılanı), Angular CLI 12.2.18.

---
Yazılı ders: https://www.mertozen.com/blog/angular-kurulumu-ve-ilk-proje-ortami-sifirdan-hazirlamak
