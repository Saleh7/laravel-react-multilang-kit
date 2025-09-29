# Laravel React Multilang Kit

<div align="center">

![Laravel](https://img.shields.io/badge/Laravel-v12-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-v19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

Modern Laravel + React starter with multi-language support, RTL/LTR, and authentication.

</div>

## 📸 Screenshots

<div align="center">
<table>
<tr>
<td align="center"><b>🇬🇧 English (LTR)</b></td>
<td align="center"><b>🇸🇦 Arabic (RTL)</b></td>
</tr>
<tr>
<td><img src="public/Screenshot_en.png" alt="English LTR Interface" /></td>
<td><img src="public/Screenshot_ar.png" alt="Arabic RTL Interface" /></td>
</tr>
</table>
</div>

## 🤷 Why This Exists

> "I use Laravel a lot, and I was tired of setting up the same multilingual features again and again. So I decided to build this starter kit to save time. If you also don’t want to copy and paste the same language switcher every time, this might help you."

## ✨ Features

### Internationalization
- **Multi-language** - Arabic & English (easily extendable)
- **RTL/LTR** - Automatic direction switching
- **Cairo Font** - Better Arabic typography
- **Cookie Persistence** - 30-day language memory
- **Auto-detection** - Browser language detection

### Authentication
- Laravel Fortify with 2FA
- Email verification
- Password reset
- Profile management

### UI/UX
- Radix UI components
- Tailwind CSS v4
- Dark mode support
- Responsive design

## 🔧 Tech Stack

**Backend:** Laravel 12, PHP 8.4, SQLite
**Frontend:** React 19, TypeScript, Inertia.js v2, Tailwind CSS v4
**Tools:** Vite 6, Pest v4, Laravel Pint, ESLint, Prettier

## 📦 Quick Start

```bash
# Clone
git clone https://github.com/Saleh7/laravel-react-multilang-kit.git
cd laravel-react-multilang-kit

# Install
composer install
npm install

# Setup
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate

# Run
php artisan serve  # Terminal 1
npm run dev        # Terminal 2
```

Visit `http://localhost:8000`

## 🎯 Usage

### Language Switching
Use the language switcher in the header to switch between:
- 🇬🇧 English (LTR)
- 🇸🇦 Arabic (RTL)

### Adding Languages

1. Create translation file: `cp lang/en.json lang/fr.json`
2. Add locale in `HandleInertiaRequests.php`:
```php
'fr' => ['name' => 'French', 'native' => 'Français', 'flag' => '🇫🇷', 'dir' => 'ltr'],
```
3. Translate the JSON file

### Using Translations

```tsx
import { useTranslation } from '@/hooks/use-translation';

export function MyComponent() {
    const { t } = useTranslation();
    return <h1>{t('pages.dashboard.title')}</h1>;
}
```

## 📁 Structure

```
├── app/Http/Middleware/
│   ├── HandleInertiaRequests.php  # i18n setup
│   └── SetLocale.php              # Locale management
├── resources/js/
│   ├── components/ui/             # UI components
│   ├── hooks/use-translation.ts   # Translation hook
│   └── pages/                     # Inertia pages
├── lang/
│   ├── en.json                    # English
│   └── ar.json                    # Arabic
```

## 🧪 Testing

```bash
php artisan test           # Run tests
composer run lint          # Lint code
npm run types             # Type check
```

## 🚢 Production

```bash
npm run build
php artisan config:cache
php artisan route:cache
php artisan migrate --force
```