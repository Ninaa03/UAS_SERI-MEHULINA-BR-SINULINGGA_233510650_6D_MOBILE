# KampusMarket

KampusMarket merupakan aplikasi marketplace sederhana berbasis React Native menggunakan Expo Router. Aplikasi ini dibuat sebagai tugas UAS Pemrograman Mobile dengan memanfaatkan DummyJSON API sebagai sumber data produk dan simulasi login.

## Fitur

- Login dengan validasi form
- Login menggunakan DummyJSON API
- Menampilkan daftar produk
- Pencarian produk
- Filter kategori
- Detail Produk
- Wishlist
- Profil Pengguna
- Loading Indicator
- Error Handling API
- Bottom Navigation

## Teknologi

- React Native
- Expo
- Expo Router
- TypeScript
- Axios
- React Context API
- DummyJSON API

## Struktur Project

```text
app/
├── (tabs)/
│   ├── index.tsx
│   ├── wishlist.tsx
│   ├── profile.tsx
│   └── _layout.tsx
├── detail.tsx
└── index.tsx

components/
└── ProductCard.tsx

context/
└── WishlistContext.tsx

services/
└── api.ts

data/
└── products.ts
```

## API

### Login

```http
POST /auth/login
```

### Produk

```http
GET /products
```

Base URL:

https://dummyjson.com

## Cara Menjalankan

Clone repository

```bash
git clone https://github.com/USERNAME/KampusMarket.git
```

Masuk ke folder project

```bash
cd KampusMarket
```

Install dependency

```bash
npm install
```

Jalankan aplikasi

```bash
npx expo start
```

## Screenshot

### Login

Tambahkan screenshot halaman Login.

### Home

Tambahkan screenshot halaman Home.

### Detail Produk

Tambahkan screenshot halaman Detail Produk.

### Wishlist

Tambahkan screenshot halaman Wishlist.

### Profile

Tambahkan screenshot halaman Profile.

## Ketentuan yang Dipenuhi

- ✅ Layout Flexbox
- ✅ Reusable Components
- ✅ FlatList
- ✅ Search Produk
- ✅ Filter Kategori
- ✅ Validasi Form Login
- ✅ Bottom Tab Navigation
- ✅ Detail Navigation
- ✅ DummyJSON API
- ✅ Loading State
- ✅ Error Handling
- ✅ Wishlist

## Author

**Seri Mehulina br Sinulingga**

Teknik Informatika

Universitas Islam Riau