<?php

namespace App\Http\Controllers;

use App\Models\Pizza;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public const STATUSES = ['Ordered', 'Prepping', 'Baking', 'Checking', 'Ready'];

    public function __invoke(): Response
    {
        $counts = Pizza::query()
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $byStatus = collect(self::STATUSES)
            ->mapWithKeys(fn (string $status) => [$status => (int) ($counts[$status] ?? 0)]);

        return Inertia::render('Dashboard', [
            'stats' => [
                'total' => $byStatus->sum(),
                'active' => $byStatus->except('Ready')->sum(),
                'ready' => $byStatus['Ready'],
                'today' => Pizza::whereDate('created_at', today())->count(),
                'by_status' => $byStatus,
            ],
            'recent' => Pizza::with('user')->latest('updated_at')->take(6)->get(),
        ]);
    }
}
