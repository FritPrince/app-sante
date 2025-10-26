<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PatientMediaController;
use App\Http\Controllers\Api\PatientProfessionnelController;
use App\Http\Controllers\Api\PatientRendezVousController;
use App\Http\Controllers\Api\PatientTraitementController;

use App\Http\Controllers\AuthController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::prefix('patient/medias')->group(function () {
        Route::get('/', [PatientMediaController::class, 'index']);
        Route::get('/{id}', [PatientMediaController::class, 'show']);
    });
    Route::get('/patient/professionnels', [PatientProfessionnelController::class, 'index']);
    Route::get('/patient/professionnels/{id}', [PatientProfessionnelController::class, 'show']);
    Route::get('/patient/rendez-vous', [PatientRendezVousController::class, 'index']);
    Route::get('/patient/rendez-vous/{id}', [PatientRendezVousController::class, 'show']);
    Route::get('/patient/traitements', [PatientTraitementController::class, 'index']);
    Route::get('/patient/traitements/{id}', [PatientTraitementController::class, 'show']);
});

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/tokens/create', function (Request $request) {
    $token = $request->user()->createToken($request->token_name);

    return ['token' => $token->plainTextToken];
});
