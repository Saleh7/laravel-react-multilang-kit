<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;

class LocaleController extends Controller
{
    public function update(Request $request)
    {
        $request->validate([
            'locale' => ['required', 'string', 'in:en,ar'],
        ]);

        $locale = $request->input('locale');

        // Store in session
        session(['locale' => $locale]);

        // Store in cookie for persistence
        Cookie::queue('locale', $locale, 60 * 24 * 30); // 30 days

        return back()->with('success', __('Language updated successfully'));
    }
}
