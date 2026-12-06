
<?php

use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'success' => true,
        'application' => 'Evolyra',
        'brand' => 'Evolyra by Nexora',
        'message' => 'Evolyra API is running successfully.',
        'version' => '1.0.0'
    ]);
});
