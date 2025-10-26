<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\BraceletController;
use App\Http\Controllers\HopitalController;
use App\Http\Controllers\ProfessionnelController;
use App\Http\Controllers\RendezVousMedicalController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\DashboardController;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController ::class, 'index'])->name('dashboard');
});

Route::middleware(['auth', 'verified'])->group(function () {
Route::post('/patients', [PatientController::class, 'store'])
        ->name('patients.store');    
    // Routes patients avec rendu Inertia
    Route::get('/patients', [PatientController::class, 'index'])->name('patients.index');
    Route::get('/patients/create', [PatientController::class, 'create'])->name('patients.create');
    Route::get('/patients/{patient}', [PatientController::class, 'show'])->name('patients.show');
    Route::get('/patients/{patient}/edit', [PatientController::class, 'edit'])->name('patients.edit');
});
    Route::get('/bracelets', [BraceletController::class, 'index'])->name('bracelets.index');
    Route::get('/bracelets/create', [BraceletController::class, 'create'])->name('bracelets.create');
    Route::post('/bracelets', [BraceletController::class, 'store'])->name('bracelets.store');
    Route::get('/bracelets/{bracelet}', [BraceletController::class, 'show'])->name('bracelets.show');
    Route::get('/bracelets/{bracelet}/edit', [BraceletController::class, 'edit'])->name('bracelets.edit');
    Route::put('/bracelets/{bracelet}', [BraceletController::class, 'update'])->name('bracelets.update');
    Route::delete('/bracelets/{bracelet}', [BraceletController::class, 'destroy'])->name('bracelets.destroy');

    Route::resource('donnees-physiologiques', \App\Http\Controllers\DonneePhysiologiqueController::class)
    ->middleware(['auth']);
    Route::resource('traitements', \App\Http\Controllers\TraitementController::class)
    ->middleware(['auth']);
    Route::resource('hopitals', HopitalController::class)->middleware(['auth', 'verified']);
    Route::resource('professionnels', ProfessionnelController::class)
    ->middleware(['auth', 'verified']);
    Route::resource('professionnels', ProfessionnelController::class)
    ->middleware(['auth', 'verified']);

Route::prefix('professionnels/{professionnel}')->group(function () {
    Route::get('patients', [ProfessionnelController::class, 'patients'])
        ->name('professionnels.patients');
    Route::post('patients', [ProfessionnelController::class, 'attachPatient'])
        ->name('professionnels.patients.attach');
    Route::delete('patients/{patient}', [ProfessionnelController::class, 'detachPatient'])
        ->name('professionnels.patients.detach');
});
Route::resource('rendez-vous', RendezVousMedicalController::class)
    ->middleware(['auth', 'verified']);
Route::resource('medias', MediaController::class)
    ->middleware(['auth', 'verified']);

// Route pour les patients
Route::get('patient/medias', [MediaController::class, 'patientMedias'])
    ->middleware(['auth', 'verified'])
    ->name('patient.medias');
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
